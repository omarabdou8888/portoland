"use client";

import Image from "next/image";
import { useState } from "react";
import type { ReviewGrade } from "@/lib/srs";
import { useReviews } from "@/lib/useReviews";
import { Button } from "@/components/ui/Button";
import { Chip } from "@/components/ui/Chip";
import { RepeatIcon, SparklesIcon, UserIcon } from "@/components/ui/icons";
import { ReviewScreen } from "./ReviewScreen";
import { SessionSummary } from "./SessionSummary";
import type { ReviewSummary } from "./types";
import styles from "./Review.module.css";

export function ReviewDashboard() {
  const { user, configured, loading, items, dueItems, dueCount, totalCards, grade } = useReviews();
  const [session, setSession] = useState<typeof items | null>(null);
  const [summary, setSummary] = useState<ReviewSummary | null>(null);

  async function handleGrade(item: (typeof items)[number], value: ReviewGrade) {
    await grade(item, value);
  }

  if (!configured || (!loading && !user)) {
    return (
      <section className={styles.gateCard}>
        <div className={styles.gateBird} aria-hidden="true">
          <Image src="/mascot/guide.png" alt="" width={512} height={512} />
        </div>
        <Chip tone="blue">
          <RepeatIcon size={14} /> Smart review
        </Chip>
        <h2>{configured ? "Sign in to start reviewing" : "Accounts unlock smart review"}</h2>
        <p>
          {configured
            ? "Completed lessons feed a spaced-repetition deck. Sign in to see which words are due today and keep them fresh."
            : "Smart review is connected to optional accounts. This preview is running without Supabase keys, so review is waiting for that connection."}
        </p>
        <div className={styles.gateActions}>
          <Button href="/login" size="lg">
            <UserIcon size={18} /> Sign in
          </Button>
          <Button href="/signup" variant="secondary" size="lg">
            Create an account
          </Button>
        </div>
        <p className={styles.gateNote}>
          Guest progress stays on this device. <a href="/">Back to lessons</a>
        </p>
      </section>
    );
  }

  if (loading) {
    return (
      <section className={styles.gateCard} aria-busy="true">
        <div className={styles.gateBird} aria-hidden="true">
          <Image src="/mascot/guide.png" alt="" width={512} height={512} />
        </div>
        <h2>Checking your deck...</h2>
        <p>Gathering vocabulary from your completed lessons.</p>
      </section>
    );
  }

  if (summary) {
    return <SessionSummary summary={summary} onDone={() => setSummary(null)} />;
  }

  if (session) {
    return (
      <ReviewScreen
        items={session}
        onGrade={handleGrade}
        onComplete={(nextSummary) => {
          setSummary(nextSummary);
          setSession(null);
        }}
      />
    );
  }

  return (
    <div>
      <section className={styles.dashboardHero}>
        <div className={styles.dashboardCopy}>
          <Chip tone="blue">
            <SparklesIcon size={14} /> Revisão inteligente
          </Chip>
          <h2>
            {dueCount > 0
              ? `${dueCount} card${dueCount === 1 ? "" : "s"} ready when you are.`
              : totalCards === 0
                ? "Your first review cards are waiting in the course."
                : "You're all caught up."}
          </h2>
          <p>
            {dueCount > 0
              ? "Recall each word before revealing the answer. Your rating decides when it comes back: sooner for tricky words, later for easy ones."
              : totalCards === 0
                ? "Finish a lesson and its vocabulary joins this deck automatically. For now, there is nothing due."
                : "Nothing is due right now. Come back later for a fresh round."}
          </p>
          <div className={styles.dashboardActions}>
            <Button
              size="lg"
              disabled={dueCount === 0}
              onClick={() => setSession(dueItems)}
            >
              Start review <RepeatIcon size={18} />
            </Button>
            <Button href="/" variant="secondary" size="lg">
              Back to lessons
            </Button>
          </div>
        </div>
        <div className={styles.deckArt} aria-hidden="true">
          <div className={styles.cardBackOne} />
          <div className={styles.cardBackTwo} />
          <div className={styles.cardTop}>
            <span className={styles.cardTopLabel}>Due now</span>
            <strong>{dueCount}</strong>
            <span className={styles.cardTopSub}>of {totalCards} cards</span>
          </div>
        </div>
      </section>

      <div className={styles.reviewInfoGrid}>
        <article className={styles.reviewInfoCard}>
          <h3>How it works</h3>
          <p>Reveal the meaning, grade your recall honestly, and the scheduler chooses the next review date.</p>
        </article>
        <article className={styles.reviewInfoCard}>
          <h3>From your lessons</h3>
          <p>Cards come from vocabulary in completed lessons. Each word belongs to the lesson that introduced it.</p>
        </article>
        <article className={styles.reviewInfoCard}>
          <h3>Any device</h3>
          <p>With Supabase connected, progress and review history follow your account wherever you sign in.</p>
        </article>
      </div>
    </div>
  );
}
