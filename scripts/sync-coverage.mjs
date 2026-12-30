/**
 * Build the vocabulary coverage manifest and human-readable report from the
 * current lesson content. Run with `npm run coverage` after editing lessons.
 */
import fs from "node:fs";
import path from "node:path";
import ts from "typescript";

const root = process.cwd();
const lessonsDir = path.join(root, "lib", "lessons");
const deckPath = path.join(root, "data", "vocabulary", "deck.json");
const statusPath = path.join(root, "data", "vocabulary", "status.json");
const coveragePath = path.join(root, "data", "vocabulary", "coverage.json");
const reportPath = path.join(root, "data", "vocabulary", "coverage-report.md");

const LEVELS = ["A1", "A2", "B1", "B2"];
const LEVEL_TARGETS = { A1: 500, A2: 1000, B1: 2000, B2: 5000 };

function walk(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    return entry.isDirectory() ? walk(full) : [full];
  });
}

async function loadTs(file) {
  const source = fs.readFileSync(file, "utf8");
  const output = ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 },
    fileName: file,
  }).outputText;
  return import(`data:text/javascript;base64,${Buffer.from(output).toString("base64")}`);
}

function levelsFromSource(units) {
  const source = fs.readFileSync(path.join(root, "lib", "levels.ts"), "utf8");
  const folderByUnitId = new Map();
  for (const { file, unit } of units) {
    const folder = path.relative(lessonsDir, path.dirname(file)).replace(/\\/g, "/");
    folderByUnitId.set(folder, unit.id);
  }
  const unitLevel = new Map();
  const unitTrack = new Map();
  for (const { unit } of units) unitTrack.set(unit.id, unit.track ?? "grammar");
  const lists = { A1: "a1Units", A2: "a2Units", B1: "b1Units", B2: "b2Units" };
  for (const [level, listName] of Object.entries(lists)) {
    const match = source.match(new RegExp(`export const ${listName}[^=]*=\\s*\\[([\\s\\S]*?)\\]`));
    if (!match) continue;
    for (const variable of match[1].split(",").map((item) => item.trim()).filter(Boolean)) {
      const imp = source.match(
        new RegExp(`import\\s*\\{\\s*unit\\s+as\\s+${variable}\\s*\\}\\s*from\\s*"@/lib/lessons/([^/"]+)`),
      );
      const unitId = imp ? folderByUnitId.get(imp[1]) : undefined;
      if (unitId) unitLevel.set(unitId, level);
    }
  }
  return { unitLevel, unitTrack };
}

function toRanges(ranks) {
  if (ranks.length === 0) return "—";
  const ranges = [];
  let start = ranks[0];
  let previous = ranks[0];
  for (const rank of ranks.slice(1)) {
    if (rank === previous + 1) {
      previous = rank;
      continue;
    }
    ranges.push(start === previous ? `${start}` : `${start}–${previous}`);
    start = rank;
    previous = rank;
  }
  ranges.push(start === previous ? `${start}` : `${start}–${previous}`);
  return ranges.join(", ");
}

async function main() {
  const deck = JSON.parse(fs.readFileSync(deckPath, "utf8"));
  const status = fs.existsSync(statusPath) ? JSON.parse(fs.readFileSync(statusPath, "utf8")) : { completedLevels: [] };
  const completedLevels = new Set((status.completedLevels ?? []).map((level) => String(level).toUpperCase()));

  const unitFiles = walk(lessonsDir).filter((file) => path.basename(file) === "unit.ts");
  const units = [];
  for (const file of unitFiles) {
    const mod = await loadTs(file);
    if (mod.unit) units.push({ file, unit: mod.unit });
  }
  const { unitLevel, unitTrack } = levelsFromSource(units);
  const lessonFiles = walk(lessonsDir)
    .filter((file) => /lesson-\d+\.ts$/.test(path.basename(file)))
    .sort();

  const mapped = new Map();
  const unitStats = new Map();

  for (const file of lessonFiles) {
    const mod = await loadTs(file);
    const lesson = mod.lesson;
    if (!lesson) continue;
    const unitId = lesson.id.split("-").slice(0, -2).join("-"); // only used as fallback
    const meta = units.flatMap((entry) => entry.unit.lessons ?? []).find((item) => item.id === lesson.id);
    const resolvedUnitId = meta?.unitId ?? unitId;
    const level = unitLevel.get(resolvedUnitId);

    const claim = (rank, pt, detail) => {
      if (mapped.has(rank)) return;
      const row = deck.rows[rank - 1];
      mapped.set(rank, {
        lessonId: lesson.id,
        unitId: resolvedUnitId,
        level: level ?? row?.owningLevel ?? null,
        track: unitTrack.get(resolvedUnitId) ?? "grammar",
        cardKey: detail,
        pt,
      });
    };

    for (const step of lesson.steps) {
      if (step.type === "vocab" && Array.isArray(step.ranks)) {
        for (const rank of step.ranks) claim(rank, step.pt, "vocab");
      }
      if (step.type === "vocabBatch" && !step.recycle) {
        for (const item of step.items ?? []) {
          for (const rank of item.ranks ?? []) claim(rank, item.pt, item.key ?? item.pt);
        }
      }
    }
  }

  const rows = deck.rows.map((row) => {
    const hit = mapped.get(row.rank);
    return {
      rank: row.rank,
      owningLevel: row.owningLevel,
      portuguese: row.portuguese,
      english: row.english,
      status: hit ? "mapped" : "unmapped",
      unitId: hit?.unitId ?? null,
      lessonId: hit?.lessonId ?? null,
      cardKey: hit?.cardKey ?? null,
    };
  });

  const levels = {};
  let cumulativeMapped = 0;
  for (const level of LEVELS) {
    const bandRows = rows.filter((row) => row.owningLevel === level);
    const bandMappedRows = bandRows.filter((row) => row.status === "mapped");
    cumulativeMapped += bandMappedRows.length;
    levels[level] = {
      target: LEVEL_TARGETS[level],
      completed: completedLevels.has(level),
      cumulativeMapped,
      cumulativeRemaining: LEVEL_TARGETS[level] - cumulativeMapped,
      bandRows: bandRows.length,
      bandMapped: bandMappedRows.length,
      bandRemaining: bandRows.length - bandMappedRows.length,
    };
  }

  const unmappedByLevel = Object.fromEntries(
    LEVELS.map((level) => [
      level,
      rows.filter((row) => row.owningLevel === level && row.status === "unmapped").map((row) => row.rank),
    ]),
  );

  for (const row of mapped.values()) {
    const key = `${row.unitId}|${row.lessonId}`;
    if (!unitStats.has(key)) unitStats.set(key, { unitId: row.unitId, lessonId: row.lessonId, count: 0 });
    unitStats.get(key).count += 1;
  }

  const duplicateForms = new Map();
  for (const row of rows) {
    const key = row.portuguese.trim().toLowerCase();
    if (!duplicateForms.has(key)) duplicateForms.set(key, []);
    duplicateForms.get(key).push(row);
  }
  const duplicates = [...duplicateForms.entries()]
    .filter(([, entries]) => entries.length > 1)
    .map(([form, entries]) => ({
      form,
      ranks: entries.map((entry) => entry.rank),
      mapped: entries.filter((entry) => entry.status === "mapped").length,
    }));

  const coverage = {
    source: "data/vocabulary/deck.json",
    totalRows: rows.length,
    mappedRows: mapped.size,
    unmappedRows: rows.length - mapped.size,
    levels,
    duplicates: {
      forms: duplicates.length,
      fullyMapped: duplicates.filter((item) => item.mapped === item.ranks.length).length,
      partiallyMapped: duplicates.filter((item) => item.mapped > 0 && item.mapped < item.ranks.length).length,
      unmappedForms: duplicates.filter((item) => item.mapped === 0).length,
    },
    unmappedByLevel,
    rows,
  };
  fs.writeFileSync(coveragePath, JSON.stringify(coverage, null, 1) + "\n", "utf8");

  const report = [];
  report.push("# Vocabulary coverage report");
  report.push("");
  report.push("Generated by `npm run coverage` from `data/vocabulary/deck.json` and the current lessons.");
  report.push("");
  report.push("| Level | Target (cumulative) | Mapped (cumulative) | Remaining | Band rows | Band mapped | Band remaining | Status |");
  report.push("|---|---:|---:|---:|---:|---:|---:|---|");
  for (const level of LEVELS) {
    const info = levels[level];
    report.push(
      `| ${level} | ${info.target} | ${info.cumulativeMapped} | ${info.cumulativeRemaining} | ${info.bandRows} | ${info.bandMapped} | ${info.bandRemaining} | ${info.completed ? "Complete" : "In progress / planned"} |`,
    );
  }
  report.push("");
  report.push("## Mapped by unit and lesson");
  report.push("");
  if (unitStats.size === 0) {
    report.push("No deck rows are mapped yet.");
  } else {
    report.push("| Unit | Lesson | Mapped rows |");
    report.push("|---|---|---:|");
    for (const item of [...unitStats.values()].sort((a, b) => a.lessonId.localeCompare(b.lessonId))) {
      report.push(`| ${item.unitId} | ${item.lessonId} | ${item.count} |`);
    }
  }
  report.push("");
  report.push("## Unmapped rows by level");
  report.push("");
  for (const level of LEVELS) {
    report.push(`- **${level} (${unmappedByLevel[level].length}):** ${toRanges(unmappedByLevel[level])}`);
  }
  report.push("");
  report.push("## Duplicate forms");
  report.push("");
  report.push(
    `${duplicates.length} forms occur on multiple rows (${coverage.duplicates.fullyMapped} fully mapped, ${coverage.duplicates.partiallyMapped} partially mapped, ${coverage.duplicates.unmappedForms} unmapped).`,
  );
  report.push("");
  fs.writeFileSync(reportPath, report.join("\n"), "utf8");

  console.log(`Coverage manifest: ${path.relative(root, coveragePath)}`);
  console.log(`Coverage report: ${path.relative(root, reportPath)}`);
  console.log(`Mapped rows: ${mapped.size}/${rows.length}`);
  for (const level of LEVELS) {
    const info = levels[level];
    console.log(
      `  ${level}: band ${info.bandMapped}/${info.bandRows}, cumulative ${info.cumulativeMapped}/${info.target}${info.completed ? " (complete)" : ""}`,
    );
  }
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
