"use client";

import Image from "next/image";
import { levels, playableLessons, findLessonMeta, findUnit } from "@/lib/levels";
import { getUnitTheme } from "@/lib/unitTheme";
import { useProgress } from "@/lib/useProgress";
import { ContinueHero } from "./ContinueHero";
import { LevelCard } from "./LevelCard";
import { ReviewCard } from "./ReviewCard";
import { Chip } from "@/components/ui/Chip";
import { SparklesIcon } from "@/components/ui/icons";
import styles from "./Home.module.css";

export function Home() {
  const { completed, hydrated, progress } = useProgress();
  const playable = playableLessons();
  const completedPlayable = playable.filter((lesson) => completed.has(lesson.id));
  const allDone = hydrated && playable.length > 0 && completedPlayable.length === playable.length;
  const nextLesson =
    playable.find((lesson) => !completed.has(lesson.id)) ??
    playable.find((lesson) => lesson.id === progress.lastOpenedLessonId) ??
    playable[0];

  const found = nextLesson ? findLessonMeta(nextLesson.id) : undefined;
  const unitFound = nextLesson ? findUnit(nextLesson.unitId) : undefined;
  const theme = nextLesson ? getUnitTheme(nextLesson.unitId) : getUnitTheme("unit-01-primeiro-contato");
  const nextUnit = found?.unit ?? unitFound?.unit;
  const completedCount = hydrated ? completedPlayable.length : 0;

  return (
    <div className={styles.page}>
      <section className={styles.hero} aria-labelledby="home-title">
        <div className={styles.heroCopy}>
          <Chip tone="green">
            <SparklesIcon size={14} /> Brazilian Portuguese · A1 → B2
          </Chip>
          <h1 id="home-title" className={styles.heroTitle}>
            Portuguese for <span>real conversations.</span>
          </h1>
          <p className={styles.heroLead}>
            Start with the words you will actually use. Each lesson builds on the last, moving from{" "}
            <em>oi</em> to holding your own in a real Brazilian conversation.
          </p>
          <dl className={styles.heroStats}>
            <div>
              <dt>17</dt>
              <dd>units</dd>
            </div>
            <div>
              <dt>70</dt>
              <dd>grammar topics</dd>
            </div>
            <div>
              <dt>4</dt>
              <dd>levels, A1–B2</dd>
            </div>
          </dl>
        </div>

        {nextLesson && nextUnit ? (
          <ContinueHero
            lesson={nextLesson}
            unit={nextUnit}
            theme={theme}
            completed={hydrated && completed.has(nextLesson.id)}
            allDone={allDone}
            completedCount={completedCount}
            totalPlayable={playable.length}
          />
        ) : null}
      </section>

      <section className={styles.reviewRow} aria-label="Review">
        <ReviewCard />
        <div className={styles.routeNote}>
          <div className={styles.routeNoteBird} aria-hidden="true">
            <Image src="/mascot/guide.png" alt="" width={512} height={512} />
          </div>
          <div>
            <p className={styles.routeNoteKicker}>Como funciona</p>
            <p className={styles.routeNoteText}>
              <strong>One idea at a time.</strong> Every lesson adds a small set of high-frequency
              words, explains one piece of grammar, then recycles both in listening and practice.
            </p>
          </div>
        </div>
      </section>

      <section className={styles.levelsSection} aria-labelledby="levels-title">
        <div className={styles.sectionHeading}>
          <div>
            <p className={styles.eyebrow}>Sua rota</p>
            <h2 id="levels-title" className={styles.sectionTitle}>
              Choose your starting point
            </h2>
          </div>
          <p className={styles.sectionNote}>
            A1 and A2 are complete: 8 units and 41 lessons are live. B1–B2 are mapped out and arriving next.
          </p>
        </div>

        <div className={styles.levelGrid}>
          {levels.map((level) => {
            const live = playable.filter((lesson) => lesson.unitId.startsWith("unit-") && level.units.some((u) => u.id === lesson.unitId));
            const done = hydrated ? live.filter((lesson) => completed.has(lesson.id)).length : 0;
            return <LevelCard key={level.id} level={level} completedCount={done} playableCount={live.length} />;
          })}
        </div>
      </section>
    </div>
  );
}
