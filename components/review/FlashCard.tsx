"use client";

import type { VocabCard } from "@/lib/vocab";
import { Button } from "@/components/ui/Button";
import { Chip } from "@/components/ui/Chip";
import { SpeakerButton } from "@/components/ui/SpeakerButton";
import styles from "./Review.module.css";

interface FlashCardProps {
  card: VocabCard;
  revealed: boolean;
  onReveal: () => void;
}

export function FlashCard({ card, revealed, onReveal }: FlashCardProps) {
  return (
    <article className={styles.flashcard} aria-live="polite">
      <Chip tone="blue">Português</Chip>
      <div className={styles.flashFront}>
        <h2 lang="pt-BR">{card.pt}</h2>
        <SpeakerButton text={card.pt} size="lg" tone="soft" />
      </div>

      {revealed ? (
        <div className={styles.flashBack}>
          <p className={styles.flashMeaning}>{card.en}</p>
          {card.example ? (
            <div className={styles.flashExample}>
              <div className={styles.flashExampleHead}>
                <span>Example</span>
                <SpeakerButton text={card.example} size="sm" tone="bare" />
              </div>
              <p className={styles.flashExamplePt} lang="pt-BR">
                {card.example}
              </p>
              {card.exampleEn ? <p className={styles.flashExampleEn}>{card.exampleEn}</p> : null}
            </div>
          ) : null}
        </div>
      ) : (
        <div className={styles.flashReveal}>
          <p>Think of the meaning, then turn the card over.</p>
          <Button size="lg" onClick={onReveal}>
            Show answer
          </Button>
        </div>
      )}
    </article>
  );
}
