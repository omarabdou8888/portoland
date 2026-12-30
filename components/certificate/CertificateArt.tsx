import type { CSSProperties } from "react";
import type { Level } from "@/lib/types";
import {
  certificateLessons,
  formatCertificateDate,
  getCertificateTheme,
  parseIsoDate,
} from "@/lib/certificates";
import { cx } from "@/lib/cx";
import styles from "./CertificateArt.module.css";

interface CertificateArtProps {
  level: Level;
  name: string;
  issuedOn: string;
  placeholderName?: string;
}

export function CertificateArt({ level, name, issuedOn, placeholderName = "Your Name" }: CertificateArtProps) {
  const theme = getCertificateTheme(level.id);
  const lessons = certificateLessons(level).length;
  const date = parseIsoDate(issuedOn) ?? new Date();
  const issuedLabel = formatCertificateDate(date);
  const displayName = name.trim() || placeholderName;
  const hasName = Boolean(name.trim());
  const outcome = `Demonstrated ability to ${level.outcome.charAt(0).toLowerCase()}${level.outcome.slice(1)}`;

  const style = {
    "--cert-primary": theme.primary,
    "--cert-accent": theme.accent,
    "--cert-soft": theme.soft,
  } as CSSProperties;

  return (
    <div
      className={styles.frame}
      style={style}
      role="img"
      aria-label={`Preview of the Portoland ${level.code} Certificate of Completion for ${displayName}, issued ${issuedLabel}.`}
    >
      <div className={styles.sheet}>
        <span className={styles.washTop} aria-hidden="true" />
        <span className={styles.ringTop} aria-hidden="true" />
        <span className={styles.washBottom} aria-hidden="true" />
        <span className={styles.ringBottom} aria-hidden="true" />
        <span className={styles.keyline} aria-hidden="true" />

        <div className={styles.content}>
          <header className={styles.header}>
            <div className={styles.brand}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/logo.png" alt="" className={styles.logo} />
              <div>
                <p className={styles.wordmark}>Portoland</p>
                <p className={styles.tagline}>Brazilian Portuguese for real conversations</p>
              </div>
            </div>
            <span className={styles.badge}>Level {level.code}</span>
          </header>

          <div className={styles.body}>
            <p className={styles.eyebrow}>Portoland · Certificado de conclusão</p>
            <p className={styles.title}>Certificate of Completion</p>

            <div className={styles.rule} aria-hidden="true">
              <span />
              <i />
              <span />
            </div>

            <p className={styles.certifies}>This certifies that</p>
            <p className={cx(styles.name, !hasName && styles.namePlaceholder)}>{displayName}</p>
            <span className={styles.nameRule} aria-hidden="true" />
            <p className={styles.completed}>
              has successfully completed the <strong>{level.code}</strong> level
            </p>
            <p className={styles.level}>
              {level.code} · {level.title}
            </p>
            <p className={styles.outcome}>{outcome}</p>

            <ul className={styles.stats}>
              <li className={styles.stat}>
                <span className={styles.statValue}>{level.units.length}</span>
                <span className={styles.statLabel}>Units</span>
              </li>
              <li className={styles.stat}>
                <span className={styles.statValue}>{lessons}</span>
                <span className={styles.statLabel}>Lessons</span>
              </li>
              <li className={styles.stat}>
                <span className={styles.statValue}>100%</span>
                <span className={styles.statLabel}>Completed</span>
              </li>
            </ul>
          </div>

          <footer className={styles.footer}>
            <div className={styles.signDate}>
              <div className={styles.sign}>
                <span className={styles.signature}>Portoland</span>
                <span className={styles.signLabel}>Portoland Learning</span>
              </div>
              <div className={styles.date}>
                <span className={styles.dateLabel}>Issued</span>
                <span className={styles.dateValue}>{issuedLabel}</span>
              </div>
            </div>

            <div className={styles.seal} aria-hidden="true">
              <span className={styles.sealDot} />
              <span className={styles.sealCode}>{level.code}</span>
              <span className={styles.sealLabel}>Concluído</span>
            </div>
          </footer>
        </div>
      </div>
    </div>
  );
}
