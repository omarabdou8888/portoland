"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { markOnboarded } from "@/lib/onboarding";
import { Button } from "@/components/ui/Button";
import { Chip } from "@/components/ui/Chip";
import { ArrowRightIcon, RepeatIcon, SparklesIcon, VolumeIcon } from "@/components/ui/icons";
import styles from "./WelcomeScreen.module.css";

const HIGHLIGHTS = [
  {
    icon: <SparklesIcon size={19} />,
    title: "Start with real Portuguese",
    text: "High-frequency words and chunks, ordered for conversation — not textbook filler.",
  },
  {
    icon: <VolumeIcon size={19} />,
    title: "Listen from the first lesson",
    text: "Every word, example, and listening prompt comes with clear Brazilian Portuguese audio.",
  },
  {
    icon: <RepeatIcon size={19} />,
    title: "Build, recycle, remember",
    text: "Each lesson reuses what came before, so the language stays with you.",
  },
];

export function WelcomeScreen() {
  const router = useRouter();
  const [leaving, setLeaving] = useState<"guest" | "account" | null>(null);

  function continueAsGuest() {
    setLeaving("guest");
    markOnboarded("guest");
    router.push("/");
  }

  function chooseAccount() {
    setLeaving("account");
    markOnboarded("account");
    router.push("/signup");
  }

  return (
    <div className={styles.page}>
      <div className={styles.topbar}>
        <Image src="/logo.png" alt="Portoland bird logo" width={512} height={512} className={styles.miniLogo} priority />
        <span className={styles.wordmark}>portoland</span>
        <Chip tone="green" className={styles.betaChip}>
          A1 + A2 complete · 41 lessons
        </Chip>
      </div>

      <section className={styles.hero}>
        <div className={styles.copy}>
          <p className={styles.kicker}>Português brasileiro · A1 → B2</p>
          <h1 className={styles.title}>
            Oi! <span>Vamos</span> conversar?
          </h1>
          <p className={styles.lead}>
            A practical Brazilian Portuguese course built around one question:{" "}
            <strong>what do you actually need to say in a real conversation?</strong>
          </p>

          <div className={styles.actions}>
            <Button size="lg" onClick={continueAsGuest} disabled={leaving !== null}>
              {leaving === "guest" ? "Abrindo..." : "Continue as guest"}
              {leaving === "guest" ? null : <ArrowRightIcon size={20} />}
            </Button>
            <Button variant="secondary" size="lg" onClick={chooseAccount} disabled={leaving !== null}>
              {leaving === "account" ? "Abrindo..." : "Create an account"}
            </Button>
          </div>
          <p className={styles.note}>
            No sign-up needed to start. Accounts add cloud sync and spaced review when connected.
          </p>
        </div>

        <div className={styles.art} aria-hidden="true">
          <div className={styles.sun} />
          <div className={styles.blueArc} />
          <div className={styles.greenArc} />
          <div className={styles.stamp}>
            <span>OLÁ!</span>
            <small>Brasil</small>
          </div>
          <div className={styles.birdCard}>
            <Image src="/logo-large.png" alt="" width={1024} height={1024} className={styles.bird} priority />
          </div>
          <div className={styles.noteCard}>
            <span className={styles.noteLabel}>Lição 01</span>
            <strong>Oi! Prazer.</strong>
            <span className={styles.noteSub}>Greet · introduce · connect</span>
          </div>
          <div className={styles.routeLine} />
        </div>
      </section>

      <section className={styles.highlights} aria-label="How Portoland works">
        {HIGHLIGHTS.map((item) => (
          <article key={item.title} className={styles.highlight}>
            <span className={styles.highlightIcon}>{item.icon}</span>
            <h2>{item.title}</h2>
            <p>{item.text}</p>
          </article>
        ))}
      </section>

      <p className={styles.credit}>
        Made by Omar and special thanks to Yousef Minisy for his contributions to the website.
      </p>
    </div>
  );
}
