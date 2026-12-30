import type { Level, LevelId, LessonMeta } from "@/lib/types";

export interface CertificateTheme {
  /** Main ink for headings, borders, and the level seal. */
  primary: string;
  /** Warm highlight used for washes, rules, and the badge text. */
  accent: string;
  /** Tint used behind the level seal and as the soft lower-left wash. */
  soft: string;
}

export const CERTIFICATE_THEMES: Record<LevelId, CertificateTheme> = {
  a1: { primary: "#0a3b25", accent: "#ffdf00", soft: "#e8f7ee" },
  a2: { primary: "#6b5200", accent: "#ffdf00", soft: "#fff3bf" },
  b1: { primary: "#002776", accent: "#ffdf00", soft: "#e8eeff" },
  b2: { primary: "#0e3b4c", accent: "#ffdf00", soft: "#e6f1f5" },
};

export const CERTIFICATE_MAX_NAME_LENGTH = 60;

export function getCertificateTheme(levelId: LevelId): CertificateTheme {
  return CERTIFICATE_THEMES[levelId];
}

/** Every lesson a learner must finish to earn the level certificate. */
export function certificateLessons(level: Level): LessonMeta[] {
  return level.units.flatMap((unit) => unit.lessons.filter((lesson) => lesson.status === "available"));
}

export function sanitizeCertificateName(value: string): string {
  return value
    .normalize("NFC")
    .replace(/[\u0000-\u001f\u007f]/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, CERTIFICATE_MAX_NAME_LENGTH)
    .trim();
}

/**
 * Characters covered by the embedded display font (Latin scripts, Portuguese
 * accents, Vietnamese, and common typographic punctuation). Keeping names in
 * this set guarantees the preview and PDF render the same glyphs.
 */
const PDF_SAFE_NAME = /^[\u0020-\u007e\u00a0-\u00ff\u0100-\u0148\u014a-\u017e\u1ea0-\u1ef9\u2013\u2014\u2018\u2019\u201c\u201d\u2026]*$/u;

export function isPdfSafeCertificateName(value: string): boolean {
  return PDF_SAFE_NAME.test(sanitizeCertificateName(value));
}

export function isValidCertificateName(value: string): boolean {
  const clean = sanitizeCertificateName(value);
  return clean.length >= 2 && clean.length <= CERTIFICATE_MAX_NAME_LENGTH && PDF_SAFE_NAME.test(clean);
}

/** A friendly starting name from a sign-in email; learners can always edit it. */
export function suggestedCertificateName(email?: string | null): string {
  if (!email) return "";
  const local = email.split("@")[0]?.split("+")[0] ?? "";
  const words = local
    .split(/[._-]+/)
    .map((part) => part.replace(/\d+$/g, ""))
    .filter(Boolean)
    .map((part) => (part.length <= 3 && part === part.toUpperCase() ? part : part.charAt(0).toUpperCase() + part.slice(1).toLowerCase()));
  return sanitizeCertificateName(words.join(" "));
}

/** Local calendar date as YYYY-MM-DD, so the preview and PDF use the same day. */
export function localIsoDate(date = new Date()): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

/** Parse YYYY-MM-DD as a UTC noon date, avoiding timezone drift when formatting. */
export function parseIsoDate(value: string): Date | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  if (!match) return null;
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  const date = new Date(Date.UTC(year, month - 1, day, 12));
  if (date.getUTCFullYear() !== year || date.getUTCMonth() !== month - 1 || date.getUTCDate() !== day) {
    return null;
  }
  return date;
}

const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

/** Format the UTC date behind an ISO calendar day, e.g. "December 30, 2026". */
export function formatCertificateDate(date: Date): string {
  return `${MONTHS[date.getUTCMonth()]} ${date.getUTCDate()}, ${date.getUTCFullYear()}`;
}

export function isoDateToDisplay(value: string): string {
  const parsed = parseIsoDate(value) ?? new Date(Date.UTC(new Date().getFullYear(), new Date().getMonth(), new Date().getDate(), 12));
  return formatCertificateDate(parsed);
}
