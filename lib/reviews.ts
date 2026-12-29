import type { ReviewState } from "@/lib/srs";
import { getSupabaseClient } from "@/lib/supabase";

export interface ReviewRow extends ReviewState {
  cardId: string;
  lessonId: string;
  pt: string;
  updatedAt: string;
}

interface ReviewStore {
  cards: Record<string, ReviewRow>;
  pending: ReviewRow[];
}

const KEY = "portoland.reviews.v1";

function storageKey(userId: string): string {
  return `${KEY}:${userId}`;
}

function emptyStore(): ReviewStore {
  return { cards: {}, pending: [] };
}

function readStore(userId: string): ReviewStore {
  if (typeof window === "undefined") return emptyStore();
  try {
    const raw = window.localStorage.getItem(storageKey(userId));
    if (!raw) return emptyStore();
    const parsed = JSON.parse(raw) as Partial<ReviewStore>;
    return {
      cards: parsed.cards && typeof parsed.cards === "object" ? parsed.cards : {},
      pending: Array.isArray(parsed.pending) ? parsed.pending : [],
    };
  } catch {
    return emptyStore();
  }
}

function writeStore(userId: string, store: ReviewStore): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(storageKey(userId), JSON.stringify(store));
  } catch {
    // Local cache is best-effort.
  }
}

function toDbRow(userId: string, row: ReviewRow) {
  return {
    user_id: userId,
    card_id: row.cardId,
    lesson_id: row.lessonId,
    pt: row.pt,
    ease: row.ease,
    interval_days: row.intervalDays,
    repetitions: row.repetitions,
    lapses: row.lapses,
    due_at: row.dueAt,
    reviewed_at: row.reviewedAt,
    updated_at: row.updatedAt,
    suspended: row.suspended,
  };
}

interface DbReviewRow {
  card_id: string;
  lesson_id: string;
  pt: string;
  ease: number;
  interval_days: number;
  repetitions: number;
  lapses: number;
  due_at: string;
  reviewed_at: string | null;
  updated_at: string;
  suspended: boolean;
}

function fromDbRow(row: DbReviewRow): ReviewRow {
  return {
    cardId: row.card_id,
    lessonId: row.lesson_id,
    pt: row.pt,
    ease: row.ease,
    intervalDays: row.interval_days,
    repetitions: row.repetitions,
    lapses: row.lapses,
    dueAt: row.due_at,
    reviewedAt: row.reviewed_at,
    updatedAt: row.updated_at,
    suspended: row.suspended,
  };
}

async function flushPending(userId: string, store: ReviewStore): Promise<ReviewStore> {
  const client = getSupabaseClient();
  if (!client || store.pending.length === 0) return store;

  const remaining: ReviewRow[] = [];
  for (const row of store.pending) {
    const { error } = await client.from("vocab_reviews").upsert(toDbRow(userId, row), {
      onConflict: "user_id,card_id",
    });
    if (error) remaining.push(row);
  }
  const next = { ...store, pending: remaining };
  writeStore(userId, next);
  return next;
}

export async function loadReviewRows(userId: string): Promise<Record<string, ReviewRow>> {
  let store = readStore(userId);
  store = await flushPending(userId, store);

  const client = getSupabaseClient();
  if (!client) return store.cards;

  const { data, error } = await client
    .from("vocab_reviews")
    .select(
      "card_id, lesson_id, pt, ease, interval_days, repetitions, lapses, due_at, reviewed_at, updated_at, suspended",
    )
    .eq("user_id", userId);

  if (!error && Array.isArray(data)) {
    const merged: Record<string, ReviewRow> = { ...store.cards };
    for (const dbRow of data as DbReviewRow[]) {
      const cloud = fromDbRow(dbRow);
      const local = merged[cloud.cardId];
      if (!local || Date.parse(cloud.updatedAt) >= Date.parse(local.updatedAt)) {
        merged[cloud.cardId] = cloud;
      }
    }
    store = { ...store, cards: merged };
    writeStore(userId, store);
  }

  return store.cards;
}

export async function saveReviewRow(userId: string, row: ReviewRow): Promise<void> {
  const store = readStore(userId);
  const cards = { ...store.cards, [row.cardId]: row };
  let pending = [...store.pending.filter((item) => item.cardId !== row.cardId), row];
  let next: ReviewStore = { cards, pending };
  writeStore(userId, next);
  next = await flushPending(userId, next);
  writeStore(userId, next);
}
