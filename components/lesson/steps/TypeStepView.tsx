"use client";

import { useId, useState } from "react";
import { normalizeAnswer, type TypeStep } from "@/lib/types";
import { Chip } from "@/components/ui/Chip";
import type { StepViewProps } from "./types";
import styles from "./Steps.module.css";

export function TypeStepView({ step, checked, onDraft }: StepViewProps<TypeStep>) {
  const inputId = useId();
  const [value, setValue] = useState("");

  function change(next: string) {
    if (checked) return;
    setValue(next);
    const normalized = normalizeAnswer(next);
    onDraft(normalized ? { correct: step.accept.some((accepted) => normalizeAnswer(accepted) === normalized) } : null);
  }

  const state = !checked ? "idle" : step.accept.some((accepted) => normalizeAnswer(accepted) === normalizeAnswer(value)) ? "correct" : "wrong";

  return (
    <div className={styles.exercise}>
      <Chip tone="blue">Write it</Chip>
      <h2 className={styles.stepTitle}>{step.title}</h2>
      {step.hint ? <p className={styles.stepHint}>{step.hint}</p> : null}

      <div className={styles.sourceCard}>
        <span className={styles.sourceLabel}>Translate into Portuguese</span>
        <p className={styles.sourceText}>{step.source}</p>
      </div>

      <label className={styles.typeLabel} htmlFor={inputId}>
        Your answer
      </label>
      <input
        id={inputId}
        type="text"
        className={styles.typeInput}
        data-state={state}
        value={value}
        onChange={(event) => change(event.target.value)}
        placeholder={step.placeholder}
        disabled={checked}
        autoComplete="off"
        autoCapitalize="sentences"
        spellCheck={false}
        lang="pt-BR"
      />
      <p className={styles.typeHelper}>Accents and punctuation are optional when you check your answer.</p>
    </div>
  );
}
