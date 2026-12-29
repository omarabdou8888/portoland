import Image from "next/image";
import { cx } from "@/lib/cx";
import styles from "./Logo.module.css";

interface LogoProps {
  compact?: boolean;
  className?: string;
}

export function Logo({ compact = false, className }: LogoProps) {
  return (
    <span className={cx(styles.logo, compact && styles.compact, className)}>
      <Image
        src="/logo.png"
        alt=""
        width={512}
        height={512}
        className={styles.mark}
        priority
      />
      <span className={styles.wordmark}>
        porto<span className={styles.accent}>land</span>
      </span>
    </span>
  );
}
