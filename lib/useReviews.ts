"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { useAuth } from "@/lib/auth";
import { loadReviewRows, saveReviewRow, type ReviewRow } from "@/lib/reviews";
import { gradeReview, initialReviewState, isDue, type ReviewGrade, type ReviewState } from "@/lib/srs";
import { useProgress } from "@/lib/useProgress";
import { cardsForLessons, type VocabCard } from "@/lib/vocab";

export interface ReviewItem {
  card: VocabCard;
  state: ReviewState;
  isNew: boolean;
}

export function useReviews() {
  const { user, configured } = useAuth();
  const { progress, hydrated } = useProgress();
  const [rows, setRows] = useState<Record<string, ReviewRow>>({});
  const [loading, setLoading] = useState(false);
  const completedKey = progress.completedLessonIds.join("|");

  const cards = useMemo(
    () => cardsForLessons(progress.completedLessonIds),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [completedKey],
  );

  useEffect(() => {
    if (!user) {
      setRows({});
      setLoading(false);
      return;
    }
    let active = true;
    setLoading(true);
    void loadReviewRows(user.id)
      .then((loaded) => {
        if (active) setRows(loaded);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [user, completedKey]);

  const items: ReviewItem[] = useMemo(
    () =>
      cards.map((card) => ({
        card,
        state: rows[card.id] ?? initialReviewState(),
        isNew: !rows[card.id],
      })),
    [cards, rows],
  );

  const dueItems = useMemo(() => items.filter((item) => isDue(item.state)), [items]);

  const grade = useCallback(
    async (item: ReviewItem, value: ReviewGrade): Promise<void> => {
      if (!user) return;
      const now = new Date();
      const next = gradeReview(item.state, value, now);
      const row: ReviewRow = {
        ...next,
        cardId: item.card.id,
        lessonId: item.card.lessonId,
        pt: item.card.pt,
        updatedAt: now.toISOString(),
      };
      setRows((previous) => ({ ...previous, [row.cardId]: row }));
      await saveReviewRow(user.id, row);
    },
    [user],
  );

  return {
    user,
    configured,
    loading: loading || !hydrated,
    items,
    dueItems,
    dueCount: dueItems.length,
    totalCards: cards.length,
    grade,
  };
}
