import { getSupabaseClient } from "@/lib/supabase";

export interface Progress {
  completedLessonIds: string[];
  lastOpenedLessonId: string | null;
  updatedAt: string | null;
}

export const STORAGE_KEY = "portoland.progress.v1";
export const PROGRESS_EVENT = "portoland:progress";

export const EMPTY_PROGRESS: Progress = {
  completedLessonIds: [],
  lastOpenedLessonId: null,
  updatedAt: null,
};

function sanitize(raw: unknown): Progress {
  if (!raw || typeof raw !== "object") return { ...EMPTY_PROGRESS };
  const value = raw as Partial<Progress>;
  const ids = Array.isArray(value.completedLessonIds)
    ? value.completedLessonIds.filter((id): id is string => typeof id === "string")
    : [];
  return {
    completedLessonIds: Array.from(new Set(ids)),
    lastOpenedLessonId:
      typeof value.lastOpenedLessonId === "string" ? value.lastOpenedLessonId : null,
    updatedAt: typeof value.updatedAt === "string" ? value.updatedAt : null,
  };
}

export function readProgress(): Progress {
  if (typeof window === "undefined") return { ...EMPTY_PROGRESS };
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return raw ? sanitize(JSON.parse(raw)) : { ...EMPTY_PROGRESS };
  } catch {
    return { ...EMPTY_PROGRESS };
  }
}

function writeProgress(progress: Progress): Progress {
  if (typeof window !== "undefined") {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Ignore storage failures; React state still updates for this visit.
    }
    window.dispatchEvent(new CustomEvent(PROGRESS_EVENT, { detail: progress }));
  }
  return progress;
}

export function mergeProgress(a: Progress, b: Progress): Progress {
  const completed = Array.from(new Set([...a.completedLessonIds, ...b.completedLessonIds]));
  const aTime = a.updatedAt ? Date.parse(a.updatedAt) : 0;
  const bTime = b.updatedAt ? Date.parse(b.updatedAt) : 0;
  const newer = bTime >= aTime ? b : a;
  return {
    completedLessonIds: completed,
    lastOpenedLessonId: newer.lastOpenedLessonId ?? a.lastOpenedLessonId ?? b.lastOpenedLessonId,
    updatedAt: newer.updatedAt,
  };
}

export function markLessonCompleteLocal(lessonId: string): Progress {
  const current = readProgress();
  if (current.completedLessonIds.includes(lessonId) && current.lastOpenedLessonId === lessonId) {
    return current;
  }
  return writeProgress({
    completedLessonIds: Array.from(new Set([...current.completedLessonIds, lessonId])),
    lastOpenedLessonId: lessonId,
    updatedAt: new Date().toISOString(),
  });
}

export function setLastOpenedLessonLocal(lessonId: string): Progress {
  const current = readProgress();
  if (current.lastOpenedLessonId === lessonId) return current;
  return writeProgress({
    ...current,
    lastOpenedLessonId: lessonId,
    updatedAt: new Date().toISOString(),
  });
}

interface ProgressRow {
  completed_lesson_ids: string[] | null;
  last_opened_lesson_id: string | null;
  updated_at: string | null;
}

export async function syncProgressWithCloud(userId: string, local: Progress): Promise<Progress> {
  const client = getSupabaseClient();
  if (!client) return local;

  const { data, error } = await client
    .from("lesson_progress")
    .select("completed_lesson_ids, last_opened_lesson_id, updated_at")
    .eq("user_id", userId)
    .maybeSingle();

  if (error) {
    return local;
  }

  const cloudRow = data as ProgressRow | null;
  const cloud: Progress = cloudRow
    ? sanitize({
        completedLessonIds: cloudRow.completed_lesson_ids ?? [],
        lastOpenedLessonId: cloudRow.last_opened_lesson_id,
        updatedAt: cloudRow.updated_at,
      })
    : { ...EMPTY_PROGRESS };

  const merged = mergeProgress(local, cloud);
  const result = writeProgress(merged);

  if (merged.updatedAt && merged.updatedAt !== cloud.updatedAt) {
    await pushProgressToCloud(userId, merged);
  }
  return result;
}

export async function pushProgressToCloud(userId: string, progress: Progress): Promise<void> {
  const client = getSupabaseClient();
  if (!client) return;
  await client.from("lesson_progress").upsert(
    {
      user_id: userId,
      completed_lesson_ids: progress.completedLessonIds,
      last_opened_lesson_id: progress.lastOpenedLessonId,
      updated_at: progress.updatedAt ?? new Date().toISOString(),
    },
    { onConflict: "user_id" },
  );
}
