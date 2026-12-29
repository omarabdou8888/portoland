import type { Step } from "@/lib/types";

export interface StepResponse {
  correct: boolean;
  /** Optional custom note for feedback, e.g. matching needed retries. */
  note?: string;
}

export interface StepViewProps<S extends Step = Step> {
  step: S;
  checked: boolean;
  response: StepResponse | null;
  onDraft: (draft: StepResponse | null) => void;
}
