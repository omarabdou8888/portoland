import styles from "./AppFooter.module.css";

export function AppFooter() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <p className={styles.brandLine}>
          <strong>Portoland</strong> · Brazilian Portuguese for real conversations.
        </p>
        <p className={styles.credits}>
          Made by Omar and special thanks to Yousef Minisy for his contributions to the website.
        </p>
      </div>
    </footer>
  );
}
