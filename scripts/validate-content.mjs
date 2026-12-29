import fs from "node:fs";
import path from "node:path";
import ts from "typescript";

const root = process.cwd();
const lessonsDir = path.join(root, "lib", "lessons");
const errors = [];
const warnings = [];

function fail(message) {
  errors.push(message);
}

function normalize(value) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function walk(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    return entry.isDirectory() ? walk(full) : [full];
  });
}

async function loadTs(file) {
  const source = fs.readFileSync(file, "utf8");
  const output = ts.transpileModule(source, {
    compilerOptions: {
      module: ts.ModuleKind.ESNext,
      target: ts.ScriptTarget.ES2022,
    },
    fileName: file,
  }).outputText;
  const url = `data:text/javascript;base64,${Buffer.from(output).toString("base64")}`;
  return import(url);
}

function spokenFromStep(step) {
  if (step.type === "vocab") return [step.pt, step.example];
  if (step.type === "grammar") {
    return step.blocks
      .filter((block) => block.kind === "examples")
      .flatMap((block) => block.items.map((item) => item.speak));
  }
  if (step.type === "listen") return [step.audio];
  return [];
}

function validateOptions(label, step) {
  if (!Array.isArray(step.options) || step.options.length < 2) {
    fail(`${label}: needs at least two options`);
    return;
  }
  if (new Set(step.options).size !== step.options.length) {
    fail(`${label}: options must be unique`);
  }
  if (!step.options.includes(step.answer)) {
    fail(`${label}: answer is not included in options`);
  }
}

function validateStep(step, label, vocabSeen) {
  if (!step || typeof step.type !== "string") {
    fail(`${label}: step is missing a type`);
    return;
  }

  switch (step.type) {
    case "vocab": {
      for (const field of ["pt", "en", "example", "exampleEn"]) {
        if (typeof step[field] !== "string" || !step[field].trim()) {
          fail(`${label}: vocab.${field} must be non-empty`);
        }
      }
      // Preserve accents here so "a" and "à" count as different vocabulary items.
      const key = (step.pt ?? "").trim().toLowerCase();
      if (vocabSeen.has(key)) {
        warnings.push(`${label}: duplicate vocabulary "${step.pt}" (first seen in ${vocabSeen.get(key)})`);
      } else {
        vocabSeen.set(key, label);
      }
      break;
    }
    case "grammar": {
      if (!Array.isArray(step.blocks) || step.blocks.length === 0) {
        fail(`${label}: grammar needs at least one block`);
        break;
      }
      step.blocks.forEach((block, index) => {
        const blockLabel = `${label} block ${index + 1}`;
        if (block.kind === "paragraph" || block.kind === "note") {
          if (!block.text?.trim()) fail(`${blockLabel}: ${block.kind} needs text`);
        } else if (block.kind === "ruleBox") {
          if (!Array.isArray(block.items) || block.items.length === 0) {
            fail(`${blockLabel}: ruleBox needs items`);
          }
        } else if (block.kind === "examples") {
          if (!Array.isArray(block.items) || block.items.length === 0) {
            fail(`${blockLabel}: examples block needs items`);
          } else {
            block.items.forEach((item, itemIndex) => {
              const itemLabel = `${blockLabel} example ${itemIndex + 1}`;
              if (!item.pt?.trim() || !item.en?.trim()) fail(`${itemLabel}: pt and en are required`);
              if (item.speak !== item.pt) fail(`${itemLabel}: speak must equal pt`);
            });
          }
        } else {
          fail(`${blockLabel}: unknown block kind "${block.kind}"`);
        }
      });
      break;
    }
    case "choice": {
      if (!step.title?.trim()) fail(`${label}: choice needs a title`);
      validateOptions(label, step);
      break;
    }
    case "fill": {
      if (!step.title?.trim()) fail(`${label}: fill needs a title`);
      if (!step.sentence?.includes("___")) fail(`${label}: fill sentence must contain ___`);
      validateOptions(label, step);
      break;
    }
    case "listen": {
      if (!step.title?.trim()) fail(`${label}: listen needs a title`);
      if (!step.audio?.trim()) fail(`${label}: listen needs audio text`);
      validateOptions(label, step);
      if (step.audio !== step.answer) fail(`${label}: listen audio must equal the answer`);
      break;
    }
    case "match": {
      if (!step.title?.trim()) fail(`${label}: match needs a title`);
      if (!Array.isArray(step.pairs) || step.pairs.length < 4) {
        fail(`${label}: match needs at least four pairs`);
      } else {
        const pt = step.pairs.map((pair) => pair.pt);
        const en = step.pairs.map((pair) => pair.en);
        if (new Set(pt).size !== pt.length) fail(`${label}: match pt values must be unique`);
        if (new Set(en).size !== en.length) fail(`${label}: match en values must be unique`);
      }
      break;
    }
    case "wordbank": {
      if (!step.title?.trim()) fail(`${label}: wordbank needs a title`);
      if (!step.source?.trim() || !step.answer?.trim()) fail(`${label}: wordbank needs source and answer`);
      const tokens = [...(step.tokens ?? [])];
      for (const token of step.answer.split(/\s+/)) {
        const index = tokens.indexOf(token);
        if (index === -1) {
          fail(`${label}: wordbank token "${token}" is missing from tokens`);
        } else {
          tokens.splice(index, 1);
        }
      }
      break;
    }
    case "type": {
      if (!step.title?.trim()) fail(`${label}: type needs a title`);
      if (!step.source?.trim() || !step.answer?.trim()) fail(`${label}: type needs source and answer`);
      if (!Array.isArray(step.accept) || step.accept.length === 0) {
        fail(`${label}: type needs at least one accepted answer`);
      } else {
        const accepted = step.accept.map(normalize);
        if (!accepted.includes(normalize(step.answer))) {
          fail(`${label}: normalized answer must be included in accept`);
        }
      }
      break;
    }
    default:
      fail(`${label}: unknown step type "${step.type}"`);
  }
}

async function main() {
  const files = walk(lessonsDir);
  const unitFiles = files.filter((file) => path.basename(file) === "unit.ts");
  const lessonFiles = files.filter((file) => /lesson-\d+\.ts$/.test(path.basename(file)));

  const units = [];
  for (const file of unitFiles) {
    const mod = await loadTs(file);
    if (!mod.unit) fail(`${path.relative(root, file)}: missing export unit`);
    else units.push({ file, unit: mod.unit });
  }

  const metaById = new Map();
  for (const { file, unit } of units) {
    for (const meta of unit.lessons ?? []) {
      if (metaById.has(meta.id)) fail(`Duplicate lesson id in unit metadata: ${meta.id}`);
      metaById.set(meta.id, { meta, file });
    }
  }

  const vocabSeen = new Map();
  const spoken = new Set();
  const lessonIds = new Set();
  let stepCount = 0;

  for (const file of lessonFiles) {
    const rel = path.relative(root, file);
    const mod = await loadTs(file);
    const lesson = mod.lesson;
    if (!lesson) {
      fail(`${rel}: missing export lesson`);
      continue;
    }
    if (lessonIds.has(lesson.id)) fail(`${rel}: duplicate lesson id ${lesson.id}`);
    lessonIds.add(lesson.id);

    const metaEntry = metaById.get(lesson.id);
    if (!metaEntry) {
      fail(`${rel}: lesson id ${lesson.id} is not registered in any unit.ts`);
    } else if (metaEntry.meta.status !== "available") {
      fail(`${rel}: lesson ${lesson.id} exists but unit metadata marks it "${metaEntry.meta.status}"`);
    }

    if (!Array.isArray(lesson.steps) || lesson.steps.length === 0) {
      fail(`${rel}: lesson has no steps`);
      continue;
    }

    if (lesson.id !== path.basename(rel, ".ts")) {
      // File names are human-friendly; IDs follow the theme pattern, so only report if obviously wrong.
    }

    lesson.steps.forEach((step, index) => {
      stepCount += 1;
      const label = `${lesson.id} step ${index + 1} (${step.type})`;
      validateStep(step, label, vocabSeen);
      for (const phrase of spokenFromStep(step)) {
        if (!phrase?.trim()) fail(`${label}: empty spoken phrase`);
        else spoken.add(phrase.trim());
      }
    });

    if (metaEntry && metaEntry.meta.unitId !== undefined) {
      const unit = units.find((item) => item.unit.id === metaEntry.meta.unitId)?.unit;
      if (!unit) fail(`${rel}: meta unitId ${metaEntry.meta.unitId} not found`);
    }
  }

  for (const [id, { meta, file }] of metaById) {
    if (meta.status === "available" && !lessonIds.has(id)) {
      fail(`${path.relative(root, file)}: available lesson "${id}" has no lesson-*.ts file`);
    }
  }

  const manifestPath = path.join(root, "lib", "audio-manifest.json");
  const phrasesPath = path.join(root, "scripts", "audio-phrases.json");
  const manifest = fs.existsSync(manifestPath) ? JSON.parse(fs.readFileSync(manifestPath, "utf8")) : {};
  const phraseEntries = fs.existsSync(phrasesPath) ? JSON.parse(fs.readFileSync(phrasesPath, "utf8")) : [];

  for (const phrase of spoken) {
    const url = manifest[phrase];
    if (!url) {
      fail(`Missing audio manifest entry for: ${phrase}`);
      continue;
    }
    const audioFile = path.join(root, "public", url.replace(/^\//, ""));
    if (!fs.existsSync(audioFile)) fail(`Missing audio file for "${phrase}": ${url}`);
  }

  const phraseSet = new Set(phraseEntries.map((entry) => entry.text));
  for (const phrase of spoken) {
    if (!phraseSet.has(phrase)) fail(`audio-phrases.json is missing: ${phrase}`);
  }
  for (const phrase of Object.keys(manifest)) {
    if (!spoken.has(phrase)) warnings.push(`Manifest contains a phrase not used by any lesson: ${phrase}`);
  }
  if (phraseEntries.length !== spoken.size) {
    warnings.push(`audio-phrases.json has ${phraseEntries.length} entries but lessons contain ${spoken.size} unique phrases`);
  }

  console.log(`Lessons checked: ${lessonFiles.length}`);
  console.log(`Steps checked: ${stepCount}`);
  console.log(`Spoken phrases: ${spoken.size} (manifest: ${Object.keys(manifest).length})`);

  for (const warning of warnings) console.warn(`WARN  ${warning}`);
  for (const error of errors) console.error(`ERROR ${error}`);

  if (errors.length > 0) {
    console.error(`\nContent validation failed with ${errors.length} error(s).`);
    process.exit(1);
  }
  console.log(`\nContent validation passed${warnings.length ? ` with ${warnings.length} warning(s)` : ""}.`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
