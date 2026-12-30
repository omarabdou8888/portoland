import { registry } from "@/lib/lessons";
import { normalizeAnswer } from "@/lib/types";

export interface VocabCard {
  id: string;
  lessonId: string;
  pt: string;
  en: string;
  /** Optional: compact vocabulary cards may omit an example sentence. */
  example?: string;
  exampleEn?: string;
  partOfSpeech?: string[];
  gender?: "m" | "f" | "m/f";
}

export function vocabCardId(lessonId: string, pt: string, key?: string): string {
  return `${lessonId}:${key ?? normalizeAnswer(pt).replace(/\s+/g, "-")}`;
}

function buildVocab(): VocabCard[] {
  const seenPhrase = new Set<string>();
  const seenCardIds = new Set<string>();
  const cards: VocabCard[] = [];

  for (const entry of registry) {
    for (const lesson of entry.lessons) {
      for (const step of lesson.steps) {
        if (step.type === "vocab") {
          // Keep accents in the dedupe key so distinct words like "a" and "à" both get cards.
          const key = step.pt.trim().toLowerCase();
          if (!key || seenPhrase.has(key)) continue;
          seenPhrase.add(key);
          const id = vocabCardId(lesson.id, step.pt);
          if (seenCardIds.has(id)) continue;
          seenCardIds.add(id);
          cards.push({
            id,
            lessonId: lesson.id,
            pt: step.pt,
            en: step.en,
            example: step.example,
            exampleEn: step.exampleEn,
          });
        } else if (step.type === "vocabBatch" && !step.recycle) {
          for (const item of step.items) {
            const id = vocabCardId(lesson.id, item.pt, item.key);
            if (seenCardIds.has(id)) continue;
            seenCardIds.add(id);
            cards.push({
              id,
              lessonId: lesson.id,
              pt: item.pt,
              en: item.en,
              example: item.example,
              exampleEn: item.exampleEn,
              partOfSpeech: item.partOfSpeech,
              gender: item.gender,
            });
          }
        }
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
