import { spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const root = process.cwd();

function run(command, args) {
  const result = spawnSync(command, args, { cwd: root, stdio: "inherit" });
  if (result.status !== 0) process.exit(result.status ?? 1);
}

run(process.execPath, [path.join(root, "scripts", "collect-phrases.mjs")]);

const venvPython =
  process.platform === "win32"
    ? path.join(root, "tools", "edge-tts-venv", "Scripts", "python.exe")
    : path.join(root, "tools", "edge-tts-venv", "bin", "python");
const python = fs.existsSync(venvPython) ? venvPython : "python";
run(python, [path.join(root, "scripts", "synthesize-audio.py"), ...process.argv.slice(2)]);
