import { registry } from "@/lib/lessons";
import { normalizeAnswer } from "@/lib/types";

export interface VocabCard {
  id: string;
  lessonId: string;
  pt: string;
  en: string;
  example: string;
  exampleEn: string;
}

function buildVocab(): VocabCard[] {
  const seen = new Set<string>();
  const cards: VocabCard[] = [];

  for (const entry of registry) {
    for (const lesson of entry.lessons) {
      for (const step of lesson.steps) {
        if (step.type !== "vocab") continue;
        // Keep accents in the dedupe key so distinct words like "a" and "à" both get cards.
        const key = step.pt.trim().toLowerCase();
        if (!key || seen.has(key)) continue;
        seen.add(key);
        cards.push({
          id: `${lesson.id}:${normalizeAnswer(step.pt).replace(/\s+/g, "-")}`,
          lessonId: lesson.id,
          pt: step.pt,
          en: step.en,
          example: step.example,
          exampleEn: step.exampleEn,
        });
      }
    }
  }

  return cards;
}

export const vocabCards: VocabCard[] = buildVocab();

export function cardsForLessons(lessonIds: string[]): VocabCard[] {
  const set = new Set(lessonIds);
  return vocabCards.filter((card) => set.has(card.lessonId));
}

export function cardById(id: string): VocabCard | undefined {
  return vocabCards.find((card) => card.id === id);
}
