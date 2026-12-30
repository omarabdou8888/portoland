import Link from "next/link";
import type { LessonMeta, Level, Unit } from "@/lib/types";
import { ArrowLeftIcon } from "@/components/ui/icons";
import { ProgressBar } from "./ProgressBar";
import styles from "./LessonChrome.module.css";

interface LessonTopBarProps {
  level: Level;
  unit: Unit;
  lesson: LessonMeta;
  currentStep: number;
  totalSteps: number;
}

export function LessonTopBar({ level, unit, lesson, currentStep, totalSteps }: LessonTopBarProps) {
  return (
    <header className={styles.topBar}>
      <div className={styles.topBarInner}>
        <div className={styles.topBarRow}>
          <Link href={`/${level.id}/${unit.id}`} className={styles.backButton} aria-label={`Back to ${unit.title}`}>
            <ArrowLeftIcon size={19} />
            <span className={styles.backLabel}>Exit</span>
          </Link>
          <div className={styles.topBarTitle}>
            <p className={styles.topBarKicker}>
              {level.code} · Unit {unit.number} ·{" "}
              {lesson.kind === "review"
                ? "Review"
                : lesson.kind === "checkpoint"
                  ? "Checkpoint"
                  : lesson.kind === "vocab"
                    ? `Vocabulário ${String(lesson.number).padStart(2, "0")}`
                    : `Lesson ${lesson.number}`}
            </p>
            <p className={styles.topBarLesson}>{lesson.title}</p>
          </div>
          <p className={styles.stepCounter} aria-live="polite">
            <strong>{currentStep}</strong> / {totalSteps}
          </p>
        </div>
        <ProgressBar current={currentStep} total={totalSteps} />
      </div>
    </header>
  );
}
