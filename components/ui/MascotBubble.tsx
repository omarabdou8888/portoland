import Image from "next/image";
import type { ReactNode } from "react";
import { cx } from "@/lib/cx";
import styles from "./MascotBubble.module.css";

interface MascotBubbleProps {
  children: ReactNode;
  className?: string;
  tone?: "paper" | "green" | "blue" | "yellow";
  compact?: boolean;
}

export function MascotBubble({ children, className, tone = "paper", compact = false }: MascotBubbleProps) {
  return (
    <div className={cx(styles.wrap, compact && styles.compact, className)}>
      <span className={styles.avatar} aria-hidden="true">
        <Image src="/mascot/guide.png" alt="" width={compact ? 46 : 64} height={compact ? 46 : 64} />
      </span>
      <div className={cx(styles.bubble, styles[tone])}>{children}</div>
    </div>
  );
}
