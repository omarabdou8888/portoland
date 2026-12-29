"use client";

import { useReviews } from "@/lib/useReviews";
import { Button } from "@/components/ui/Button";
import { ArrowRightIcon, RepeatIcon } from "@/components/ui/icons";
import styles from "./Home.module.css";

export function ReviewCard() {
  const { user, configured, loading, dueCount, totalCards } = useReviews();

  let title = "Smart review";
  let copy = "Sign in to turn completed lessons into spaced-repetition flashcards.";
  let cta = "Sign in to review";
  let href = "/login";
  let stat = "Conta";

  if (user && loading) {
    copy = "Checking your vocabulary queue...";
    cta = "Open review";
    href = "/review";
  } else if (user) {
    if (totalCards === 0) {
      title = "Your review deck is warming up";
      copy = "Finish a lesson to add its vocabulary to your spaced-repetition queue.";
      cta = "Go to review";
      href = "/review";
      stat = "0 cards";
    } else if (dueCount > 0) {
      title = `${dueCount} card${dueCount === 1 ? "" : "s"} ready to review`;
      copy = "A quick review session now keeps the words you just learned from slipping away.";
      cta = "Start review";
      href = "/review";
      stat = `${totalCards} cards`;
    } else {
      title = "All caught up";
      copy = "Nothing is due right now. Come back later, or review ahead if you are curious.";
      cta = "Open review";
      href = "/review";
      stat = `${totalCards} cards`;
    }
  } else if (!configured) {
    stat = "Preview";
  }

  return (
    <aside className={styles.reviewCard} aria-labelledby="review-card-title">
      <span className={styles.reviewIcon} aria-hidden="true">
        <RepeatIcon size={22} />
      </span>
      <div className={styles.reviewCopy}>
        <div className={styles.reviewHeading}>
          <h2 id="review-card-title">{title}</h2>
          <span className={styles.reviewStat}>{stat}</span>
        </div>
        <p>{copy}</p>
      </div>
      <Button href={href} variant="secondary" size="sm" className={styles.reviewButton}>
        {cta}
        <ArrowRightIcon size={16} />
      </Button>
    </aside>
  );
}
