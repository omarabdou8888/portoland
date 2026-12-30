import type { VocabBatchStep } from "@/lib/types";
import { Chip } from "@/components/ui/Chip";
import { SpeakerButton } from "@/components/ui/SpeakerButton";
import type { StepViewProps } from "./types";
import styles from "./Steps.module.css";

const POS_LABELS: Record<string, string> = {
  noun: "noun",
  verb: "verb",
  adjective: "adj.",
  adverb: "adv.",
  pronoun: "pron.",
  preposition: "prep.",
  conjunction: "conj.",
  numeral: "num.",
  article: "article",
  interjection: "interj.",
};

function posLabel(parts?: string[]): string {
  if (!parts || parts.length === 0) return "";
  return parts.map((part) => POS_LABELS[part] ?? part).join(" · ");
}

export function VocabBatchView({ step }: StepViewProps<VocabBatchStep>) {
  return (
    <div className={styles.vocabBatch}>
      <Chip tone={step.recycle ? "blue" : "green"}>{step.recycle ? "Quick review" : "New words"}</Chip>

      {step.title ? (
        <h2 className={styles.vocabBatchTitle} lang="pt-BR">
          {step.title}
        </h2>
      ) : null}
      {step.hint ? <p className={styles.stepHint}>{step.hint}</p> : null}

      <ul className={styles.vocabBatchList}>
        {step.items.map((item, index) => {
          const pos = posLabel(item.partOfSpeech);
          return (
            <li key={`${item.pt}-${index}`} className={styles.vocabBatchItem}>
              <div className={styles.vocabBatchCopy}>
                <div className={styles.vocabBatchWordRow}>
                  <span className={styles.vocabBatchWord} lang="pt-BR">
                    {item.pt}
                  </span>
                  {pos ? <span className={styles.vocabBatchPos}>{pos}</span> : null}
                </div>
                <span className={styles.vocabBatchMeaning}>{item.en}</span>
                {item.example ? (
                  <span className={styles.vocabBatchExample} lang="pt-BR">
                    {item.example}
                    {item.exampleEn ? <span className={styles.vocabBatchExampleEn}> — {item.exampleEn}</span> : null}
                  </span>
                ) : null}
              </div>
              <SpeakerButton text={item.pt} size="sm" tone="soft" />
            </li>
          );
        })}
      </ul>

      <p className={styles.vocabTip}>
        <span aria-hidden="true">💡</span>{" "}
        {step.recycle
          ? "Say each word aloud before moving on — these are coming back later."
          : "Listen once, repeat each word aloud, then continue."}
      </p>
    </div>
  );
}
