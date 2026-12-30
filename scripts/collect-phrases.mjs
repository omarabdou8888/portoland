import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import ts from "typescript";
import { assignVoice } from "./voice-assignment.mjs";

const root = process.cwd();
const lessonsDir = path.join(root, "lib", "lessons");

function walk(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    return entry.isDirectory() ? walk(full) : [full];
  });
}

async function loadLesson(file) {
  const source = fs.readFileSync(file, "utf8");
  const output = ts.transpileModule(source, {
    compilerOptions: {
      module: ts.ModuleKind.ESNext,
      target: ts.ScriptTarget.ES2022,
    },
    fileName: file,
  }).outputText;
  const url = `data:text/javascript;base64,${Buffer.from(output).toString("base64")}`;
  const mod = await import(url);
  return mod.lesson;
}

function extractSpoken(lesson) {
  const phrases = [];
  for (const step of lesson.steps) {
    if (step.type === "vocab") {
      phrases.push(step.pt, step.example);
    } else if (step.type === "vocabBatch") {
      for (const item of step.items) phrases.push(item.pt);
    } else if (step.type === "grammar") {
      for (const block of step.blocks) {
        if (block.kind === "examples") {
          for (const example of block.items) phrases.push(example.speak);
        }
      }
    } else if (step.type === "listen") {
      phrases.push(step.audio);
    }
  }
  return phrases;
}

async function main() {
  const config = JSON.parse(
    fs.readFileSync(path.join(root, "scripts", "audio-voices.json"), "utf8"),
  );
  const lessonFiles = walk(lessonsDir)
    .filter((file) => /lesson-\d+\.ts$/.test(path.basename(file)))
    .sort();

  const phrases = [];
  const seen = new Set();

  for (const file of lessonFiles) {
    const lesson = await loadLesson(file);
    for (const raw of extractSpoken(lesson)) {
      const text = raw.trim();
      if (!text || seen.has(text)) continue;
      seen.add(text);
      phrases.push(text);
    }
  }

  // Keep existing entries in their current order so adding new lessons only
  // appends to the audio manifests instead of reordering every old phrase.
  const phrasesPath = path.join(root, "scripts", "audio-phrases.json");
  const previousEntries = fs.existsSync(phrasesPath)
    ? JSON.parse(fs.readFileSync(phrasesPath, "utf8"))
    : [];
  const collected = new Set(phrases);
  const keptOrder = previousEntries.map((entry) => entry.text).filter((text) => collected.has(text));
  const keptSet = new Set(keptOrder);
  const orderedPhrases = [...keptOrder, ...phrases.filter((text) => !keptSet.has(text))];

  const manifest = {};
  const entries = [];
  for (const text of orderedPhrases) {
    const voice = assignVoice(text, config);
    const hash = crypto
      .createHash("sha1")
      .update(`${voice}|${text}`)
      .digest("hex")
      .slice(0, 16);
    const file = `${hash}.mp3`;
    manifest[text] = `/audio/${file}`;
    entries.push({ text, voice, file });
  }

  fs.writeFileSync(
    path.join(root, "scripts", "audio-phrases.json"),
    JSON.stringify(entries, null, 2) + "\n",
  );
  fs.writeFileSync(
    path.join(root, "lib", "audio-manifest.json"),
    JSON.stringify(manifest, null, 2) + "\n",
  );

  console.log(
    `Collected ${entries.length} spoken phrases from ${lessonFiles.length} lesson file(s).`,
  );
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
