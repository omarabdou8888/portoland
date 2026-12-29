"use client";

import Link from "next/link";
import { useAuth } from "@/lib/auth";
import { useProgress } from "@/lib/useProgress";
import { useReviews } from "@/lib/useReviews";
import { playableLessons } from "@/lib/levels";
import { Button } from "@/components/ui/Button";
import { Chip } from "@/components/ui/Chip";
import { ArrowRightIcon, InfoIcon } from "@/components/ui/icons";
import styles from "./Auth.module.css";

export function AccountScreen() {
  const { user, loading, configured, signOut } = useAuth();
  const { completed, hydrated } = useProgress();
  const { dueCount, totalCards } = useReviews();
  const live = playableLessons();
  const done = hydrated ? live.filter((lesson) => completed.has(lesson.id)).length : 0;

  if (loading) {
    return (
      <div className={styles.accountPage}>
        <div className="container">
          <div className={styles.accountHero}>
            <p className={styles.accountEmail}>Checking your session...</p>
          </div>
        </div>
      </div>
    );
  }

  if (!configured) {
    return (
      <div className={styles.accountPage}>
        <div className="container">
          <div className={styles.accountHero}>
            <Chip tone="yellow">Preview mode</Chip>
            <div className={styles.accountTop} style={{ marginTop: "1rem" }}>
              <span className={styles.accountAvatar} aria-hidden="true">
                <InfoIcon size={26} />
              </span>
              <div className={styles.accountCopy}>
                <h1>Accounts are optional</h1>
                <p className={styles.accountEmail}>
                  You are learning as a guest. Add Supabase keys to enable sign-in, progress sync, and spaced
                  review.
                </p>
              </div>
            </div>
            <div className={styles.accountActions}>
              <Button href="/lesson/primeiro-contato-1-1" size="lg">
                Open Lesson 1 <ArrowRightIcon size={19} />
              </Button>
              <Button href="/" variant="secondary" size="lg">
                Back home
              </Button>
            </div>
          </div>

          <div className={styles.accountGrid}>
            <div className={styles.accountCard}>
              <h2>Working right now</h2>
              <p>Lessons, audio, exercises, local progress, and the full A1–B2 roadmap work without an account.</p>
            </div>
            <div className={styles.accountCard}>
              <h2>To turn on accounts</h2>
              <p>
                Create a Supabase project, run <code>supabase/schema.sql</code>, and copy the URL and anon key
                into <code>.env.local</code>.
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className={styles.accountPage}>
        <div className="container">
          <div className={styles.accountHero}>
            <Chip tone="green">Guest</Chip>
            <div className={styles.accountCopy} style={{ marginTop: "0.8rem" }}>
              <h1>You&apos;re browsing as a guest</h1>
              <p className={styles.accountEmail}>
                Your progress is saved on this device. Sign in to sync it and unlock spaced review.
              </p>
            </div>
            <div className={styles.accountActions}>
              <Button href="/login" size="lg">
                Sign in <ArrowRightIcon size={19} />
              </Button>
              <Button href="/signup" variant="secondary" size="lg">
                Create an account
              </Button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const initial = (user.email ?? "?").slice(0, 1).toUpperCase();

  return (
    <div className={styles.accountPage}>
      <div className="container">
        <div className={styles.accountHero}>
          <Chip tone="green">Sua conta</Chip>
          <div className={styles.accountTop} style={{ marginTop: "1rem" }}>
            <span className={styles.accountAvatar} aria-hidden="true">
              {initial}
            </span>
            <div className={styles.accountCopy}>
              <h1>Oi! You&apos;re signed in.</h1>
              <p className={styles.accountEmail}>{user.email}</p>
            </div>
          </div>
          <div className={styles.accountActions}>
            <Button href="/review" size="lg">
              Open review <ArrowRightIcon size={19} />
            </Button>
            <Button href="/" variant="secondary" size="lg">
              Back home
            </Button>
            <Button variant="ghost" size="lg" onClick={() => void signOut()}>
              Sign out
            </Button>
          </div>
        </div>

        <div className={styles.accountGrid}>
          <div className={styles.accountCard}>
            <h2>Progress sync</h2>
            <p>
              {done} of {live.length} live lessons complete. Completed lessons and your last opened lesson sync
              to your account.
            </p>
          </div>
          <div className={styles.accountCard}>
            <h2>Spaced review</h2>
            <p>
              {totalCards} vocabulary cards from completed lessons · {dueCount} due now.
            </p>
            <p>
              <Link href="/review" style={{ color: "var(--green-deep)", fontWeight: 900, textDecoration: "underline" }}>
                Go to review
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
