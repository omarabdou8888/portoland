import Link from "next/link";
import type { Level } from "@/lib/types";
import { levelLessonCount } from "@/lib/levels";
import { cx } from "@/lib/cx";
import { ArrowRightIcon } from "@/components/ui/icons";
import styles from "./Home.module.css";

interface LevelCardProps {
  level: Level;
  completedCount: number;
  playableCount: number;
}

export function LevelCard({ level, completedCount, playableCount }: LevelCardProps) {
  const active = level.status === "available";
  const percent = playableCount > 0 ? Math.round((completedCount / playableCount) * 100) : 0;
  const unitCount = level.units.length;
  const lessonsPlanned = levelLessonCount(level);

  return (
    <Link
      href={`/${level.id}`}
      className={cx(styles.levelCard, active && styles.levelCardActive)}
      style={{ ["--level-hue" as string]: level.id }}
      aria-label={`${level.code}: ${level.title}`}
    >
      <div className={styles.levelCardTop}>
        <span className={styles.levelCode}>{level.code}</span>
        <span className={cx(styles.levelStatus, active && styles.levelStatusActive)}>
          {active ? "Live" : "Roadmap"}
        </span>
      </div>

      <div className={styles.levelCardBody}>
        <h3 className={styles.levelTitle}>{level.title}</h3>
        <p className={styles.levelTagline}>{level.tagline}</p>
      </div>

      <div className={styles.levelCardMeta}>
        <span>
          {unitCount} units · {lessonsPlanned} lessons
        </span>
        {active ? (
          <span>
            {completedCount}/{playableCount} live complete
          </span>
        ) : (
          <span>Planned</span>
        )}
      </div>

      <div className={styles.levelCardFooter}>
        {active ? (
          <div className={styles.levelProgress} aria-label={`${percent}% of live lessons complete`}>
            <span style={{ width: `${percent}%` }} />
          </div>
        ) : (
          <div className={styles.levelProgressPlanned} aria-hidden="true" />
        )}

        <span className={styles.levelArrow} aria-hidden="true">
          <ArrowRightIcon size={18} />
        </span>
      </div>
    </Link>
  );
}
