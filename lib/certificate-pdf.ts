import { readFile } from "node:fs/promises";
import path from "node:path";
import fontkit from "@pdf-lib/fontkit";
import { PDFDocument, rgb, type PDFFont, type PDFPage, type RGB } from "pdf-lib";
import type { Level } from "@/lib/types";
import {
  certificateLessons,
  formatCertificateDate,
  getCertificateTheme,
  type CertificateTheme,
} from "@/lib/certificates";

const PAGE_WIDTH = 841.89;
const PAGE_HEIGHT = 595.28;
const CENTER_X = PAGE_WIDTH / 2;

const BRAND = {
  paper: "#f8f3e5",
  surface: "#fffdf8",
  ink: "#14221a",
  muted: "#58685e",
  line: "#ded6c0",
  greenDeep: "#0a3b25",
  yellow: "#ffdf00",
};

const FONT_FILES = {
  display: "fraunces-800.ttf",
  body: "nunito-400.ttf",
  bold: "nunito-700.ttf",
  black: "nunito-900.ttf",
} as const;

type FontKey = keyof typeof FONT_FILES;

let assetCache: Promise<Record<FontKey | "logo", Uint8Array>> | null = null;

function loadAssets(): Promise<Record<FontKey | "logo", Uint8Array>> {
  if (!assetCache) {
    const publicDir = path.join(process.cwd(), "public");
    assetCache = Promise.all([
      readFile(path.join(publicDir, "fonts", FONT_FILES.display)),
      readFile(path.join(publicDir, "fonts", FONT_FILES.body)),
      readFile(path.join(publicDir, "fonts", FONT_FILES.bold)),
      readFile(path.join(publicDir, "fonts", FONT_FILES.black)),
      readFile(path.join(publicDir, "logo.png")),
    ]).then(([display, body, bold, black, logo]) => ({ display, body, bold, black, logo }));
  }
  return assetCache;
}

function color(hex: string): RGB {
  const value = hex.replace("#", "");
  return rgb(
    parseInt(value.slice(0, 2), 16) / 255,
    parseInt(value.slice(2, 4), 16) / 255,
    parseInt(value.slice(4, 6), 16) / 255,
  );
}

function textWidth(text: string, font: PDFFont, size: number, spacing = 0): number {
  const base = font.widthOfTextAtSize(text, size);
  if (!spacing) return base;
  return base + Math.max(0, Array.from(text).length - 1) * spacing;
}

function drawTrackedText(
  page: PDFPage,
  text: string,
  options: { x: number; y: number; size: number; font: PDFFont; color: RGB; spacing?: number },
) {
  const { x, y, size, font, color: textColor, spacing = 0 } = options;
  if (!spacing) {
    page.drawText(text, { x, y, size, font, color: textColor });
    return;
  }
  let cursor = x;
  for (const character of Array.from(text)) {
    page.drawText(character, { x: cursor, y, size, font, color: textColor });
    cursor += font.widthOfTextAtSize(character, size) + spacing;
  }
}

function drawCenteredText(
  page: PDFPage,
  text: string,
  options: { y: number; size: number; font: PDFFont; color: RGB; spacing?: number },
) {
  const { y, size, font, color: textColor, spacing = 0 } = options;
  const width = textWidth(text, font, size, spacing);
  drawTrackedText(page, text, { x: CENTER_X - width / 2, y, size, font, color: textColor, spacing });
}

function wrapText(text: string, font: PDFFont, size: number, maxWidth: number): string[] {
  const words = text.split(/\s+/).filter(Boolean);
  const lines: string[] = [];
  let current = "";
  for (const word of words) {
    const next = current ? `${current} ${word}` : word;
    if (current && font.widthOfTextAtSize(next, size) > maxWidth) {
      lines.push(current);
      current = word;
    } else {
      current = next;
    }
  }
  if (current) lines.push(current);
  return lines;
}

interface NameLayout {
  lines: string[];
  size: number;
  baselines: number[];
  underlineY: number;
  completedY: number;
  levelY: number;
  outcomeY: number;
  statsY: number;
}

function layoutName(name: string, font: PDFFont): NameLayout {
  const maxWidth = 620;

  for (let size = 40; size >= 24; size -= 1) {
    if (font.widthOfTextAtSize(name, size) <= maxWidth) {
      return {
        lines: [name],
        size,
        baselines: [342],
        underlineY: 331,
        completedY: 302,
        levelY: 272,
        outcomeY: 244,
        statsY: 160,
      };
    }
  }

  // Long names wrap onto two balanced lines instead of becoming unreadably small.
  const words = name.split(" ");
  let bestSplit = Math.ceil(words.length / 2);
  let bestWidth = Number.POSITIVE_INFINITY;
  for (let split = 1; split < words.length; split += 1) {
    const first = words.slice(0, split).join(" ");
    const second = words.slice(split).join(" ");
    const widest = Math.max(font.widthOfTextAtSize(first, 28), font.widthOfTextAtSize(second, 28));
    if (widest < bestWidth) {
      bestWidth = widest;
      bestSplit = split;
    }
  }

  const rawLines =
    words.length > 1
      ? [words.slice(0, bestSplit).join(" "), words.slice(bestSplit).join(" ")]
      : [name.slice(0, Math.ceil(name.length / 2)), name.slice(Math.ceil(name.length / 2))];
  let size = 28;
  while (size > 18 && rawLines.some((line) => font.widthOfTextAtSize(line, size) > maxWidth)) {
    size -= 1;
  }

  return {
    lines: rawLines,
    size,
    baselines: [346, 346 - size * 1.1],
    underlineY: 346 - size * 1.1 - 11,
    completedY: 276,
    levelY: 246,
    outcomeY: 218,
    statsY: 146,
  };
}

function drawSeal(page: PDFPage, fonts: Record<FontKey, PDFFont>, theme: CertificateTheme, levelCode: string) {
  const x = PAGE_WIDTH - 103;
  const y = 92;
  const primary = color(theme.primary);
  const soft = color(theme.soft);
  const accent = color(theme.accent);

  page.drawCircle({ x, y, size: 48, color: color(BRAND.surface) });
  page.drawCircle({ x, y, size: 43, color: soft, borderColor: primary, borderWidth: 2.2 });
  page.drawCircle({
    x,
    y,
    size: 36,
    borderColor: primary,
    borderWidth: 1.1,
    borderOpacity: 0.55,
    borderDashArray: [2.4, 2.8],
  });
  page.drawCircle({ x, y: y + 31, size: 2.1, color: accent });

  const codeSize = 27;
  const codeWidth = fonts.display.widthOfTextAtSize(levelCode, codeSize);
  page.drawText(levelCode, {
    x: x - codeWidth / 2,
    y: y - 3,
    size: codeSize,
    font: fonts.display,
    color: primary,
  });

  const label = "CONCLUÍDO";
  const spacing = 0.9;
  const labelWidth = textWidth(label, fonts.black, 5.2, spacing);
  drawTrackedText(page, label, {
    x: x - labelWidth / 2,
    y: y - 23,
    size: 5.2,
    font: fonts.black,
    color: primary,
    spacing,
  });
}

export interface CertificatePdfInput {
  level: Level;
  name: string;
  issuedAt: Date;
}

export async function createCertificatePdf({ level, name, issuedAt }: CertificatePdfInput): Promise<Uint8Array> {
  const assets = await loadAssets();
  const pdf = await PDFDocument.create();
  pdf.registerFontkit(fontkit);

  pdf.setTitle(`Portoland ${level.code} Certificate of Completion`);
  pdf.setSubject(`${level.code} · ${level.title} — Brazilian Portuguese course`);
  pdf.setAuthor("Portoland");
  pdf.setCreator("Portoland");
  pdf.setProducer("Portoland");
  pdf.setCreationDate(issuedAt);
  pdf.setModificationDate(issuedAt);

  const [display, body, bold, black] = await Promise.all([
    pdf.embedFont(assets.display, { subset: true }),
    pdf.embedFont(assets.body, { subset: true }),
    pdf.embedFont(assets.bold, { subset: true }),
    pdf.embedFont(assets.black, { subset: true }),
  ]);
  const fonts: Record<FontKey, PDFFont> = { display, body, bold, black };
  const logo = await pdf.embedPng(assets.logo);

  const page = pdf.addPage([PAGE_WIDTH, PAGE_HEIGHT]);
  const theme = getCertificateTheme(level.id);
  const primary = color(theme.primary);
  const accent = color(theme.accent);
  const soft = color(theme.soft);
  const ink = color(BRAND.ink);
  const muted = color(BRAND.muted);
  const line = color(BRAND.line);
  const greenDeep = color(BRAND.greenDeep);
  const surface = color(BRAND.surface);
  const paper = color(BRAND.paper);

  // Paper, frame, and the colored washes that carry each level's identity.
  page.drawRectangle({ x: 0, y: 0, width: PAGE_WIDTH, height: PAGE_HEIGHT, color: paper });
  page.drawRectangle({
    x: 18,
    y: 18,
    width: PAGE_WIDTH - 36,
    height: PAGE_HEIGHT - 36,
    color: surface,
  });

  page.drawCircle({ x: PAGE_WIDTH - 62, y: PAGE_HEIGHT - 42, size: 118, color: accent, opacity: 0.32 });
  page.drawCircle({
    x: PAGE_WIDTH - 62,
    y: PAGE_HEIGHT - 42,
    size: 143,
    borderColor: accent,
    borderWidth: 1.2,
    borderOpacity: 0.85,
    borderDashArray: [3, 5],
  });
  page.drawCircle({ x: 40, y: 20, size: 132, color: soft });
  page.drawCircle({
    x: 40,
    y: 20,
    size: 153,
    borderColor: primary,
    borderWidth: 0.9,
    borderOpacity: 0.16,
    borderDashArray: [2, 5],
  });

  // Frame + inset keyline drawn above the washes.
  page.drawRectangle({
    x: 18,
    y: 18,
    width: PAGE_WIDTH - 36,
    height: PAGE_HEIGHT - 36,
    borderColor: primary,
    borderWidth: 2.4,
  });
  page.drawRectangle({
    x: 27,
    y: 27,
    width: PAGE_WIDTH - 54,
    height: PAGE_HEIGHT - 54,
    borderColor: line,
    borderWidth: 0.8,
  });

  // Header: logo + wordmark on the left, level badge on the right.
  page.drawImage(logo, { x: 52, y: PAGE_HEIGHT - 74, width: 42, height: 42 });
  page.drawText("Portoland", {
    x: 104,
    y: PAGE_HEIGHT - 52,
    size: 25,
    font: display,
    color: greenDeep,
  });
  drawTrackedText(page, "BRAZILIAN PORTUGUESE FOR REAL CONVERSATIONS", {
    x: 105,
    y: PAGE_HEIGHT - 67,
    size: 6.2,
    font: bold,
    color: muted,
    spacing: 1.05,
  });

  const badgeWidth = 84;
  const badgeHeight = 22;
  const badgeX = PAGE_WIDTH - 52 - badgeWidth;
  const badgeY = PAGE_HEIGHT - 59;
  page.drawRectangle({ x: badgeX, y: badgeY, width: badgeWidth, height: badgeHeight, color: primary });
  const badgeLabel = `LEVEL ${level.code}`;
  const badgeSpacing = 1.5;
  const badgeLabelWidth = textWidth(badgeLabel, black, 7, badgeSpacing);
  drawTrackedText(page, badgeLabel, {
    x: badgeX + (badgeWidth - badgeLabelWidth) / 2,
    y: badgeY + 7.7,
    size: 7,
    font: black,
    color: accent,
    spacing: badgeSpacing,
  });

  // Main heading.
  drawCenteredText(page, "PORTOLAND · CERTIFICADO DE CONCLUSÃO", {
    y: 466,
    size: 7.4,
    font: black,
    color: primary,
    spacing: 2.1,
  });
  drawCenteredText(page, "Certificate of Completion", {
    y: 428,
    size: 32,
    font: display,
    color: primary,
  });

  page.drawLine({
    start: { x: CENTER_X - 74, y: 414 },
    end: { x: CENTER_X - 12, y: 414 },
    thickness: 1.7,
    color: accent,
  });
  page.drawLine({
    start: { x: CENTER_X + 12, y: 414 },
    end: { x: CENTER_X + 74, y: 414 },
    thickness: 1.7,
    color: accent,
  });
  page.drawCircle({ x: CENTER_X, y: 414, size: 2.4, color: primary });

  page.drawText("This certifies that", {
    x: CENTER_X - body.widthOfTextAtSize("This certifies that", 10.8) / 2,
    y: 387,
    size: 10.8,
    font: body,
    color: muted,
  });

  // Learner name, scaled to fit the line and wrapped only when truly long.
  const nameLayout = layoutName(name, display);
  nameLayout.lines.forEach((line, index) => {
    const lineWidth = display.widthOfTextAtSize(line, nameLayout.size);
    page.drawText(line, {
      x: CENTER_X - lineWidth / 2,
      y: nameLayout.baselines[index],
      size: nameLayout.size,
      font: display,
      color: primary,
    });
  });
  const widestNameLine = Math.max(...nameLayout.lines.map((line) => display.widthOfTextAtSize(line, nameLayout.size)));
  const underlineWidth = Math.max(260, Math.min(660, widestNameLine + 52));
  page.drawLine({
    start: { x: CENTER_X - underlineWidth / 2, y: nameLayout.underlineY },
    end: { x: CENTER_X + underlineWidth / 2, y: nameLayout.underlineY },
    thickness: 3,
    color: accent,
  });

  const completedLine = `has successfully completed the ${level.code} level`;
  page.drawText(completedLine, {
    x: CENTER_X - body.widthOfTextAtSize(completedLine, 10.8) / 2,
    y: nameLayout.completedY,
    size: 10.8,
    font: body,
    color: muted,
  });

  drawCenteredText(page, `${level.code} · ${level.title}`, {
    y: nameLayout.levelY,
    size: 24,
    font: display,
    color: primary,
  });

  const outcome = `Demonstrated ability to ${level.outcome.charAt(0).toLowerCase()}${level.outcome.slice(1)}`;
  const outcomeLines = wrapText(outcome, body, 9.7, 610);
  outcomeLines.slice(0, 2).forEach((outcomeLine, index) => {
    page.drawText(outcomeLine, {
      x: CENTER_X - body.widthOfTextAtSize(outcomeLine, 9.7) / 2,
      y: nameLayout.outcomeY - index * 13,
      size: 9.7,
      font: body,
      color: ink,
    });
  });

  // Completion facts.
  const lessons = certificateLessons(level).length;
  const stats = [
    { value: String(level.units.length), label: "UNITS" },
    { value: String(lessons), label: "LESSONS" },
    { value: "100%", label: "COMPLETED" },
  ];
  const statWidth = 132;
  const statGap = 10;
  const statsTotal = stats.length * statWidth + (stats.length - 1) * statGap;
  const statsStart = CENTER_X - statsTotal / 2;
  stats.forEach((stat, index) => {
    const x = statsStart + index * (statWidth + statGap);
    page.drawRectangle({
      x,
      y: nameLayout.statsY,
      width: statWidth,
      height: 46,
      color: color("#fff9ec"),
      borderColor: line,
      borderWidth: 0.9,
    });
    const valueWidth = display.widthOfTextAtSize(stat.value, 17.5);
    page.drawText(stat.value, {
      x: x + (statWidth - valueWidth) / 2,
      y: nameLayout.statsY + 23,
      size: 17.5,
      font: display,
      color: primary,
    });
    const labelSpacing = 1.05;
    const labelWidth = textWidth(stat.label, black, 6.2, labelSpacing);
    drawTrackedText(page, stat.label, {
      x: x + (statWidth - labelWidth) / 2,
      y: nameLayout.statsY + 10,
      size: 6.2,
      font: black,
      color: muted,
      spacing: labelSpacing,
    });
  });

  // Footer: divider, signature, issue date, and level seal.
  page.drawLine({
    start: { x: 52, y: 136 },
    end: { x: PAGE_WIDTH - 52, y: 136 },
    thickness: 0.8,
    color: line,
  });

  page.drawText("Portoland", { x: 52, y: 98, size: 21, font: display, color: greenDeep });
  page.drawLine({ start: { x: 52, y: 92 }, end: { x: 192, y: 92 }, thickness: 1.1, color: primary });
  drawTrackedText(page, "PORTOLAND LEARNING", {
    x: 52,
    y: 78,
    size: 6.2,
    font: black,
    color: muted,
    spacing: 1.05,
  });

  drawTrackedText(page, "ISSUED", {
    x: 238,
    y: 98,
    size: 6.2,
    font: black,
    color: muted,
    spacing: 1.15,
  });
  page.drawText(formatCertificateDate(issuedAt), {
    x: 238,
    y: 79,
    size: 11.5,
    font: bold,
    color: primary,
  });

  drawSeal(page, fonts, theme, level.code);

  return pdf.save();
}
