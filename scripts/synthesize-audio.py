"""Generate static MP3 audio for every spoken lesson phrase using Microsoft Edge neural voices.

Edge TTS uses the same natural Brazilian Portuguese neural voices as Microsoft Edge's
Read Aloud feature. Audio is generated ahead of time, so the web app never depends on
the browser's speech synthesis at runtime.

Usage:
    python scripts/synthesize-audio.py [--force] [--voice VOICE]

Requires the `edge-tts` package (installed in tools/edge-tts-venv or the active Python
environment) and an internet connection while generating audio.
"""

from __future__ import annotations

import argparse
import asyncio
import json
import sys
from pathlib import Path

import edge_tts

ROOT = Path(__file__).resolve().parent.parent
PHRASES = ROOT / "scripts" / "audio-phrases.json"
VOICES = ROOT / "scripts" / "audio-voices.json"
STATE = ROOT / "scripts" / "audio-voice-state.json"
PUBLIC_AUDIO = ROOT / "public" / "audio"

RATE = "+0%"
VOLUME = "+0%"


def load_json(path: Path, fallback):
    if not path.exists():
        return fallback
    return json.loads(path.read_text(encoding="utf-8"))


async def synthesize(text: str, voice_id: str, out_path: Path) -> None:
    communicate = edge_tts.Communicate(
        text,
        voice_id,
        rate=RATE,
        volume=VOLUME,
        max_retries=3,
        retry_delay=1.0,
    )
    await communicate.save(str(out_path))


async def main_async(args: argparse.Namespace) -> int:
    entries = load_json(PHRASES, [])
    voices = load_json(VOICES, {"voices": {}})
    state = load_json(STATE, {})
    voice_ids: dict[str, str] = voices.get("voices", {})
    PUBLIC_AUDIO.mkdir(parents=True, exist_ok=True)

    current_files = {entry["file"] for entry in entries}
    generated = 0
    skipped = 0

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

        voice_id = voice_ids.get(voice)
        if not voice_id:
            print(f"No Edge voice configured for {voice!r}", file=sys.stderr)
            return 1

        last_error: Exception | None = None
        for attempt in range(1, 4):
            try:
                await synthesize(text, voice_id, out_path)
                last_error = None
                break
            except Exception as error:  # network/service failures are retried
                last_error = error
                print(
                    f"Attempt {attempt} failed for {text!r}: {error}",
                    file=sys.stderr,
                )
                await asyncio.sleep(1.5 * attempt)

        if last_error is not None or not out_path.exists():
            print(f"Failed to synthesize: {text}", file=sys.stderr)
            if last_error:
                print(last_error, file=sys.stderr)
            return 1

        state[file_name] = {
            "text": text,
            "voice": voice,
            "engine": "edge-tts",
            "voiceId": voice_id,
        }
        generated += 1

    # Keep only files that belong to the current phrase list.
    state = {file_name: info for file_name, info in state.items() if file_name in current_files}
    STATE.write_text(json.dumps(state, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")

    print(f"Audio ready: {generated} generated, {skipped} already up to date.")
    return 0


def main() -> int:
    parser = argparse.ArgumentParser()
    parser.add_argument("--force", action="store_true", help="Regenerate every file")
    parser.add_argument("--voice", help="Only regenerate phrases assigned to this voice")
    args = parser.parse_args()
    return asyncio.run(main_async(args))


if __name__ == "__main__":
    raise SystemExit(main())
