"use client";

import { Button } from "@/components/ui/Button";
import { CountUp } from "@/components/ui/CountUp";
import { MascotBubble } from "@/components/ui/MascotBubble";
import { ArrowRightIcon } from "@/components/ui/icons";
import type { ReviewSummary } from "./types";
import styles from "./Review.module.css";

interface SessionSummaryProps {
  summary: ReviewSummary;
  onDone: () => void;
}

export function SessionSummary({ summary, onDone }: SessionSummaryProps) {
  return (
    <section className={styles.summaryCard} aria-labelledby="review-summary-title">
      <MascotBubble tone="green" compact>
        <strong>Revisão concluída!</strong> Each recall makes the word easier to reach next time.
      </MascotBubble>
      <p className={styles.eyebrow} style={{ marginTop: "1.4rem" }}>
        Session complete
      </p>
      <h1 id="review-summary-title" className={styles.summaryTitle}>
        <CountUp value={summary.reviewed} /> card{summary.reviewed === 1 ? "" : "s"} reviewed
      </h1>

      <div className={styles.summaryGrid}>
        <div>
          <strong>{summary.again}</strong>
          <span>Again</span>
        </div>
        <div>
          <strong>{summary.hard}</strong>
          <span>Hard</span>
        </div>
        <div>
          <strong>{summary.good}</strong>
          <span>Good</span>
        </div>
        <div>
          <strong>{summary.easy}</strong>
          <span>Easy</span>
        </div>
      </div>

      <div className={styles.summaryActions}>
        <Button size="lg" onClick={onDone}>
          Back to review <ArrowRightIcon size={19} />
        </Button>
        <Button href="/" variant="secondary" size="lg">
          Home
        </Button>
      </div>
    </section>
  );
}
