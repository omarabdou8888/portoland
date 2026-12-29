import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import styles from "./Auth.module.css";

interface AuthCardProps {
  eyebrow: string;
  title: string;
  subtitle: string;
  children: ReactNode;
  footer?: ReactNode;
}

export function AuthCard({ eyebrow, title, subtitle, children, footer }: AuthCardProps) {
  return (
    <div className={styles.page}>
      <div className={styles.card}>
        <div className={styles.art} aria-hidden="true">
          <div className={styles.artSun} />
          <div className={styles.artArc} />
          <Link href="/" className={styles.artLogo}>
            <Image src="/logo-large.png" alt="" width={1024} height={1024} />
          </Link>
          <div className={styles.artStamp}>Olá!</div>
          <p className={styles.artQuote}>
            “A gente aprende <strong>conversando</strong>.”
          </p>
        </div>

        <div className={styles.content}>
          <Link href="/" className={styles.miniBrand}>
            <Image src="/logo.png" alt="" width={512} height={512} />
            <span>portoland</span>
          </Link>
          <p className={styles.eyebrow}>{eyebrow}</p>
          <h1 className={styles.title}>{title}</h1>
          <p className={styles.subtitle}>{subtitle}</p>
          {children}
          {footer ? <div className={styles.footer}>{footer}</div> : null}
        </div>
      </div>
    </div>
  );
}
