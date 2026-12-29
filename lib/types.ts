export type LevelId = "a1" | "a2" | "b1" | "b2";

export type LessonStatus = "available" | "locked";

export type UnitStatus = "available" | "planned";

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
  /** Review lessons recycle earlier material and introduce no new cards. */
  kind?: "core" | "review";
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
  | GrammarStep
  | ChoiceStep
  | FillStep
  | ListenStep
  | MatchStep
  | WordbankStep
  | TypeStep;

export type ExerciseStep = Exclude<Step, VocabStep | GrammarStep>;

export function isExerciseStep(step: Step): step is ExerciseStep {
  return step.type !== "vocab" && step.type !== "grammar";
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
