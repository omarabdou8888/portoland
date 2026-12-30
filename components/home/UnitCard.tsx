"use client";

import Link from "next/link";
import type { Level, Unit } from "@/lib/types";
import { coreLessonCount, totalLessonCount, unitTrack } from "@/lib/levels";
import { getUnitTheme, themeStyle } from "@/lib/unitTheme";
import { useProgress } from "@/lib/useProgress";
import { cx } from "@/lib/cx";
import { ArrowRightIcon, CheckIcon, LockIcon } from "@/components/ui/icons";
import styles from "./Roadmap.module.css";

interface UnitCardProps {
  level: Level;
  unit: Unit;
}

export function UnitCard({ level, unit }: UnitCardProps) {
  const { completed, hydrated } = useProgress();
  const theme = getUnitTheme(unit.id);
  const style = themeStyle(theme);
  const liveLessons = unit.lessons.filter((lesson) => lesson.status === "available");
  const doneLive = hydrated ? liveLessons.filter((lesson) => completed.has(lesson.id)).length : 0;
  const active = unit.status === "available";
  const core = coreLessonCount(unit);
  const total = totalLessonCount(unit);
  const track = unitTrack(unit);
  const isVocab = track === "vocab";
  const isConversation = track === "conversation";
  const topLabel = isVocab
    ? `Vocabulário · ${String(unit.number).padStart(2, "0")}`
    : isConversation
      ? "Conversa natural"
      : `Parada ${String(unit.number).padStart(2, "0")}`;
  const primaryMeta = isVocab
    ? `${core} vocabulary lessons${unit.vocabularyCount ? ` · ${unit.vocabularyCount} words` : ""}`
    : isConversation
      ? `${core} conversation lessons`
      : `${core} core lessons`;
  const endMeta = isVocab ? "+ checkpoint" : "+ review";

  return (
    <Link
      href={`/${level.id}/${unit.id}`}
      className={cx(styles.unitCard, !active && styles.unitCardPlanned)}
      style={style}
      aria-label={`Unit ${unit.number}: ${unit.title}`}
    >
      <div className={styles.unitTop}>
        <span className={styles.unitNumber}>{topLabel}</span>
        <span className={styles.unitStamp} aria-hidden="true">
          {theme.emoji} {theme.stamp}
        </span>
      </div>

      <div className={styles.unitEmoji} aria-hidden="true">
        {theme.emoji}
      </div>

      <h3 className={styles.unitTitle}>{unit.title}</h3>
      <p className={styles.unitDescription}>{unit.description}</p>

      <div className={styles.unitFooter}>
        <div className={styles.unitMeta}>
          <span>{primaryMeta}</span>
          <span>{endMeta}</span>
        </div>
        {active ? (
          <span className={styles.unitStatusLive}>
            {doneLive > 0 ? <CheckIcon size={14} /> : null}
            {liveLessons.length} of {total} live
          </span>
        ) : (
          <span className={styles.unitStatusPlanned}>
            <LockIcon size={13} /> Em breve
          </span>
        )}
      </div>

      <span className={styles.unitArrow} aria-hidden="true">
        <ArrowRightIcon size={18} />
      </span>
    </Link>
  );
}
