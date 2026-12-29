import type { ReactNode } from "react";
import { cx } from "@/lib/cx";
import styles from "./Chip.module.css";

interface ChipProps {
  children: ReactNode;
  tone?: "neutral" | "green" | "yellow" | "blue";
  className?: string;
}

export function Chip({ children, tone = "neutral", className }: ChipProps) {
  return <span className={cx(styles.chip, styles[tone], className)}>{children}</span>;
}
