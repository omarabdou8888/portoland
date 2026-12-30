"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cx } from "@/lib/cx";
import { RepeatIcon, CompassIcon } from "@/components/ui/icons";
import { AccountMenu } from "./AccountMenu";
import { Logo } from "./Logo";
import styles from "./AppHeader.module.css";

export function AppHeader() {
  const pathname = usePathname();
  const learningActive =
    pathname === "/" ||
    /^\/(a1|a2|b1|b2)(\/|$)/.test(pathname) ||
    pathname.startsWith("/certificate/") ||
    pathname.startsWith("/lesson/");
  const reviewActive = pathname.startsWith("/review");

  return (
    <header className={styles.header}>
      <div className={cx("container", styles.inner)}>
        <Link href="/" className={styles.brand} aria-label="Portoland home">
          <Logo />
        </Link>

        <nav className={styles.nav} aria-label="Main navigation">
          <Link
            href="/"
            className={cx(styles.navLink, learningActive && styles.navLinkActive)}
            aria-current={learningActive ? "page" : undefined}
          >
            <CompassIcon size={18} />
            <span>Learn</span>
          </Link>
          <Link
            href="/review"
            className={cx(styles.navLink, reviewActive && styles.navLinkActive)}
            aria-current={reviewActive ? "page" : undefined}
          >
            <RepeatIcon size={18} />
            <span>Review</span>
          </Link>
        </nav>

        <AccountMenu />
      </div>
    </header>
  );
}
