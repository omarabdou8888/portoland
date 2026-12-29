"""Generate static WAV audio for every spoken lesson phrase using local Piper models.

Usage:
    python scripts/synthesize-audio.py [--force] [--voice VOICE]

Requires piper-tts in tools/piper-venv and the matching .onnx model files in models/piper.
"""

from __future__ import annotations

import argparse
import json
import os
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
PHRASES = ROOT / "scripts" / "audio-phrases.json"
VOICES = ROOT / "scripts" / "audio-voices.json"
STATE = ROOT / "scripts" / "audio-voice-state.json"
MODELS = ROOT / "models" / "piper"
PUBLIC_AUDIO = ROOT / "public" / "audio"


def find_piper() -> str:
    if os.name == "nt":
        candidate = ROOT / "tools" / "piper-venv" / "Scripts" / "piper.exe"
    else:
        candidate = ROOT / "tools" / "piper-venv" / "bin" / "piper"
    if candidate.exists():
        return str(candidate)
    return "piper"


def load_json(path: Path, fallback):
    if not path.exists():
        return fallback
    return json.loads(path.read_text(encoding="utf-8"))


def main() -> int:
    parser = argparse.ArgumentParser()
    parser.add_argument("--force", action="store_true", help="Regenerate every file")
    parser.add_argument("--voice", help="Only regenerate phrases assigned to this voice")
    args = parser.parse_args()

    entries = load_json(PHRASES, [])
    voices = load_json(VOICES, {"voices": {}})
    state = load_json(STATE, {})
    PUBLIC_AUDIO.mkdir(parents=True, exist_ok=True)

    piper = find_piper()
    generated = 0
    skipped = 0
    missing_models: set[str] = set()

    for entry in entries:
        text = entry["text"]
        voice = entry["voice"]
        file_name = entry["file"]
        if args.voice and voice != args.voice:
            continue

        out_path = PUBLIC_AUDIO / file_name
        previous = state.get(file_name, {})
        if (
            not args.force
            and out_path.exists()
            and previous.get("text") == text
            and previous.get("voice") == voice
        ):
            skipped += 1
            continue

        model_name = voices.get("voices", {}).get(voice)
        if not model_name:
            print(f"No model configured for voice {voice!r}", file=sys.stderr)
            return 1
        model_path = MODELS / model_name
        config_path = MODELS / f"{model_name}.json"
        if not model_path.exists() or not config_path.exists():
            missing_models.add(model_name)
            continue

        env = os.environ.copy()
        env["PYTHONUTF8"] = "1"
        result = subprocess.run(
            [
                piper,
                "--model",
                str(model_path),
                "--config",
                str(config_path),
                "--output_file",
                str(out_path),
            ],
            input=text,
            text=True,
            encoding="utf-8",
            env=env,
            capture_output=True,
        )
        if result.returncode != 0:
            print(result.stderr, file=sys.stderr)
            print(f"Failed to synthesize: {text}", file=sys.stderr)
            return 1

        state[file_name] = {"text": text, "voice": voice}
        generated += 1

    STATE.write_text(json.dumps(state, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")

    if missing_models:
        print(
            "Missing Piper models: " + ", ".join(sorted(missing_models)) + f"\nPlace them in {MODELS}",
            file=sys.stderr,
        )
        return 1

    print(f"Audio ready: {generated} generated, {skipped} already up to date.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
