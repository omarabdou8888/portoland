export type LevelId = "a1" | "a2" | "b1" | "b2";

export type LessonStatus = "available" | "locked";

export type UnitStatus = "available" | "planned";

export type UnitTrack = "grammar" | "vocab" | "conversation";

export type LessonKind = "core" | "review" | "vocab" | "checkpoint";

export interface Level {
  id: LevelId;
  code: string;
  title: string;
  tagline: string;
  description: string;
  outcome: string;
  status: "available" | "planned";
  units: Unit[];
}

export interface Unit {
  id: string;
  number: number;
  title: string;
  description: string;
  status: UnitStatus;
  lessons: LessonMeta[];
  /** Which path the unit belongs to. Defaults to "grammar" for existing units. */
  track?: UnitTrack;
  /** Number of deck entries introduced by a vocabulary unit (for display). */
  vocabularyCount?: number;
  /** Used for units whose lessons are still being written. */
  plannedCoreLessons?: number;
  plannedReview?: boolean;
}

export interface LessonMeta {
  id: string;
  unitId: string;
  number: number;
  title: string;
  subtitle: string;
  canDo: string;
  estimatedMinutes: number;
  status: LessonStatus;
  /**
   * Review and checkpoint lessons recycle earlier material and introduce no
   * new cards. Vocabulary lessons introduce deck entries in compact batches.
   */
  kind?: LessonKind;
}

export interface Lesson {
  id: string;
  steps: Step[];

}

export interface VocabStep {
  type: "vocab";
  pt: string;
  en: string;
  example: string;
  exampleEn: string;
  /**
   * Existing grammar-lesson cards that match cleaned CSV rows can claim those
   * ranks so they count toward level coverage.
   */
  ranks?: number[];
}

export interface VocabBatchItem {
  /** Learner-facing Portuguese entry, including the article where relevant. */
  pt: string;
  en: string;
  /** Structured part of speech (not shown as raw marker text). */
  partOfSpeech?: string[];
  gender?: "m" | "f" | "m/f";
  /** Optional example for recycling cards; headword audio is always required. */
  example?: string;
  exampleEn?: string;
  /** CSV ranks covered by this card. Required for new deck vocabulary cards. */
  ranks?: number[];
  /** Card key override for same-form entries with different senses. */
  key?: string;
}

/**
 * Compact vocabulary step: about five entries on one screen. Used by the
 * `Vocabulário em uso` track instead of one screen per word.
 */
export interface VocabBatchStep {
  type: "vocabBatch";
  title?: string;
  hint?: string;
  /** Recycled items only: shown for review but does not create new cards. */
  recycle?: boolean;
  items: VocabBatchItem[];
}

export interface ContextLine {
  speaker: string;
  pt: string;
  en: string;
}

/**
 * Short context dialogue or paragraph that opens a vocabulary lesson. It is
 * read-only and silent by design: audio is reserved for headwords, exercises,
 * and the conversation track.
 */
export interface ContextStep {
  type: "context";
  eyebrow?: string;
  title: string;
  intro?: string;
  paragraph?: string;
  paragraphEn?: string;
  lines?: ContextLine[];
  note?: string;
}

export type GrammarBlock =
  | { kind: "paragraph"; text: string }
  | { kind: "ruleBox"; items: string[] }
  | { kind: "note"; text: string }
  | {
      kind: "examples";
      items: { pt: string; en: string; speak: string }[];
    };

export interface GrammarStep {
  type: "grammar";
  title: string;
  blocks: GrammarBlock[];
}

export interface ChoiceStep {
  type: "choice";
  title: string;
  hint?: string;
  options: string[];
  answer: string;
}

export interface FillStep {
  type: "fill";
  title: string;
  hint?: string;
  sentence: string;
  options: string[];
  answer: string;
}

export interface ListenStep {
  type: "listen";
  title: string;
  hint?: string;
  audio: string;
  options: string[];
  answer: string;
}

export interface MatchStep {
  type: "match";
  title: string;
  hint?: string;
  pairs: { pt: string; en: string }[];
}

export interface WordbankStep {
  type: "wordbank";
  title: string;
  hint?: string;
  source: string;
  tokens: string[];
  answer: string;
}

export interface TypeStep {
  type: "type";
  title: string;
  hint?: string;
  source: string;
  placeholder: string;
  accept: string[];
  answer: string;
}

export type Step =
  | VocabStep
  | VocabBatchStep
  | ContextStep
  | GrammarStep
  | ChoiceStep
  | FillStep
  | ListenStep
  | MatchStep
  | WordbankStep
  | TypeStep;

export type ExerciseStep = Exclude<Step, VocabStep | VocabBatchStep | ContextStep | GrammarStep>;

export function isExerciseStep(step: Step): step is ExerciseStep {
  return step.type !== "vocab" && step.type !== "vocabBatch" && step.type !== "context" && step.type !== "grammar";
}

/** Lowercase, strip accents and punctuation, and collapse whitespace. */
export function normalizeAnswer(value: string): string {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

/** Every phrase in a lesson that should resolve to a pre-generated audio file. */
export function getSpokenPhrases(lesson: Lesson): string[] {
  const phrases: string[] = [];

  for (const step of lesson.steps) {
    if (step.type === "vocab") {
      phrases.push(step.pt, step.example);
    } else if (step.type === "vocabBatch") {
      // Batch vocabulary uses headword audio only; example/dialogue audio is
      // reserved for exercises and conversation lessons.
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

  return Array.from(new Set(phrases.map((p) => p.trim()).filter(Boolean)));
}
