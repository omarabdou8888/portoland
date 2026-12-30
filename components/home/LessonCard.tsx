"use client";

import Link from "next/link";
import type { LessonMeta } from "@/lib/types";
import { registry } from "@/lib/lessons";
import { useProgress } from "@/lib/useProgress";
import { cx } from "@/lib/cx";
import { Chip } from "@/components/ui/Chip";
import { ArrowRightIcon, CheckIcon, ClockIcon, LockIcon, RepeatIcon } from "@/components/ui/icons";
import styles from "./Roadmap.module.css";

interface LessonCardProps {
  lesson: LessonMeta;
}

export function LessonCard({ lesson }: LessonCardProps) {
  const { completed, hydrated } = useProgress();
  const available = lesson.status === "available";
  const done = hydrated && completed.has(lesson.id);
  const kind = lesson.kind ?? "core";
  const review = kind === "review";
  const checkpoint = kind === "checkpoint";
  const vocab = kind === "vocab";
  const repeatIcon = review || checkpoint;
  const blueChip = review || checkpoint;
  const numberLabel = review
    ? "Review"
    : checkpoint
      ? "Checkpoint"
      : vocab
        ? `Vocabulário ${String(lesson.number).padStart(2, "0")}`
        : `Lesson ${String(lesson.number).padStart(2, "0")}`;
  const stepCount = registry
    .flatMap((entry) => entry.lessons)
    .find((item) => item.id === lesson.id)?.steps.length;

  if (!available) {
    return (
      <article className={cx(styles.lessonCard, styles.lessonCardLocked)} aria-label={`${lesson.title} (coming soon)`}>
        <div className={styles.lessonNumber}>
          <span>{repeatIcon ? <RepeatIcon size={18} /> : String(lesson.number).padStart(2, "0")}</span>
        </div>
        <div className={styles.lessonMain}>
          <div className={styles.lessonKicker}>
            <span>{numberLabel}</span>
            <Chip tone={blueChip ? "blue" : "yellow"}>Em breve</Chip>
          </div>
          <h3 className={styles.lessonTitle}>{lesson.title}</h3>
          <p className={styles.lessonSubtitle}>{lesson.subtitle}</p>
        </div>
        <div className={styles.lessonSide}>
          <span className={styles.lessonLock} aria-hidden="true">
            <LockIcon size={18} />
          </span>
        </div>
      </article>
    );
  }

  return (
    <Link
      href={`/lesson/${lesson.id}`}
      className={cx(styles.lessonCard, styles.lessonCardAvailable, done && styles.lessonCardDone)}
      aria-label={`${done ? "Practice again" : "Start"} lesson: ${lesson.title}`}
    >
      <div className={styles.lessonNumber}>
        <span>
          {done ? <CheckIcon size={22} /> : repeatIcon ? <RepeatIcon size={20} /> : String(lesson.number).padStart(2, "0")}
        </span>
      </div>
      <div className={styles.lessonMain}>
        <div className={styles.lessonKicker}>
          <span>{numberLabel}</span>
          {done ? <Chip tone="green">Completed</Chip> : <Chip tone={blueChip ? "blue" : "green"}>Available now</Chip>}
        </div>
        <h3 className={styles.lessonTitle}>{lesson.title}</h3>
        <p className={styles.lessonSubtitle}>{lesson.subtitle}</p>
        <p className={styles.lessonCanDo}>
          <strong>You will be able to:</strong> {lesson.canDo}
        </p>
        <div className={styles.lessonMeta}>
          <span>
            <ClockIcon size={15} /> {lesson.estimatedMinutes} min
          </span>
          {stepCount ? <span>{stepCount} steps</span> : null}
        </div>
      </div>
      <div className={styles.lessonSide}>
        <span className={styles.lessonCta}>
          {done ? "Practice again" : "Start lesson"}
          <ArrowRightIcon size={18} />
        </span>
      </div>
    </Link>
  );
}
