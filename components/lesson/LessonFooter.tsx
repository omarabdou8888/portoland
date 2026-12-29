import type { ReactNode } from "react";
import { Button } from "@/components/ui/Button";
import { ArrowLeftIcon, ArrowRightIcon } from "@/components/ui/icons";
import styles from "./LessonChrome.module.css";

interface LessonFooterProps {
  hint: string;
  actionLabel: string;
  actionDisabled?: boolean;
  onAction: () => void;
  icon?: ReactNode;
  onBack: () => void;
  backDisabled?: boolean;
}

export function LessonFooter({
  hint,
  actionLabel,
  actionDisabled = false,
  onAction,
  icon,
  onBack,
  backDisabled = false,
}: LessonFooterProps) {
  return (
    <footer className={styles.footer}>
      <div className={styles.footerInner}>
        <p className={styles.footerHint}>{hint}</p>
        <div className={styles.footerActions}>
          <Button
            variant="secondary"
            size="lg"
            onClick={(event) => {
              // Moving focus off Back lets the next Enter trigger the primary action.
              event.currentTarget.blur();
              onBack();
            }}
            disabled={backDisabled}
            className={styles.footerBack}
          >
            <ArrowLeftIcon size={18} />
            Back
          </Button>
          <Button
            size="lg"
            onClick={onAction}
            disabled={actionDisabled}
            className={styles.footerButton}
          >
            {actionLabel}
            {icon ?? <ArrowRightIcon size={20} />}
          </Button>
        </div>
      </div>
    </footer>
  );
}
