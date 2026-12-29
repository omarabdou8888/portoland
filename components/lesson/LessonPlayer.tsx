"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { registry } from "@/lib/lessons";
import { findLessonMeta } from "@/lib/levels";
import { isExerciseStep, type Step } from "@/lib/types";
import { useProgress } from "@/lib/useProgress";
import { useAuth } from "@/lib/auth";
import { FeedbackBanner } from "@/components/ui/FeedbackBanner";
import { ArrowLeftIcon, CheckIcon } from "@/components/ui/icons";
import { EndScreen } from "./EndScreen";
import { LessonFooter } from "./LessonFooter";
import { LessonTopBar } from "./LessonTopBar";
import { StepRenderer } from "./steps/StepRenderer";
import type { StepResponse } from "./steps/types";
import styles from "./LessonPlayer.module.css";

interface LessonPlayerProps {
  lessonId: string;
}

function hintFor(step: Step, checked: boolean, response: StepResponse | null, isLast: boolean): string {
  if (!isExerciseStep(step)) {
    if (step.type === "vocab") return "Read it, hear it, then say it aloud before continuing.";
    return "Read the explanation and listen to the examples before continuing.";
  }

  if (!checked) {
    switch (step.type) {
      case "choice":
        return "Pick the option that fits best, then check your answer.";
      case "fill":
        return "Choose the word that completes the sentence.";
      case "listen":
        return "Listen carefully, then choose what you heard.";
      case "match":
        return "Pick a Portuguese item, then its English match.";
      case "wordbank":
        return "Tap the words in order to build the sentence.";
      case "type":
        return "Type your answer in Portuguese, then check it.";
    }
  }

  if (response?.correct) return isLast ? "Last one done — finish the lesson." : "Nice work. Ready for the next step?";
  return "Read the correction, then keep going.";
}

export function LessonPlayer({ lessonId }: LessonPlayerProps) {
  const found = findLessonMeta(lessonId);
  const content = useMemo(
    () => registry.flatMap((entry) => entry.lessons).find((lesson) => lesson.id === lessonId),
    [lessonId],
  );
  const { markComplete, setLastOpened } = useProgress();
  const { user } = useAuth();

  const [currentIndex, setCurrentIndex] = useState(0);
  const [draft, setDraft] = useState<StepResponse | null>(null);
  const [checkedResponse, setCheckedResponse] = useState<StepResponse | null>(null);
  const [results, setResults] = useState<boolean[]>([]);
  const [finished, setFinished] = useState(false);
  const feedbackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (findLessonMeta(lessonId) && registry.some((entry) => entry.lessons.some((lesson) => lesson.id === lessonId))) {
      setLastOpened(lessonId);
    }
    // Only re-run when the lesson changes or the signed-in learner changes.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lessonId, setLastOpened]);

  const exerciseTotal = useMemo(
    () => (content ? content.steps.filter((step) => isExerciseStep(step)).length : 0),
    [content],
  );

  const handleDraft = useCallback((next: StepResponse | null) => {
    setDraft(next);
  }, []);

  if (!found || !content) {
    return (
      <div className={styles.missing}>
        <span className={styles.missingBird} aria-hidden="true">
          🐦
        </span>
        <h1>Lesson not found</h1>
        <p>This lesson is not ready yet. Head back and pick a live lesson.</p>
        <Link href="/" className={styles.missingLink}>
          <ArrowLeftIcon size={17} /> Back home
        </Link>
      </div>
    );
  }

  const { level, unit, lesson } = found;
  const total = content.steps.length;
  const step = content.steps[currentIndex];
  const exercise = isExerciseStep(step);
  const checked = exercise && checkedResponse !== null;
  const isLast = currentIndex >= total - 1;
  const correctCount = results.filter(Boolean).length;

  function moveNext() {
    setCurrentIndex((index) => Math.min(total - 1, index + 1));
    setDraft(null);
    setCheckedResponse(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function finishLesson() {
    markComplete(lesson.id);
    setFinished(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function handlePrimary() {
    if (!exercise) {
      if (isLast) finishLesson();
      else moveNext();
      return;
    }

    if (!checked) {
      if (!draft) return;
      setCheckedResponse(draft);
      setResults((previous) => [...previous, draft.correct]);
      window.setTimeout(() => {
        feedbackRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
      }, 90);
      return;
    }

    if (isLast) finishLesson();
    else moveNext();
  }

  function restart() {
    setCurrentIndex(0);
    setDraft(null);
    setCheckedResponse(null);
    setResults([]);
    setFinished(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  if (finished) {
    return (
      <div className={styles.shell}>
        <EndScreen
          level={level}
          unit={unit}
          lesson={lesson}
          correctCount={correctCount}
          exerciseCount={exerciseTotal}
          totalSteps={total}
          onRestart={restart}
        />
      </div>
    );
  }

  const actionLabel = !exercise
    ? isLast
      ? "Finish lesson"
      : "Continue"
    : !checked
      ? "Check answer"
      : isLast
        ? "Finish lesson"
        : "Continue";

  const actionDisabled = exercise && !checked && draft === null;
  const hint = hintFor(step, checked, checkedResponse, isLast);
  const singleAnswer = step.type === "choice" || step.type === "fill" || step.type === "listen" || step.type === "wordbank" || step.type === "type";

  return (
    <div className={styles.shell}>
      <LessonTopBar
        level={level}
        unit={unit}
        lesson={lesson}
        currentStep={currentIndex + 1}
        totalSteps={total}
      />

      <div className={styles.stage}>
        <div className={styles.progressDots} aria-hidden="true">
          {content.steps.map((item, index) => (
            <span
              key={index}
              data-state={index < currentIndex ? "done" : index === currentIndex ? "current" : "upcoming"}
            />
          ))}
        </div>

        <article className={styles.stepCard} key={currentIndex}>
          <StepRenderer
            step={step}
            checked={checked}
            response={checkedResponse}
            onDraft={handleDraft}
          />

          {checkedResponse ? (
            <div ref={feedbackRef} className={styles.feedbackWrap}>
              <FeedbackBanner
                status={checkedResponse.correct ? "correct" : "incorrect"}
                answer={singleAnswer && !checkedResponse.correct ? step.answer : undefined}
                message={
                  step.type === "match"
                    ? checkedResponse.note ?? "All pairs are connected."
                    : checkedResponse.correct
                      ? undefined
                      : step.type === "wordbank"
                        ? undefined
                        : checkedResponse.note
                }
              />
            </div>
          ) : null}
        </article>

        <p className={styles.signinNote}>
          {user ? "Progress syncs to your account." : "Playing as guest — progress is saved on this device."}
        </p>
      </div>

      <LessonFooter
        hint={hint}
        actionLabel={actionLabel}
        actionDisabled={actionDisabled}
        onAction={handlePrimary}
        icon={actionLabel === "Finish lesson" ? <CheckIcon size={19} /> : undefined}
      />
    </div>
  );
}
