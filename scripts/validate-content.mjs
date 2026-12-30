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
  if (step.type === "vocabBatch") return step.items.map((item) => item.pt);
  if (step.type === "grammar") {
    return step.blocks
      .filter((block) => block.kind === "examples")
      .flatMap((block) => block.items.map((item) => item.speak));
  }
  if (step.type === "listen") return [step.audio];
  return [];
}

const RAW_MARKUP = /<[a-z!/][^>]*>|\[sound:[^\]]*\]|&nbsp;|&#\d+;/i;
const RAW_POS_MARKER = /\(\s*(?:m\/f|mf|m|f|na|nc|nm|n|v|v\/n|adj|adv|num|prep|prp|conj|pn)\s*\)/i;

function checkLearnerText(value, label) {
  if (typeof value !== "string") return;
  if (RAW_MARKUP.test(value)) fail(`${label}: contains HTML or audio markup`);
  if (RAW_POS_MARKER.test(value)) fail(`${label}: contains a raw part-of-speech marker`);
}

const LEVEL_TARGETS = { A1: 500, A2: 1000, B1: 2000, B2: 5000 };
const OWNING_LEVEL_BY_RANK = (rank) => (rank <= 500 ? "A1" : rank <= 1000 ? "A2" : rank <= 2000 ? "B1" : "B2");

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
        checkLearnerText(step[field], `${label}: vocab.${field}`);
      }
      if (step.ranks !== undefined) {
        if (!Array.isArray(step.ranks) || step.ranks.length === 0) {
          fail(`${label}: vocab.ranks must be a non-empty array when present`);
        } else {
          for (const rank of step.ranks) {
            if (!Number.isInteger(rank) || rank < 1 || rank > 5000) {
              fail(`${label}: invalid CSV rank ${rank}`);
            }
          }
          if (new Set(step.ranks).size !== step.ranks.length) {
            fail(`${label}: vocab.ranks must not contain duplicates`);
          }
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
    case "vocabBatch": {
      if (step.title !== undefined && (typeof step.title !== "string" || !step.title.trim())) {
        fail(`${label}: vocabBatch.title must be non-empty when provided`);
      }
      if (!Array.isArray(step.items) || step.items.length < 2) {
        fail(`${label}: vocabBatch needs at least two items`);
        break;
      }
      if (step.items.length > 8) {
        fail(`${label}: vocabBatch should stay compact (at most 8 items)`);
      }
      const seenPairs = new Set();
      step.items.forEach((item, index) => {
        const itemLabel = `${label} item ${index + 1}`;
        if (!item || typeof item !== "object") {
          fail(`${itemLabel}: item must be an object`);
          return;
        }
        for (const field of ["pt", "en"]) {
          if (typeof item[field] !== "string" || !item[field].trim()) {
            fail(`${itemLabel}: ${field} must be non-empty`);
          }
          checkLearnerText(item[field], `${itemLabel}: ${field}`);
        }
        if (item.partOfSpeech !== undefined) {
          if (!Array.isArray(item.partOfSpeech) || item.partOfSpeech.some((pos) => typeof pos !== "string" || !pos.trim())) {
            fail(`${itemLabel}: partOfSpeech must be an array of non-empty strings`);
          }
        }
        if (item.gender !== undefined && !["m", "f", "m/f"].includes(item.gender)) {
          fail(`${itemLabel}: gender must be m, f, or m/f`);
        }
        if (item.example !== undefined && (typeof item.example !== "string" || !item.example.trim())) {
          fail(`${itemLabel}: example must be non-empty when provided`);
        }
        if (item.exampleEn !== undefined && (typeof item.exampleEn !== "string" || !item.exampleEn.trim())) {
          fail(`${itemLabel}: exampleEn must be non-empty when provided`);
        }
        const pairKey = `${item.pt}|${item.en}`;
        if (seenPairs.has(pairKey)) fail(`${itemLabel}: duplicate item in this batch`);
        seenPairs.add(pairKey);
        if (item.ranks !== undefined) {
          if (!Array.isArray(item.ranks) || item.ranks.length === 0) {
            fail(`${itemLabel}: ranks must be a non-empty array when present`);
          } else {
            for (const rank of item.ranks) {
              if (!Number.isInteger(rank) || rank < 1 || rank > 5000) {
                fail(`${itemLabel}: invalid CSV rank ${rank}`);
              }
            }
          }
        }
        if (step.recycle && item.ranks !== undefined) {
          fail(`${itemLabel}: recycled vocabulary must not claim CSV ranks`);
        }
        if (!step.recycle && (!Array.isArray(item.ranks) || item.ranks.length === 0)) {
          fail(`${itemLabel}: new vocabulary needs at least one CSV rank`);
        }
      });
      break;
    }
    case "context": {
      if (typeof step.title !== "string" || !step.title.trim()) {
        fail(`${label}: context needs a title`);
      }
      for (const field of ["eyebrow", "title", "intro", "paragraph", "paragraphEn", "note"]) {
        if (step[field] !== undefined) {
          if (typeof step[field] !== "string" || !step[field].trim()) {
            fail(`${label}: context.${field} must be non-empty when provided`);
          }
          checkLearnerText(step[field], `${label}: context.${field}`);
        }
      }
      const hasParagraph = typeof step.paragraph === "string" && step.paragraph.trim().length > 0;
      const hasLines = Array.isArray(step.lines) && step.lines.length > 0;
      if (!hasParagraph && !hasLines) {
        fail(`${label}: context needs a paragraph or at least one dialogue line`);
      }
      if (step.lines !== undefined) {
        if (!Array.isArray(step.lines)) {
          fail(`${label}: context.lines must be an array`);
        } else {
          step.lines.forEach((line, lineIndex) => {
            const lineLabel = `${label} line ${lineIndex + 1}`;
            if (!line || typeof line !== "object") {
              fail(`${lineLabel}: line must be an object`);
              return;
            }
            for (const field of ["speaker", "pt", "en"]) {
              if (typeof line[field] !== "string" || !line[field].trim()) {
                fail(`${lineLabel}: ${field} must be non-empty`);
              }
              checkLearnerText(line[field], `${lineLabel}: ${field}`);
            }
          });
        }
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

  // Derive unitId -> level from lib/levels.ts so ownership checks know which
  // level each unit belongs to.
  const unitLevel = new Map();
  try {
    const levelsSource = fs.readFileSync(path.join(root, "lib", "levels.ts"), "utf8");
    const folderByUnitId = new Map();
    for (const { file, unit } of units) {
      const folder = path.relative(lessonsDir, path.dirname(file)).replace(/\\/g, "/");
      folderByUnitId.set(folder, unit.id);
    }
    const levelLists = { a1: "a1Units", a2: "a2Units", b1: "b1Units", b2: "b2Units" };
    for (const [levelKey, listName] of Object.entries(levelLists)) {
      const match = levelsSource.match(new RegExp(`export const ${listName}[^=]*=\\s*\\[([\\s\\S]*?)\\]`));
      if (!match) continue;
      for (const variable of match[1].split(",").map((item) => item.trim()).filter(Boolean)) {
        const imp = levelsSource.match(
          new RegExp(`import\\s*\\{\\s*unit\\s+as\\s+${variable}\\s*\\}\\s*from\\s*"@/lib/lessons/([^/"]+)`),
        );
        const unitId = imp ? folderByUnitId.get(imp[1]) : undefined;
        if (unitId) unitLevel.set(unitId, levelKey.toUpperCase());
      }
    }
  } catch (error) {
    fail(`Could not read lib/levels.ts for coverage checks: ${error.message}`);
  }

  // Load the cleaned deck and verify the 5,000-row contract.
  const deckPath = path.join(root, "data", "vocabulary", "deck.json");
  const deckByRank = new Map();
  if (!fs.existsSync(deckPath)) {
    fail("Missing data/vocabulary/deck.json — run `node scripts/build-deck.mjs`");
  } else {
    const deck = JSON.parse(fs.readFileSync(deckPath, "utf8"));
    if (!Array.isArray(deck.rows) || deck.rows.length !== 5000) {
      fail(`data/vocabulary/deck.json must contain 5,000 rows (found ${deck.rows?.length ?? 0})`);
    }
    for (const row of deck.rows ?? []) {
      if (!Number.isInteger(row.rank) || row.rank < 1 || row.rank > 5000) {
        fail(`deck.json: invalid rank ${row.rank}`);
        continue;
      }
      if (deckByRank.has(row.rank)) fail(`deck.json: duplicate rank ${row.rank}`);
      deckByRank.set(row.rank, row);
      const expectedLevel = OWNING_LEVEL_BY_RANK(row.rank);
      if (row.owningLevel !== expectedLevel) {
        fail(`deck.json rank ${row.rank}: owningLevel must be ${expectedLevel}, found ${row.owningLevel}`);
      }
      if (!row.portuguese?.trim() || !row.english?.trim()) {
        fail(`deck.json rank ${row.rank}: portuguese and english must be non-empty`);
      }
      checkLearnerText(row.portuguese, `deck.json rank ${row.rank} portuguese`);
      checkLearnerText(row.english, `deck.json rank ${row.rank} english`);
      if (!Array.isArray(row.partOfSpeech)) {
        fail(`deck.json rank ${row.rank}: partOfSpeech must be an array`);
      }
    }
    for (let rank = 1; rank <= 5000; rank += 1) {
      if (!deckByRank.has(rank)) fail(`deck.json: missing rank ${rank}`);
    }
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
  const rankOwners = new Map();
  const lessonStats = new Map();
  const mappedByLevel = { A1: 0, A2: 0, B1: 0, B2: 0 };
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

    const lessonLevel = metaEntry ? unitLevel.get(metaEntry.meta.unitId) : undefined;
    if (metaEntry && !lessonLevel) {
      fail(`${rel}: could not resolve the level of unit ${metaEntry.meta.unitId}`);
    }

    let exercises = 0;
    let newBatches = 0;
    let recycleBatches = 0;
    let newCards = 0;

    function claimRank(rank, display, sourceLabel, exactMatch) {
      const deckRow = deckByRank.get(rank);
      if (!deckRow) return; // already reported by deck validation
      if (lessonLevel && deckRow.owningLevel !== lessonLevel) {
        fail(
          `${sourceLabel}: rank ${rank} is owned by ${deckRow.owningLevel} but is taught in ${lessonLevel} lesson ${lesson.id}`,
        );
      }
      if (rankOwners.has(rank)) {
        fail(`${sourceLabel}: rank ${rank} is already mapped to ${rankOwners.get(rank)}; map each row once`);
      } else {
        rankOwners.set(rank, `${lesson.id} (${display})`);
        mappedByLevel[deckRow.owningLevel] += 1;
      }
      const matches = exactMatch
        ? display === deckRow.portuguese
        : display.trim().toLowerCase() === deckRow.portuguese.trim().toLowerCase();
      if (typeof display === "string" && !matches) {
        fail(
          `${sourceLabel}: "${display}" must match cleaned deck rank ${rank} ("${deckRow.portuguese}")`,
        );
      }
    }

    lesson.steps.forEach((step, index) => {
      stepCount += 1;
      const label = `${lesson.id} step ${index + 1} (${step.type})`;
      validateStep(step, label, vocabSeen);
      if (step.type !== "vocab" && step.type !== "grammar" && step.type !== "vocabBatch" && step.type !== "context") {
        exercises += 1;
      }
      if (step.type === "vocab" && Array.isArray(step.ranks)) {
        for (const rank of step.ranks) claimRank(rank, step.pt, label, false);
        newCards += 1;
      }
      if (step.type === "vocabBatch") {
        if (step.recycle) recycleBatches += 1;
        else newBatches += 1;
        if (!step.recycle) {
          for (const item of step.items ?? []) {
            for (const rank of Array.isArray(item.ranks) ? item.ranks : []) {
              claimRank(rank, item.pt, label, true);
            }
            newCards += 1;
          }
        }
      }
      for (const phrase of spokenFromStep(step)) {
        if (!phrase?.trim()) fail(`${label}: empty spoken phrase`);
        else spoken.add(phrase.trim());
      }
    });

    lessonStats.set(lesson.id, { exercises, newBatches, recycleBatches, newCards });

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

  // Vocabulary and checkpoint lessons must include practice and recycling.
  for (const [id, { meta, file }] of metaById) {
    const stats = lessonStats.get(id);
    if (!stats) continue;
    const rel = path.relative(root, file);
    if (meta.kind === "vocab") {
      if (stats.exercises < 3) {
        fail(`${rel}: vocabulary lesson "${id}" needs at least 3 practice steps (found ${stats.exercises})`);
      }
      if (stats.newBatches < 2) {
        fail(`${rel}: vocabulary lesson "${id}" needs at least 2 new-word batch steps (found ${stats.newBatches})`);
      }
      if (stats.recycleBatches < 1) {
        fail(`${rel}: vocabulary lesson "${id}" needs at least 1 recycling batch step`);
      }
    }
    if (meta.kind === "checkpoint") {
      if (stats.exercises < 4) {
        fail(`${rel}: checkpoint lesson "${id}" needs at least 4 practice steps (found ${stats.exercises})`);
      }
      if (stats.recycleBatches < 2) {
        fail(`${rel}: checkpoint lesson "${id}" needs at least 2 recycled word batches (found ${stats.recycleBatches})`);
      }
      if (stats.newCards > 0) {
        fail(`${rel}: checkpoint lesson "${id}" must not introduce new deck cards`);
      }
    }
  }

  // Conversation units: 4 teaching lessons + 1 review, with practice and no deck cards.
  for (const { file, unit } of units) {
    if (unit.track !== "conversation") continue;
    const rel = path.relative(root, file);
    const lessons = unit.lessons ?? [];
    const teaching = lessons.filter((lesson) => lesson.kind !== "review" && lesson.kind !== "checkpoint");
    const reviews = lessons.filter((lesson) => lesson.kind === "review");
    if (lessons.length !== 5 || teaching.length !== 4 || reviews.length !== 1) {
      fail(`${rel}: conversation unit "${unit.id}" must have 4 teaching lessons + 1 review lesson`);
    }
    for (const lesson of lessons) {
      const stats = lessonStats.get(lesson.id);
      if (!stats) continue;
      if (stats.newCards > 0) {
        fail(`${rel}: conversation lesson "${lesson.id}" must not claim deck cards`);
      }
      if (stats.exercises < 3) {
        fail(`${rel}: conversation lesson "${lesson.id}" needs at least 3 practice steps (found ${stats.exercises})`);
      }
    }
  }

  // A level counts as complete only after its cumulative target is mapped.
  const statusPath = path.join(root, "data", "vocabulary", "status.json");
  const completedLevels = fs.existsSync(statusPath)
    ? JSON.parse(fs.readFileSync(statusPath, "utf8")).completedLevels ?? []
    : [];
  const cumulativeMapped = {
    A1: mappedByLevel.A1,
    A2: mappedByLevel.A1 + mappedByLevel.A2,
    B1: mappedByLevel.A1 + mappedByLevel.A2 + mappedByLevel.B1,
    B2: mappedByLevel.A1 + mappedByLevel.A2 + mappedByLevel.B1 + mappedByLevel.B2,
  };
  for (const levelKey of completedLevels) {
    const level = String(levelKey).toUpperCase();
    const target = LEVEL_TARGETS[level];
    if (!target) {
      fail(`status.json: unknown completed level "${levelKey}"`);
      continue;
    }
    if (cumulativeMapped[level] !== target) {
      fail(`Level ${level} is marked complete but cumulative coverage is ${cumulativeMapped[level]}/${target}`);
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
  console.log(
    `Deck coverage mapped: ${rankOwners.size}/5000 (A1 ${mappedByLevel.A1}/500, A2 band ${mappedByLevel.A2}/500, B1 band ${mappedByLevel.B1}/1000, B2 band ${mappedByLevel.B2}/3000)`,
  );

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
