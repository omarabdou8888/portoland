export type ReviewGrade = "again" | "hard" | "good" | "easy";

export interface ReviewState {
  ease: number;
  intervalDays: number;
  repetitions: number;
  lapses: number;
  dueAt: string;
  reviewedAt: string | null;
  suspended: boolean;
}

const MIN_EASE = 1.3;
const MAX_EASE = 3.2;
const MAX_INTERVAL = 365;
const RELEARN_MINUTES = 10;

export const REVIEW_GRADES: { id: ReviewGrade; label: string; hint: string }[] = [
  { id: "again", label: "Again", hint: "10 min" },
  { id: "hard", label: "Hard", hint: "Shorter" },
  { id: "good", label: "Good", hint: "On track" },
  { id: "easy", label: "Easy", hint: "Longer" },
];

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

function addDays(now: Date, days: number): string {
  return new Date(now.getTime() + days * 86_400_000).toISOString();
}

function addMinutes(now: Date, minutes: number): string {
  return new Date(now.getTime() + minutes * 60_000).toISOString();
}

export function initialReviewState(now = new Date()): ReviewState {
  return {
    ease: 2.5,
    intervalDays: 0,
    repetitions: 0,
    lapses: 0,
    dueAt: now.toISOString(),
    reviewedAt: null,
    suspended: false,
  };
}

/**
 * SM-2 style scheduling with a short relearn step, tuned for vocabulary review.
 */
export function gradeReview(state: ReviewState, grade: ReviewGrade, now = new Date()): ReviewState {
  const base = { ...state, reviewedAt: now.toISOString() };

  if (grade === "again") {
    return {
      ...base,
      ease: clamp(state.ease - 0.2, MIN_EASE, MAX_EASE),
      intervalDays: 0,
      repetitions: 0,
      lapses: state.lapses + 1,
      dueAt: addMinutes(now, RELEARN_MINUTES),
    };
  }

  let ease = state.ease;
  let intervalDays = state.intervalDays;
  const repetitions = state.repetitions + 1;

  if (grade === "hard") {
    ease = clamp(state.ease - 0.15, MIN_EASE, MAX_EASE);
    intervalDays = repetitions === 1 ? 1 : Math.max(1, Math.round(Math.max(1, state.intervalDays) * 1.2));
  } else if (grade === "good") {
    if (repetitions === 1) intervalDays = 1;
    else if (repetitions === 2) intervalDays = 3;
    else intervalDays = Math.round(Math.max(1, state.intervalDays) * state.ease);
  } else {
    ease = clamp(state.ease + 0.15, MIN_EASE, MAX_EASE);
    if (repetitions === 1) intervalDays = 3;
    else intervalDays = Math.round(Math.max(1, state.intervalDays) * state.ease * 1.3) + 1;
  }

  return {
    ...base,
    ease,
    repetitions,
    intervalDays: Math.min(MAX_INTERVAL, Math.max(1, intervalDays)),
    dueAt: addDays(now, Math.min(MAX_INTERVAL, Math.max(1, intervalDays))),
  };
}

export function isDue(state: ReviewState, now = new Date()): boolean {
  if (state.suspended) return false;
  const due = Date.parse(state.dueAt);
  return Number.isFinite(due) ? due <= now.getTime() : true;
}
