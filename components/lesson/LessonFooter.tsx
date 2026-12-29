import type { ReactNode } from "react";
import { Button } from "@/components/ui/Button";
import { ArrowRightIcon, CheckIcon } from "@/components/ui/icons";
import styles from "./LessonChrome.module.css";

interface LessonFooterProps {
  hint: string;
  actionLabel: string;
  actionDisabled?: boolean;
  onAction: () => void;
  icon?: ReactNode;
  tone?: "primary" | "blue";
}

export function LessonFooter({
  hint,
  actionLabel,
  actionDisabled = false,
  onAction,
  icon,
  tone = "primary",
}: LessonFooterProps) {
  return (
    <footer className={styles.footer}>
      <div className={styles.footerInner}>
        <p className={styles.footerHint}>{hint}</p>
        <Button
          size="lg"
          variant={tone === "blue" ? "blue" : "primary"}
          onClick={onAction}
          disabled={actionDisabled}
          className={styles.footerButton}
        >
          {actionLabel}
          {icon ?? <ArrowRightIcon size={20} />}
        </Button>
      </div>
    </footer>
  );
}

export function FeedbackBannerSlot({ children }: { children?: ReactNode }) {
  if (!children) return null;
  return (
    <div className={styles.feedbackSlot} aria-live="polite">
      {children}
    </div>
  );
}

export function LessonCheckIcon() {
  return <CheckIcon size={20} />;
}
