"use client";

import { useMemo, useState } from "react";
import { normalizeAnswer, type WordbankStep } from "@/lib/types";
import { cx } from "@/lib/cx";
import { Chip } from "@/components/ui/Chip";
import { CloseIcon } from "@/components/ui/icons";
import type { StepViewProps } from "./types";
import styles from "./Steps.module.css";

interface BankToken {
  id: number;
  text: string;
}

function shuffleTokens(tokens: string[]): BankToken[] {
  const items = tokens.map((text, id) => ({ id, text }));
  // Deterministic rotation keeps author-provided token order mostly intact.
  const offset = items.length > 2 ? 1 : 0;
  return [...items.slice(offset), ...items.slice(0, offset)];
}

export function WordbankStepView({ step, checked, onDraft }: StepViewProps<WordbankStep>) {
  const bank = useMemo(() => shuffleTokens(step.tokens), [step.tokens]);
  const [placed, setPlaced] = useState<BankToken[]>([]);
  const normalizedTarget = normalizeAnswer(step.answer);

  function update(next: BankToken[]) {
    setPlaced(next);
    const value = next.map((token) => token.text).join(" ");
    onDraft(value.trim() ? { correct: normalizeAnswer(value) === normalizedTarget } : null);
  }

  function addToken(token: BankToken) {
    if (checked) return;
    update([...placed, token]);
  }

  function removeToken(id: number) {
    if (checked) return;
    update(placed.filter((token) => token.id !== id));
  }

  const placedIds = new Set(placed.map((token) => token.id));
  const answerState = !checked ? "idle" : normalizeAnswer(placed.map((t) => t.text).join(" ")) === normalizedTarget ? "correct" : "wrong";

  return (
    <div className={styles.exercise}>
      <Chip tone="blue">Build the sentence</Chip>
      <h2 className={styles.stepTitle}>{step.title}</h2>
      {step.hint ? <p className={styles.stepHint}>{step.hint}</p> : null}

      <div className={styles.sourceCard}>
        <span className={styles.sourceLabel}>Say this in Portuguese</span>
        <p className={styles.sourceText}>{step.source}</p>
      </div>

      <div className={styles.wordbankAnswer} data-state={answerState} aria-label="Your sentence" aria-live="polite">
        {placed.length === 0 ? (
          <span className={styles.wordbankPlaceholder}>Tap the words below in order...</span>
        ) : (
          placed.map((token) => (
            <button
              key={token.id}
              type="button"
              className={styles.wordToken}
              onClick={() => removeToken(token.id)}
              disabled={checked}
              aria-label={`Remove ${token.text}`}
            >
              {token.text}
              {!checked ? <CloseIcon size={13} /> : null}
            </button>
          ))
        )}
      </div>

      <div className={styles.wordbankBank} role="group" aria-label="Word bank">
        {bank.map((token) => (
          <button
            key={token.id}
            type="button"
            lang="pt-BR"
            className={cx(styles.bankToken, placedIds.has(token.id) && styles.bankTokenUsed)}
            disabled={checked || placedIds.has(token.id)}
            onClick={() => addToken(token)}
          >
            {token.text}
          </button>
        ))}
      </div>
    </div>
  );
}
