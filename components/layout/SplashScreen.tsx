import Image from "next/image";
import styles from "./SplashScreen.module.css";

export function SplashScreen() {
  return (
    <div className={styles.splash} role="status" aria-live="polite">
      <div className={styles.card}>
        <Image src="/logo-large.png" alt="" width={1024} height={1024} className={styles.logo} priority />
        <p className={styles.wordmark}>portoland</p>
        <p className={styles.tagline}>Português para conversar.</p>
        <span className={styles.loader} aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
      </div>
      <span className="srOnly">Loading Portoland</span>
    </div>
  );
}
