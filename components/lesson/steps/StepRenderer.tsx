"use client";

import type { Step } from "@/lib/types";
import type { StepResponse } from "./types";
import { VocabStepView } from "./VocabStepView";
import { VocabBatchView } from "./VocabBatchView";
import { ContextView } from "./ContextView";
import { GrammarStepView } from "./GrammarStepView";
import { ChoiceStepView } from "./ChoiceStepView";
import { FillStepView } from "./FillStepView";
import { ListenStepView } from "./ListenStepView";
import { MatchStepView } from "./MatchStepView";
import { WordbankStepView } from "./WordbankStepView";
import { TypeStepView } from "./TypeStepView";

interface StepRendererProps {
  step: Step;
  checked: boolean;
  response: StepResponse | null;
  onDraft: (draft: StepResponse | null) => void;
}

export function StepRenderer({ step, checked, response, onDraft }: StepRendererProps) {
  switch (step.type) {
    case "vocab":
      return <VocabStepView step={step} checked={checked} response={response} onDraft={onDraft} />;
    case "vocabBatch":
      return <VocabBatchView step={step} checked={checked} response={response} onDraft={onDraft} />;
    case "context":
      return <ContextView step={step} checked={checked} response={response} onDraft={onDraft} />;
    case "grammar":
      return <GrammarStepView step={step} checked={checked} response={response} onDraft={onDraft} />;
    case "choice":
      return <ChoiceStepView step={step} checked={checked} response={response} onDraft={onDraft} />;
    case "fill":
      return <FillStepView step={step} checked={checked} response={response} onDraft={onDraft} />;
    case "listen":
      return <ListenStepView step={step} checked={checked} response={response} onDraft={onDraft} />;
    case "match":
      return <MatchStepView step={step} checked={checked} response={response} onDraft={onDraft} />;
    case "wordbank":
      return <WordbankStepView step={step} checked={checked} response={response} onDraft={onDraft} />;
    case "type":
      return <TypeStepView step={step} checked={checked} response={response} onDraft={onDraft} />;
  }
}
