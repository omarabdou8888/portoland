"use client";

import Link from "next/link";
import { useProgress } from "@/lib/useProgress";
import { getLevel, levelLessonCount, playableLessons, totalLessonCount } from "@/lib/levels";
import { cx } from "@/lib/cx";
import { Chip } from "@/components/ui/Chip";
import { ArrowLeftIcon, BookIcon, CompassIcon, MapIcon } from "@/components/ui/icons";
import { UnitCard } from "./UnitCard";
import styles from "./Roadmap.module.css";

interface LevelPageProps {
  levelId: string;
}

export function LevelPage({ levelId }: LevelPageProps) {
  const level = getLevel(levelId);
  const { completed, hydrated } = useProgress();

  if (!level) {
    return (
      <div className={cx("container", styles.missing)}>
        <h1>Level not found</h1>
        <p>That level does not exist yet.</p>
        <Link href="/" className={styles.backLink}>
          <ArrowLeftIcon size={17} /> Back home
        </Link>
      </div>
    );
  }

  const live = playableLessons().filter((lesson) => level.units.some((unit) => unit.id === lesson.unitId));
  const done = hydrated ? live.filter((lesson) => completed.has(lesson.id)).length : 0;
  const plannedTotal = levelLessonCount(level);
  const active = level.status === "available";

  return (
    <div className={styles.page} data-level={level.id}>
      <div className="container">
        <nav className={styles.breadcrumb} aria-label="Breadcrumb">
          <Link href="/">Learn</Link>
          <span aria-hidden="true">/</span>
          <span>{level.code}</span>
        </nav>

        <header className={styles.levelHero}>
          <div className={styles.levelHeroCopy}>
            <div className={styles.levelHeroChips}>
              <span className={styles.heroChip}>Level {level.code}</span>
              <span className={styles.heroChip}>{active ? "Live now" : "Roadmap"}</span>
            </div>
            <p className={styles.heroTagline}>{level.tagline}</p>
            <h1 className={styles.heroTitle}>{level.title}</h1>
            <p className={styles.heroDescription}>{level.description}</p>
            <p className={styles.heroOutcome}>
              <strong>By the end:</strong> {level.outcome}
            </p>
            <div className={styles.heroStats}>
              <div>
                <MapIcon size={18} />
                <span>
                  <strong>{level.units.length}</strong> units
                </span>
              </div>
              <div>
                <BookIcon size={18} />
                <span>
                  <strong>{plannedTotal}</strong> lessons planned
                </span>
              </div>
              <div>
                <CompassIcon size={18} />
                <span>
                  <strong>{live.length}</strong> live now
                </span>
              </div>
            </div>
          </div>
          <div className={styles.levelHeroArt} aria-hidden="true">
            <span className={styles.heroCode}>{level.code}</span>
            <span className={styles.heroSeal}>{active ? `${done}/${live.length} complete` : "Em breve"}</span>
          </div>
        </header>

        {!active && (
          <div className={styles.roadmapNotice}>
            <span className={styles.roadmapNoticeIcon} aria-hidden="true">
              🧭
            </span>
            <div>
              <strong>This level is mapped out — lessons are on the way.</strong>
              <p>
                You can already see every stop below. Content is being built one unit at a time, starting with
                A1. Try the live A1 lesson while the rest of the route fills in.
              </p>
            </div>
            <Link href="/a1" className={styles.noticeLink}>
              Open A1 <ArrowLeftIcon size={16} className={styles.flipIcon} />
            </Link>
          </div>
        )}

        <section aria-labelledby="units-title">
          <div className={styles.sectionHead}>
            <div>
              <p className={styles.eyebrow}>As paradas</p>
              <h2 id="units-title" className={styles.sectionTitle}>
                Units in {level.code}
              </h2>
            </div>
            <p className={styles.sectionNote}>
              Each unit is a stop on the route: a few focused lessons, then one conversation review that recycles
              everything before it.
            </p>
          </div>

          <div className={styles.unitGrid}>
            {level.units.map((unit) => (
              <UnitCard key={unit.id} level={level} unit={unit} />
            ))}
          </div>
        </section>

        <div className={styles.levelBack}>
          <Link href="/" className={styles.backLink}>
            <ArrowLeftIcon size={17} /> All levels
          </Link>
        </div>
      </div>
    </div>
  );
}
