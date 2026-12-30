"use client";

import { useMemo, useState } from "react";
import type { ListenStep } from "@/lib/types";
import { seededShuffle } from "@/lib/shuffle";
import { Chip } from "@/components/ui/Chip";
import { OptionButton, type OptionState } from "@/components/ui/OptionButton";
import { SpeakerButton } from "@/components/ui/SpeakerButton";
import type { StepViewProps } from "./types";
import styles from "./Steps.module.css";

export function ListenStepView({ step, checked, onDraft }: StepViewProps<ListenStep>) {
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
      <Chip tone="blue">Listening</Chip>
      <h2 className={styles.stepTitle}>{step.title}</h2>
      {step.hint ? <p className={styles.stepHint}>{step.hint}</p> : null}

      <div className={styles.listenPanel}>
        <SpeakerButton text={step.audio} size="lg" tone="light" />
        <div>
          <p className={styles.listenTitle}>Play the audio</p>
          <p className={styles.listenSub}>You can replay it as many times as you like.</p>
        </div>
      </div>

      <div className={styles.options} role="group" aria-label="Listening options">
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
