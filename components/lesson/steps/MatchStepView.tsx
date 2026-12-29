"use client";

import { useEffect, useMemo, useState } from "react";
import type { MatchStep } from "@/lib/types";
import { cx } from "@/lib/cx";
import { Chip } from "@/components/ui/Chip";
import { CheckIcon } from "@/components/ui/icons";
import type { StepViewProps } from "./types";
import styles from "./Steps.module.css";

function hashString(value: string): number {
  let hash = 2166136261;
  for (let index = 0; index < value.length; index += 1) {
    hash ^= value.charCodeAt(index);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

function shuffle<T>(items: T[], seed: number): T[] {
  const copy = [...items];
  let state = seed || 1;
  for (let index = copy.length - 1; index > 0; index -= 1) {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
    const target = state % (index + 1);
    [copy[index], copy[target]] = [copy[target], copy[index]];
  }
  // Avoid an order identical to the original when there is more than one pair.
  if (copy.length > 1 && copy.every((item, index) => item === items[index])) {
    [copy[0], copy[1]] = [copy[1], copy[0]];
  }
  return copy;
}

export function MatchStepView({ step, checked, onDraft }: StepViewProps<MatchStep>) {
  const rightColumn = useMemo(() => {
    const withIndex = step.pairs.map((pair, pairIndex) => ({ ...pair, pairIndex }));
    return shuffle(withIndex, hashString(step.title));
  }, [step.pairs, step.title]);

  const [selectedLeft, setSelectedLeft] = useState<number | null>(null);
  const [matched, setMatched] = useState<number[]>([]);
  const [wrongRight, setWrongRight] = useState<number | null>(null);
  const [mistakes, setMistakes] = useState(0);

  useEffect(() => {
    if (matched.length === step.pairs.length) {
      onDraft({
        correct: mistakes === 0,
        note:
          mistakes > 0
            ? "You matched every pair — some just needed an extra try."
            : "Every pair matched on the first try.",
      });
    }
  }, [matched.length, mistakes, step.pairs.length, onDraft]);

  function pickLeft(pairIndex: number) {
    if (checked || matched.includes(pairIndex)) return;
    setSelectedLeft(pairIndex);
  }

  function pickRight(pairIndex: number) {
    if (checked || matched.includes(pairIndex) || selectedLeft === null) return;
    if (selectedLeft === pairIndex) {
      setMatched((previous) => [...previous, pairIndex]);
      setSelectedLeft(null);
    } else {
      setMistakes((previous) => previous + 1);
      setWrongRight(pairIndex);
      window.setTimeout(() => {
        setWrongRight((current) => (current === pairIndex ? null : current));
      }, 480);
    }
  }

  const complete = matched.length === step.pairs.length;

  return (
    <div className={styles.exercise}>
      <div className={styles.matchHead}>
        <Chip tone="blue">Match the pairs</Chip>
        <span className={styles.matchCounter} aria-live="polite">
          {matched.length} of {step.pairs.length} matched
        </span>
      </div>
      <h2 className={styles.stepTitle}>{step.title}</h2>
      {step.hint ? <p className={styles.stepHint}>{step.hint}</p> : null}

      <div className={styles.matchGrid}>
        <div className={styles.matchColumn} role="group" aria-label="Portuguese pronouns">
          {step.pairs.map((pair, pairIndex) => {
            const isMatched = matched.includes(pairIndex);
            return (
              <button
                key={pair.pt}
                type="button"
                lang="pt-BR"
                className={cx(
                  styles.matchButton,
                  styles.matchPt,
                  selectedLeft === pairIndex && styles.matchSelected,
                  isMatched && styles.matchMatched,
                )}
                disabled={checked || isMatched}
                aria-pressed={selectedLeft === pairIndex}
                onClick={() => pickLeft(pairIndex)}
              >
                <span>{pair.pt}</span>
                {isMatched ? <CheckIcon size={16} /> : null}
              </button>
            );
          })}
        </div>

        <div className={styles.matchColumn} role="group" aria-label="English meanings">
          {rightColumn.map((pair) => {
            const isMatched = matched.includes(pair.pairIndex);
            return (
              <button
                key={pair.pairIndex}
                type="button"
                className={cx(
                  styles.matchButton,
                  styles.matchEn,
                  wrongRight === pair.pairIndex && styles.matchWrong,
                  isMatched && styles.matchMatched,
                )}
                disabled={checked || isMatched}
                onClick={() => pickRight(pair.pairIndex)}
              >
                <span>{pair.en}</span>
                {isMatched ? <CheckIcon size={16} /> : null}
              </button>
            );
          })}
        </div>
      </div>

      {complete && !checked ? (
        <p className={styles.matchComplete}>
          <CheckIcon size={16} /> All pairs connected. Check your answer below.
        </p>
      ) : null}
    </div>
  );
}
