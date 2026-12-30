"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { registry } from "@/lib/lessons";
import { findLessonMeta } from "@/lib/levels";
import { stopSpeech } from "@/lib/speech";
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
    if (step.type === "vocabBatch") {
      return step.recycle
        ? "Read the review words and say them aloud before continuing."
        : "Read, listen, and repeat each word aloud before continuing.";
    }
    if (step.type === "context") {
      return "Read the context and notice the target words before continuing.";
    }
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
  const [maxVisited, setMaxVisited] = useState(0);
  const [drafts, setDrafts] = useState<Record<number, StepResponse | null>>({});
  const [checkedResponses, setCheckedResponses] = useState<Record<number, StepResponse | null>>({});
  const [finished, setFinished] = useState(false);
  const feedbackRefs = useRef<Record<number, HTMLDivElement | null>>({});
  const primaryRef = useRef<() => void>(() => {});

  useEffect(() => {
    if (findLessonMeta(lessonId) && registry.some((entry) => entry.lessons.some((lesson) => lesson.id === lessonId))) {
      setLastOpened(lessonId);
    }
    // Only re-run when the lesson changes or the signed-in learner changes.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lessonId, setLastOpened]);

  useEffect(() => {
    function handleEnter(event: KeyboardEvent) {
      if (event.key !== "Enter" || event.defaultPrevented || event.isComposing) return;
      if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;

      const target = event.target;
      if (!(target instanceof HTMLElement)) return;

      // Footer buttons already do the right thing natively (primary action or Back).
      if (target.closest("footer") || target.closest("a")) return;

      const isTextEntry =
        target.tagName === "INPUT" || target.tagName === "TEXTAREA" || target.isContentEditable;

      // Keyboard-focused controls inside a step (for example an option button reached
      // with Tab) keep their native Enter behavior. Mouse clicks blur those controls,
      // so the next Enter reaches the primary lesson action below.
      const active = document.activeElement;
      if (!isTextEntry && active instanceof HTMLElement && active.tagName === "BUTTON") return;

      event.preventDefault();
      primaryRef.current();
    }

    window.addEventListener("keydown", handleEnter);
    return () => window.removeEventListener("keydown", handleEnter);
  }, []);

  const exerciseTotal = useMemo(
    () => (content ? content.steps.filter((step) => isExerciseStep(step)).length : 0),
    [content],
  );

  // One stable draft callback per step keeps the exercise views from re-firing effects
  // when the player navigates back and forth.
  const draftHandlers = useMemo(
    () =>
      content
        ? content.steps.map((_, index) => (next: StepResponse | null) => {
            setDrafts((previous) => ({ ...previous, [index]: next }));
          })
        : [],
    [content],
  );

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
  const draft = drafts[currentIndex] ?? null;
  const checkedResponse = checkedResponses[currentIndex] ?? null;
  const checked = exercise && checkedResponse !== null;
  const isLast = currentIndex >= total - 1;
  const correctCount = Object.values(checkedResponses).filter(
    (response): response is StepResponse => response !== null && response.correct,
  ).length;

  function moveTo(index: number, allowNewStep: boolean) {
    stopSpeech();
    setCurrentIndex(index);
    if (allowNewStep) {
      setMaxVisited((previous) => Math.max(previous, index));
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function moveNext() {
    moveTo(Math.min(total - 1, currentIndex + 1), true);
  }

  function moveBack() {
    if (currentIndex > 0) moveTo(currentIndex - 1, false);
  }

  function finishLesson() {
    stopSpeech();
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
      setCheckedResponses((previous) => ({ ...previous, [currentIndex]: draft }));
      window.setTimeout(() => {
        feedbackRefs.current[currentIndex]?.scrollIntoView({ behavior: "smooth", block: "center" });
      }, 90);
      return;
    }

    if (isLast) finishLesson();
    else moveNext();
  }

  primaryRef.current = handlePrimary;

  function restart() {
    setCurrentIndex(0);
    setMaxVisited(0);
    setDrafts({});
    setCheckedResponses({});
    setFinished(false);
    feedbackRefs.current = {};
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
  const visitedSteps = content.steps.slice(0, maxVisited + 1);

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

        {visitedSteps.map((item, index) => {
          const active = index === currentIndex;
          const itemExercise = isExerciseStep(item);
          const itemResponse = checkedResponses[index] ?? null;
          const itemChecked = itemExercise && itemResponse !== null;
          const singleAnswer =
            item.type === "choice" ||
            item.type === "fill" ||
            item.type === "listen" ||
            item.type === "wordbank" ||
            item.type === "type";

          return (
            <article key={index} className={styles.stepCard} hidden={!active}>
              <StepRenderer
                step={item}
                checked={itemChecked}
                response={itemResponse}
                onDraft={draftHandlers[index]}
              />

              {itemChecked && itemResponse ? (
                <div
                  ref={(node) => {
                    feedbackRefs.current[index] = node;
                  }}
                  className={styles.feedbackWrap}
                >
                  <FeedbackBanner
                    status={itemResponse.correct ? "correct" : "incorrect"}
                    answer={singleAnswer && !itemResponse.correct ? item.answer : undefined}
                    message={
                      item.type === "match"
                        ? itemResponse.note ?? "All pairs are connected."
                        : itemResponse.correct
                          ? undefined
                          : item.type === "wordbank"
                            ? undefined
                            : itemResponse.note
                    }
                  />
                </div>
              ) : null}
            </article>
          );
        })}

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
        onBack={moveBack}
        backDisabled={currentIndex === 0}
      />
    </div>
  );
}
