"use client";

import { useMemo, useState } from "react";
import type { FillStep } from "@/lib/types";
import { seededShuffle } from "@/lib/shuffle";
import { Chip } from "@/components/ui/Chip";
import { OptionButton, type OptionState } from "@/components/ui/OptionButton";
import type { StepViewProps } from "./types";
import styles from "./Steps.module.css";

export function FillStepView({ step, checked, onDraft }: StepViewProps<FillStep>) {
  const [selected, setSelected] = useState<string | null>(null);
  const pieces = step.sentence.split("___");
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

  const blankState = !checked ? "idle" : selected === step.answer ? "correct" : "wrong";

  return (
    <div className={styles.exercise}>
      <Chip tone="blue">Complete the sentence</Chip>
      <h2 className={styles.stepTitle}>{step.title}</h2>
      {step.hint ? <p className={styles.stepHint}>{step.hint}</p> : null}

      <p className={styles.fillSentence} lang="pt-BR">
        {pieces.map((piece, index) => (
          <span key={index}>
            {piece}
            {index < pieces.length - 1 ? (
              <span className={styles.fillBlank} data-state={blankState}>
                {selected ?? "___"}
              </span>
            ) : null}
          </span>
        ))}
      </p>

      <div className={styles.options} role="group" aria-label="Word choices">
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
