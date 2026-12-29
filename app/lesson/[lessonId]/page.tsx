import type { Metadata } from "next";
import { LessonPlayer } from "@/components/lesson/LessonPlayer";
import { findLessonMeta } from "@/lib/levels";

export function generateMetadata({ params }: { params: { lessonId: string } }): Metadata {
  const found = findLessonMeta(params.lessonId);
  return { title: found ? found.lesson.title : "Lesson" };
}

export default function LessonPage({ params }: { params: { lessonId: string } }) {
  return <LessonPlayer lessonId={params.lessonId} />;
}
