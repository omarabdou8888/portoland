"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAuth } from "@/lib/auth";
import { cx } from "@/lib/cx";
import { UserIcon } from "@/components/ui/icons";
import styles from "./AccountMenu.module.css";

export function AccountMenu() {
  const pathname = usePathname();
  const { user, loading, configured } = useAuth();

  if (loading) {
    return <span className={styles.skeleton} aria-hidden="true" />;
  }

  if (user) {
    const initial = (user.email ?? "?").slice(0, 1).toUpperCase();
    return (
      <Link
        href="/account"
        className={cx(styles.account, pathname === "/account" && styles.active)}
        aria-label="Your account"
      >
        <span className={styles.avatar} aria-hidden="true">
          {initial}
        </span>
        <span className={styles.email}>{user.email}</span>
      </Link>
    );
  }

  return (
    <Link
      href="/login"
      className={cx(styles.signIn, pathname === "/login" && styles.active)}
      title={configured ? "Sign in to sync progress and unlock review" : "Preview accounts"}
    >
      <UserIcon size={17} />
      <span>Sign in</span>
    </Link>
  );
}
