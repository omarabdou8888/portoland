import type { VocabStep } from "@/lib/types";
import { Chip } from "@/components/ui/Chip";
import { SpeakerButton } from "@/components/ui/SpeakerButton";
import type { StepViewProps } from "./types";
import styles from "./Steps.module.css";

export function VocabStepView({ step }: StepViewProps<VocabStep>) {
  return (
    <div className={styles.vocab}>
      <Chip tone="green">New phrase</Chip>

      <div className={styles.vocabWordRow}>
        <h2 className={styles.vocabWord} lang="pt-BR">
          {step.pt}
        </h2>
        <SpeakerButton text={step.pt} size="lg" tone="soft" />
      </div>
      <p className={styles.vocabMeaning}>{step.en}</p>

      <div className={styles.vocabExample}>
        <div className={styles.vocabExampleHead}>
          <span className={styles.miniLabel}>Example</span>
          <SpeakerButton text={step.example} size="sm" tone="bare" />
        </div>
        <p className={styles.vocabExamplePt} lang="pt-BR">
          {step.example}
        </p>
        <p className={styles.vocabExampleEn}>{step.exampleEn}</p>
      </div>

      <p className={styles.vocabTip}>
        <span aria-hidden="true">💡</span> Listen once, then say it aloud before continuing.
      </p>
    </div>
  );
}
