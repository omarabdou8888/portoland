import type { GrammarStep } from "@/lib/types";
import { Chip } from "@/components/ui/Chip";
import { InfoIcon } from "@/components/ui/icons";
import { SpeakerButton } from "@/components/ui/SpeakerButton";
import type { StepViewProps } from "./types";
import styles from "./Steps.module.css";

export function GrammarStepView({ step }: StepViewProps<GrammarStep>) {
  return (
    <div className={styles.grammar}>
      <Chip tone="yellow">Grammar spotlight</Chip>
      <h2 className={styles.stepTitle}>{step.title}</h2>

      <div className={styles.grammarBlocks}>
        {step.blocks.map((block, index) => {
          if (block.kind === "paragraph") {
            return (
              <p key={index} className={styles.grammarParagraph}>
                {block.text}
              </p>
            );
          }

          if (block.kind === "ruleBox") {
            return (
              <div key={index} className={styles.ruleBox}>
                <span className={styles.ruleBoxLabel}>The set</span>
                <ul>
                  {block.items.map((item, itemIndex) => (
                    <li key={itemIndex} lang="pt-BR">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            );
          }

          if (block.kind === "note") {
            return (
              <div key={index} className={styles.grammarNote}>
                <span className={styles.noteIcon} aria-hidden="true">
                  <InfoIcon size={18} />
                </span>
                <p lang="pt-BR">{block.text}</p>
              </div>
            );
          }

          return (
            <div key={index} className={styles.examplesBlock}>
              <p className={styles.examplesLabel}>Hear it in action</p>
              <ul className={styles.examplesList}>
                {block.items.map((example, exampleIndex) => (
                  <li key={exampleIndex} className={styles.exampleRow}>
                    <div className={styles.exampleCopy}>
                      <p className={styles.examplePt} lang="pt-BR">
                        {example.pt}
                      </p>
                      <p className={styles.exampleEn}>{example.en}</p>
                    </div>
                    <SpeakerButton text={example.speak} size="md" tone="soft" />
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </div>
  );
}
