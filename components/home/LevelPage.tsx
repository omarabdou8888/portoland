"use client";

import Link from "next/link";
import { useProgress } from "@/lib/useProgress";
import { getLevel, levelLessonCount, playableLessons, unitsByTrack } from "@/lib/levels";
import { cx } from "@/lib/cx";
import { Chip } from "@/components/ui/Chip";
import { ArrowLeftIcon, ArrowRightIcon, AwardIcon, BookIcon, CompassIcon, MapIcon } from "@/components/ui/icons";
import { UnitCard } from "./UnitCard";
import styles from "./Roadmap.module.css";

interface LevelPageProps {
  levelId: string;
}

const TRACK_COPY = {
  grammar: {
    eyebrow: "A rota principal",
    title: "Gramática em conversa",
    note: "Each unit is a stop on the route: a few focused lessons, then one conversation review that recycles everything before it.",
  },
  vocab: {
    eyebrow: "Vocabulário em uso",
    title: "Vocabulário em uso",
    note: "Compact word sets with audio, quick practice, and a checkpoint at the end of each unit.",
  },
  conversation: {
    eyebrow: "Conversa natural",
    title: "Conversa natural",
    note: "Everyday expressions, reactions, fillers, and functional language for real conversations.",
  },
} as const;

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
  const remaining = Math.max(0, live.length - done);
  const levelComplete = hydrated && live.length > 0 && done === live.length;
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

        <section
          className={cx(styles.certificateCard, levelComplete && styles.certificateCardReady)}
          aria-label={`${level.code} certificate of completion`}
        >
          <span className={styles.certificateIcon} aria-hidden="true">
            <AwardIcon size={24} />
          </span>
          <div className={styles.certificateCopy}>
            <p className={styles.certificateKicker}>
              {levelComplete ? "Certificado pronto" : "Certificado de conclusão"}
            </p>
            <p className={styles.certificateTitle}>
              {levelComplete
                ? `Your ${level.code} certificate is ready`
                : `Finish ${level.code} to earn your certificate`}
            </p>
            <p className={styles.certificateText}>
              {levelComplete
                ? "Add your name and download it as a print-ready PDF."
                : `${done} of ${live.length} lessons complete — ${remaining} to go. Complete the level to unlock your downloadable PDF.`}
            </p>
          </div>
          <Link href={`/certificate/${level.id}`} className={styles.certificateCta}>
            {levelComplete ? "View certificate" : "Preview certificate"} <ArrowRightIcon size={15} />
          </Link>
        </section>

        {!active && (
          <div className={styles.roadmapNotice}>
            <span className={styles.roadmapNoticeIcon} aria-hidden="true">
              🧭
            </span>
            <div>
              <strong>This level is mapped out — lessons are on the way.</strong>
              <p>
                You can already see every stop below. The full A1–B2 route is complete and ready to play.
              </p>
            </div>
            <Link href="/a1" className={styles.noticeLink}>
              Open A1 <ArrowLeftIcon size={16} className={styles.flipIcon} />
            </Link>
          </div>
        )}

        {unitsByTrack(level).map(({ track, units }) => {
          const copy = TRACK_COPY[track];
          return (
            <section key={track} aria-labelledby={`${track}-units-title`} className={styles.trackSection}>
              <div className={styles.sectionHead}>
                <div>
                  <p className={styles.eyebrow}>{copy.eyebrow}</p>
                  <h2 id={`${track}-units-title`} className={styles.sectionTitle}>
                    {copy.title}
                  </h2>
                </div>
                <p className={styles.sectionNote}>{copy.note}</p>
              </div>

              <div className={styles.unitGrid}>
                {units.map((unit) => (
                  <UnitCard key={unit.id} level={level} unit={unit} />
                ))}
              </div>
            </section>
          );
        })}

        <div className={styles.levelBack}>
          <Link href="/" className={styles.backLink}>
            <ArrowLeftIcon size={17} /> All levels
          </Link>
        </div>
      </div>
    </div>
  );
}
