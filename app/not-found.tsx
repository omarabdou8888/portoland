import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { ArrowRightIcon } from "@/components/ui/icons";
import styles from "./not-found.module.css";

export default function NotFound() {
  return (
    <div className={`container ${styles.wrap}`}>
      <div className={styles.card}>
        <div className={styles.bird} aria-hidden="true">
          <Image src="/logo-large.png" alt="" width={1024} height={1024} priority />
        </div>
        <p className={styles.kicker}>Ops! Caminho errado.</p>
        <h1 className={styles.title}>This page took a different route.</h1>
        <p className={styles.copy}>
          We could not find that page. Head back to the course map or jump straight into the live A1 lesson.
        </p>
        <div className={styles.actions}>
          <Button href="/" size="lg">
            Back home <ArrowRightIcon size={19} />
          </Button>
          <Button href="/a1" variant="secondary" size="lg">
            Open A1
          </Button>
        </div>
        <Link href="/welcome" className={styles.textLink}>
          See the welcome page again
        </Link>
      </div>
    </div>
  );
}
