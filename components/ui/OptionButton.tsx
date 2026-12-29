import type { ReactNode } from "react";
import { cx } from "@/lib/cx";
import { CheckIcon, CloseIcon } from "./icons";
import styles from "./OptionButton.module.css";

export type OptionState = "idle" | "correct" | "wrong" | "muted";

interface OptionButtonProps {
  children: ReactNode;
  index?: number;
  selected?: boolean;
  state?: OptionState;
  disabled?: boolean;
  onClick?: () => void;
  className?: string;
}

export function OptionButton({
  children,
  index,
  selected = false,
  state = "idle",
  disabled = false,
  onClick,
  className,
}: OptionButtonProps) {
  return (
    <button
      type="button"
      className={cx(styles.option, selected && styles.selected, className)}
      data-state={state}
      disabled={disabled}
      onClick={(event) => {
        // Selecting an option hands focus back to the page so the next Enter
        // triggers the lesson's primary action (Check / Continue).
        event.currentTarget.blur();
        onClick?.();
      }}
      aria-pressed={selected}
    >
      <span className={styles.badge} aria-hidden="true">
        {state === "correct" ? (
          <CheckIcon size={17} />
        ) : state === "wrong" ? (
          <CloseIcon size={16} />
        ) : typeof index === "number" ? (
          String.fromCharCode(65 + index)
        ) : (
          "•"
        )}
      </span>
      <span className={styles.label}>{children}</span>
    </button>
  );
}
