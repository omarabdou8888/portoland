import type { ContextStep } from "@/lib/types";
import { Chip } from "@/components/ui/Chip";
import type { StepViewProps } from "./types";
import styles from "./Steps.module.css";

export function ContextView({ step }: StepViewProps<ContextStep>) {
  return (
    <div className={styles.context}>
      <Chip tone="yellow">{step.eyebrow ?? "Contexto"}</Chip>
      <h2 className={styles.stepTitle}>{step.title}</h2>
      {step.intro ? <p className={styles.stepHint}>{step.intro}</p> : null}

      {step.paragraph ? (
        <div className={styles.contextParagraph}>
          <p lang="pt-BR">{step.paragraph}</p>
          {step.paragraphEn ? <span>{step.paragraphEn}</span> : null}
        </div>
      ) : null}

      {step.lines && step.lines.length > 0 ? (
        <ul className={styles.contextLines}>
          {step.lines.map((line, index) => (
            <li key={`${line.speaker}-${index}`} className={styles.contextLine}>
              <span className={styles.contextSpeaker}>{line.speaker}</span>
              <div className={styles.contextCopy}>
                <p lang="pt-BR">{line.pt}</p>
                <span>{line.en}</span>
              </div>
            </li>
          ))}
        </ul>
      ) : null}

      {step.note ? (
        <p className={styles.contextNote}>
          <span aria-hidden="true">👀</span> {step.note}
        </p>
      ) : null}
    </div>
  );
}
