"use client";

import { useCallback, useEffect, useState } from "react";
import { useAuth } from "@/lib/auth";
import {
  EMPTY_PROGRESS,
  PROGRESS_EVENT,
  markLessonCompleteLocal,
  pushProgressToCloud,
  readProgress,
  setLastOpenedLessonLocal,
  syncProgressWithCloud,
  type Progress,
} from "@/lib/progress";

export function useProgress() {
  const { user } = useAuth();
  const [progress, setProgress] = useState<Progress>(EMPTY_PROGRESS);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const refresh = () => setProgress(readProgress());
    refresh();
    setHydrated(true);
    window.addEventListener(PROGRESS_EVENT, refresh);
    window.addEventListener("storage", refresh);
    return () => {
      window.removeEventListener(PROGRESS_EVENT, refresh);
      window.removeEventListener("storage", refresh);
    };
  }, []);

  useEffect(() => {
    if (!hydrated || !user) return;
    let cancelled = false;
    void syncProgressWithCloud(user.id, readProgress()).then((merged) => {
      if (!cancelled) setProgress(merged);
    });
    return () => {
      cancelled = true;
    };
  }, [hydrated, user]);

  const markComplete = useCallback(
    (lessonId: string) => {
      const next = markLessonCompleteLocal(lessonId);
      setProgress(next);
      if (user) void pushProgressToCloud(user.id, next);
    },
    [user],
  );

  const setLastOpened = useCallback(
    (lessonId: string) => {
      const next = setLastOpenedLessonLocal(lessonId);
      setProgress(next);
      if (user) void pushProgressToCloud(user.id, next);
    },
    [user],
  );

  const completed = new Set(progress.completedLessonIds);

  return {
    progress,
    hydrated,
    completed,
    isCompleted: (lessonId: string) => completed.has(lessonId),
    markComplete,
    setLastOpened,
  };
}
