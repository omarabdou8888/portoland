import type { CSSProperties } from "react";
import type { LessonMeta, Unit } from "@/lib/types";
import type { UnitTheme } from "@/lib/unitTheme";
import { themeStyle } from "@/lib/unitTheme";
import { Button } from "@/components/ui/Button";
import { Chip } from "@/components/ui/Chip";
import { ArrowRightIcon, CheckIcon, ClockIcon } from "@/components/ui/icons";
import styles from "./Home.module.css";

interface ContinueHeroProps {
  lesson: LessonMeta;
  unit: Unit;
  theme: UnitTheme;
  completed: boolean;
  allDone: boolean;
  completedCount: number;
  totalPlayable: number;
}

export function ContinueHero({
  lesson,
  unit,
  theme,
  completed,
  allDone,
  completedCount,
  totalPlayable,
}: ContinueHeroProps) {
  const style = themeStyle(theme) as CSSProperties;

  return (
    <article className={styles.continueCard} style={style} aria-labelledby="continue-title">
      <div className={styles.continueTop}>
        <Chip tone="green">Your next step</Chip>
        <span className={styles.continueStamp} aria-hidden="true">
          {theme.emoji} {theme.stamp}
        </span>
      </div>

      <div className={styles.continueBody}>
        <p className={styles.continueUnit}>
          A1 · Unit {unit.number} · {unit.title}
        </p>
        <h2 id="continue-title" className={styles.continueTitle}>
          {allDone ? "Lesson complete. Ready to say it again?" : lesson.title}
        </h2>
        <p className={styles.continueSub}>
          {allDone
            ? "Replay any lesson to keep it fresh — or run this one again. You finished the whole A1–B2 route!"
            : lesson.canDo}
        </p>

        <div className={styles.continueMeta}>
          <span>
            <ClockIcon size={16} /> {lesson.estimatedMinutes} min
          </span>
          <span>
            <CheckIcon size={16} /> {completedCount} of {totalPlayable} live lesson
            {totalPlayable === 1 ? "" : "s"} complete
          </span>
        </div>
      </div>

      <div className={styles.continueFooter}>
        <div className={styles.continueDots} aria-hidden="true">
          {Array.from({ length: Math.max(1, totalPlayable) }, (_, index) => (
            <span key={index} data-done={index < completedCount} />
          ))}
        </div>
        <Button href={`/lesson/${lesson.id}`} size="lg">
          {allDone ? "Practice again" : completedCount > 0 ? "Continue lesson" : "Start lesson"}
          <ArrowRightIcon size={20} />
        </Button>
      </div>

      <div className={styles.continueBird} aria-hidden="true">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/mascot/guide.png" alt="" />
      </div>
    </article>
  );
}
