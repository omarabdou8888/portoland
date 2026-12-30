"use client";

import { useMemo, useState } from "react";
import type { ChoiceStep } from "@/lib/types";
import { seededShuffle } from "@/lib/shuffle";
import { Chip } from "@/components/ui/Chip";
import { OptionButton, type OptionState } from "@/components/ui/OptionButton";
import type { StepViewProps } from "./types";
import styles from "./Steps.module.css";

export function ChoiceStepView({ step, checked, onDraft }: StepViewProps<ChoiceStep>) {
  const [selected, setSelected] = useState<string | null>(null);
  const options = useMemo(
    () => seededShuffle(step.options, `${step.type}:${step.title}:${step.options.join("|")}`),
    [step.type, step.title, step.options],
  );

  function choose(option: string) {
    if (checked) return;
    setSelected(option);
    onDraft({ correct: option === step.answer });
  }

  function stateFor(option: string): OptionState {
    if (!checked) return "idle";
    if (option === step.answer) return "correct";
    if (option === selected) return "wrong";
    return "muted";
  }

  return (
    <div className={styles.exercise}>
      <Chip tone="blue">Choose one</Chip>
      <h2 className={styles.stepTitle}>{step.title}</h2>
      {step.hint ? <p className={styles.stepHint}>{step.hint}</p> : null}

      <div className={styles.options} role="group" aria-label="Answer options">
        {options.map((option, index) => (
          <OptionButton
            key={option}
            index={index}
            selected={!checked && selected === option}
            state={stateFor(option)}
            disabled={checked}
            onClick={() => choose(option)}
          >
            {option}
          </OptionButton>
        ))}
      </div>
    </div>
  );
}
