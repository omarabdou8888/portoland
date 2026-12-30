"use client";

import Link from "next/link";
import type { LessonMeta, Level, Unit } from "@/lib/types";
import { certificateLessons } from "@/lib/certificates";
import { useProgress } from "@/lib/useProgress";
import { Button } from "@/components/ui/Button";
import { Chip } from "@/components/ui/Chip";
import { Confetti } from "@/components/ui/Confetti";
import { CountUp } from "@/components/ui/CountUp";
import { MascotBubble } from "@/components/ui/MascotBubble";
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  AwardIcon,
  CheckIcon,
  LockIcon,
  RepeatIcon,
  SparklesIcon,
} from "@/components/ui/icons";
import styles from "./EndScreen.module.css";

interface EndScreenProps {
  level: Level;
  unit: Unit;
  lesson: LessonMeta;
  correctCount: number;
  exerciseCount: number;
  totalSteps: number;
  onRestart: () => void;
}

function labelForLesson(lesson: LessonMeta): string {
  if (lesson.kind === "review") return "Review";
  if (lesson.kind === "checkpoint") return "Checkpoint";
  if (lesson.kind === "vocab") return `Vocabulário ${lesson.number}`;
  return `Lesson ${lesson.number}`;
}

export function EndScreen({
  level,
  unit,
  lesson,
  correctCount,
  exerciseCount,
  totalSteps,
  onRestart,
}: EndScreenProps) {
  const { completed, hydrated } = useProgress();
  const accuracy = exerciseCount > 0 ? Math.round((correctCount / exerciseCount) * 100) : 100;
  const levelLessons = certificateLessons(level);
  const levelComplete =
    hydrated && levelLessons.length > 0 && levelLessons.every((item) => completed.has(item.id));
  const nextLesson = unit.lessons.find((item) => item.number > lesson.number);
  const nextAvailable = nextLesson?.status === "available";
  const nextLabel = nextLesson ? labelForLesson(nextLesson) : null;
  const canDo = lesson.canDo.charAt(0).toLowerCase() + lesson.canDo.slice(1);
  const lessonLabel = labelForLesson(lesson);
  const unitHref = `/${level.id}/${unit.id}`;

  return (
    <div className={styles.wrap}>
      <Confetti />
      <section className={styles.card} aria-labelledby="end-title">
        <div className={styles.top}>
          <Chip tone="green">
            <SparklesIcon size={14} /> Lesson complete
          </Chip>
          <span className={styles.unitTag}>
            {level.code} · Unit {unit.number} · {lessonLabel}
          </span>
        </div>

        <div className={styles.birdWrap} aria-hidden="true">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/mascot/guide.png" alt="" />
          <span className={styles.birdBurst} />
        </div>

        <p className={styles.kicker}>Mandou bem!</p>
        <h1 id="end-title" className={styles.title}>
          You finished {lesson.title}
        </h1>
        <p className={styles.lead}>You can now {canDo}</p>

        <div className={styles.stats}>
          <div className={styles.stat}>
            <span className={styles.statValue}>
              <CountUp value={accuracy} suffix="%" />
            </span>
            <span className={styles.statLabel}>Accuracy</span>
          </div>
          <div className={styles.stat}>
            <span className={styles.statValue}>
              <CountUp value={correctCount} />
              <span className={styles.statSmall}>/{exerciseCount}</span>
            </span>
            <span className={styles.statLabel}>Exercises right</span>
          </div>
          <div className={styles.stat}>
            <span className={styles.statValue}>
              <CountUp value={totalSteps} />
            </span>
            <span className={styles.statLabel}>Steps completed</span>
          </div>
        </div>

        {levelComplete ? (
          <div className={styles.certificateReady}>
            <span className={styles.certificateReadyIcon} aria-hidden="true">
              <AwardIcon size={22} />
            </span>
            <div className={styles.certificateReadyCopy}>
              <p className={styles.certificateReadyKicker}>Nível concluído</p>
              <p className={styles.certificateReadyTitle}>Your {level.code} certificate is ready</p>
              <p className={styles.certificateReadySub}>Add your name and download it as a print-ready PDF.</p>
            </div>
            <Link href={`/certificate/${level.id}`} className={styles.certificateReadyLink}>
              Get certificate <ArrowRightIcon size={14} />
            </Link>
          </div>
        ) : null}

        <MascotBubble tone="green" compact className={styles.bubble}>
          <strong>Quer praticar de novo?</strong> Replay the lesson any time. Your progress stays saved on this
          device.
        </MascotBubble>

        {nextLesson ? (
          <div className={styles.nextCard}>
            <span className={styles.nextIcon} aria-hidden="true">
              {nextAvailable ? <ArrowRightIcon size={18} /> : <LockIcon size={18} />}
            </span>
            <div className={styles.nextCopy}>
              <p className={styles.nextKicker}>Next stop</p>
              <p className={styles.nextTitle}>
                {nextLabel} · {nextLesson.title}
              </p>
              <p className={styles.nextSub}>{nextLesson.subtitle}</p>
            </div>
            {nextAvailable ? (
              <Link href={`/lesson/${nextLesson.id}`} className={styles.nextBadge}>
                Next lesson <ArrowRightIcon size={14} />
              </Link>
            ) : (
              <span className={styles.nextBadge}>Em breve</span>
            )}
          </div>
        ) : null}

        <div className={styles.actions}>
          <Button href={unitHref} size="lg">
            Back to unit <ArrowRightIcon size={19} />
          </Button>
          <Button variant="secondary" size="lg" onClick={onRestart}>
            <RepeatIcon size={18} /> Practice again
          </Button>
        </div>

        <div className={styles.links}>
          <Link href={unitHref} className={styles.textLink}>
            <ArrowLeftIcon size={15} /> Unit overview
          </Link>
          <Link href="/" className={styles.textLink}>
            All levels
          </Link>
          <Link href="/review" className={styles.textLink}>
            <CheckIcon size={15} /> Review
          </Link>
        </div>
      </section>
    </div>
  );
}
