"use client";

import { useState } from "react";
import type { ReviewGrade } from "@/lib/srs";
import type { ReviewItem } from "@/lib/useReviews";
import { ProgressBar } from "@/components/lesson/ProgressBar";
import { FlashCard } from "./FlashCard";
import { GradeBar } from "./GradeBar";
import type { ReviewSummary } from "./types";
import styles from "./Review.module.css";

interface ReviewScreenProps {
  items: ReviewItem[];
  onGrade: (item: ReviewItem, grade: ReviewGrade) => Promise<void>;
  onComplete: (summary: ReviewSummary) => void;
}

export function ReviewScreen({ items, onGrade, onComplete }: ReviewScreenProps) {
  const [index, setIndex] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [busy, setBusy] = useState(false);
  const [summary, setSummary] = useState<ReviewSummary>({ reviewed: 0, again: 0, hard: 0, good: 0, easy: 0 });

  const item = items[index];
  if (!item) return null;

  async function handleGrade(grade: ReviewGrade) {
    if (busy) return;
    setBusy(true);
    try {
      await onGrade(item, grade);
      const next: ReviewSummary = {
        ...summary,
        reviewed: summary.reviewed + 1,
        [grade]: summary[grade] + 1,
      };
      setSummary(next);
      if (index >= items.length - 1) {
        onComplete(next);
      } else {
        setIndex((value) => value + 1);
        setRevealed(false);
      }
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className={styles.session}>
      <div className={styles.sessionTop}>
        <div>
          <p className={styles.eyebrow}>Revisão inteligente</p>
          <p className={styles.sessionCount}>
            Card <strong>{index + 1}</strong> of {items.length}
          </p>
        </div>
        <div className={styles.sessionProgress}>
          <ProgressBar current={index + 1} total={items.length} />
        </div>
      </div>

      <FlashCard card={item.card} revealed={revealed} onReveal={() => setRevealed(true)} />

      {revealed ? (
        <div className={styles.gradeWrap}>
          <p className={styles.gradePrompt}>How well did you remember?</p>
          <GradeBar disabled={busy} onGrade={(grade) => void handleGrade(grade)} />
        </div>
      ) : null}
    </div>
  );
}
