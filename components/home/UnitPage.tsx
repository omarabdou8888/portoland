"use client";

import Link from "next/link";
import type { CSSProperties } from "react";
import { useProgress } from "@/lib/useProgress";
import { findUnit, coreLessonCount, totalLessonCount, playableLessons, unitTrack } from "@/lib/levels";
import { getUnitTheme, themeStyle } from "@/lib/unitTheme";
import { cx } from "@/lib/cx";
import { Chip } from "@/components/ui/Chip";
import { ArrowLeftIcon, ArrowRightIcon, BookIcon, RepeatIcon, TargetIcon } from "@/components/ui/icons";
import { LessonCard } from "./LessonCard";
import styles from "./Roadmap.module.css";

interface UnitPageProps {
  levelId: string;
  unitId: string;
}

export function UnitPage({ levelId, unitId }: UnitPageProps) {
  const found = findUnit(unitId);
  const { completed, hydrated } = useProgress();

  if (!found || found.level.id !== levelId) {
    return (
      <div className={cx("container", styles.missing)}>
        <h1>Unit not found</h1>
        <p>This stop is not on the route yet.</p>
        <Link href={`/${levelId}`} className={styles.backLink}>
          <ArrowLeftIcon size={17} /> Back to level
        </Link>
      </div>
    );
  }

  const { level, unit } = found;
  const theme = getUnitTheme(unit.id);
  const live = unit.lessons.filter((lesson) => lesson.status === "available");
  const done = hydrated ? live.filter((lesson) => completed.has(lesson.id)).length : 0;
  const percent = live.length > 0 ? Math.round((done / live.length) * 100) : 0;
  const active = unit.status === "available";
  const core = coreLessonCount(unit);
  const total = totalLessonCount(unit);
  const track = unitTrack(unit);
  const isVocab = track === "vocab";
  const isConversation = track === "conversation";
  const sectionEyebrow = isVocab ? "Vocabulário em uso" : isConversation ? "Conversa natural" : "O caminho";
  const sectionTitle = isVocab ? "Palavras desta unidade" : isConversation ? "Conversas desta unidade" : "Lessons in this unit";
  const nextLesson =
    unit.lessons.find((lesson) => lesson.status === "available" && !completed.has(lesson.id)) ??
    live[0] ??
    playableLessons()[0];

  return (
    <div className={styles.page} data-level={level.id}>
      <div className="container">
        <nav className={styles.breadcrumb} aria-label="Breadcrumb">
          <Link href="/">Learn</Link>
          <span aria-hidden="true">/</span>
          <Link href={`/${level.id}`}>{level.code}</Link>
          <span aria-hidden="true">/</span>
          <span>Unit {unit.number}</span>
        </nav>

        <header className={styles.unitHero} style={themeStyle(theme) as CSSProperties}>
          <div className={styles.unitHeroCopy}>
            <div className={styles.levelHeroChips}>
              <span className={styles.heroChip}>
                {level.code} · {isVocab ? "Vocabulário" : isConversation ? "Conversa natural" : `Unit ${unit.number}`}
              </span>
              <span className={styles.heroChip}>{active ? "Live now" : "Em breve"}</span>
            </div>
            <h1 className={styles.heroTitle}>{unit.title}</h1>
            <p className={styles.heroDescription}>{unit.description}</p>
            <div className={styles.unitHeroMeta}>
              <span>
                <BookIcon size={17} /> {core} {isVocab ? "vocabulary" : isConversation ? "conversation" : "core"} lessons
              </span>
              {isVocab && unit.vocabularyCount ? (
                <span>
                  <TargetIcon size={17} /> {unit.vocabularyCount} words
                </span>
              ) : null}
              <span>
                <RepeatIcon size={17} /> {isVocab ? "1 checkpoint" : "1 conversation review"}
              </span>
            </div>
          </div>
          <div className={styles.unitHeroArt} aria-hidden="true">
            <div className={styles.unitStampBig}>
              <span className={styles.unitStampEmoji}>{theme.emoji}</span>
              <strong>{theme.stamp}</strong>
            </div>
          </div>
        </header>

        {active ? (
          <>
            <section className={styles.unitProgressRow} aria-label="Unit progress">
              <div className={styles.unitProgressCopy}>
                <p className={styles.eyebrow}>Seu progresso</p>
                <p className={styles.unitProgressText}>
                  {done === 0
                    ? "Start with the first conversation. Everything else in this unit builds on it."
                    : done >= live.length
                      ? "You have completed every live lesson in this stop. Practice again any time."
                      : `${done} of ${live.length} live lessons complete. Keep the conversation going.`}
                </p>
              </div>
              <div className={styles.unitProgressBarWrap}>
                <div className={styles.unitProgressBar} role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={percent} aria-label="Unit completion">
                  <span style={{ width: `${percent}%` }} />
                </div>
                <span className={styles.unitProgressPct}>{percent}%</span>
              </div>
            </section>

            <section aria-labelledby="lessons-title">
              <div className={styles.sectionHead}>
                <div>
                  <p className={styles.eyebrow}>{sectionEyebrow}</p>
                  <h2 id="lessons-title" className={styles.sectionTitle}>
                    {sectionTitle}
                  </h2>
                </div>
                <p className={styles.sectionNote}>
                  {live.length < unit.lessons.length
                    ? `${live.length} of ${unit.lessons.length} lessons are ready to play. The rest unlock as they are written.`
                    : `All ${live.length} lessons are ready to play. Go in order or jump to the conversation review.`}
                </p>
              </div>

              <div className={styles.lessonList}>
                {unit.lessons.map((lesson) => (
                  <LessonCard key={lesson.id} lesson={lesson} />
                ))}
              </div>
            </section>
          </>
        ) : (
          <section className={styles.plannedPanel}>
            <div className={styles.plannedPanelBird} aria-hidden="true">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/mascot/guide.png" alt="" />
            </div>
            <div className={styles.plannedPanelCopy}>
              <Chip tone="yellow">Em breve</Chip>
              <h2>This stop is being prepared.</h2>
              <p>
                This unit is planned as <strong>{core} core lessons + 1 conversation review</strong>. Each letter
                and audio file is being crafted by hand, so lessons land here as they are finished.
              </p>
              <div className={styles.plannedPanelMeta}>
                <span>
                  <TargetIcon size={16} /> {total} lessons planned
                </span>
                <span>
                  <BookIcon size={16} /> {level.code} · Unit {unit.number}
                </span>
              </div>
              <div className={styles.plannedPanelActions}>
                {nextLesson ? (
                  <Link href={`/lesson/${nextLesson.id}`} className={styles.noticeLink}>
                    Try the live lesson <ArrowRightIcon size={16} />
                  </Link>
                ) : null}
                <Link href={`/${level.id}`} className={styles.backLink}>
                  <ArrowLeftIcon size={17} /> Back to {level.code}
                </Link>
              </div>
            </div>
          </section>
        )}

        <div className={styles.levelBack}>
          <Link href={`/${level.id}`} className={styles.backLink}>
            <ArrowLeftIcon size={17} /> Back to {level.code}
          </Link>
        </div>
      </div>
    </div>
  );
}
