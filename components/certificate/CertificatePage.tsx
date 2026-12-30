"use client";

import Link from "next/link";
import { useEffect, useId, useMemo, useState } from "react";
import { useAuth } from "@/lib/auth";
import {
  CERTIFICATE_MAX_NAME_LENGTH,
  certificateLessons,
  isPdfSafeCertificateName,
  isValidCertificateName,
  isoDateToDisplay,
  localIsoDate,
  sanitizeCertificateName,
  suggestedCertificateName,
} from "@/lib/certificates";
import { getLevel } from "@/lib/levels";
import { cx } from "@/lib/cx";
import { useProgress } from "@/lib/useProgress";
import { Button } from "@/components/ui/Button";
import { Chip } from "@/components/ui/Chip";
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  AwardIcon,
  DownloadIcon,
  InfoIcon,
  LockIcon,
} from "@/components/ui/icons";
import { CertificateArt } from "./CertificateArt";
import styles from "./Certificate.module.css";

interface CertificatePageProps {
  levelId: string;
}

export function CertificatePage({ levelId }: CertificatePageProps) {
  const level = getLevel(levelId);
  const { user } = useAuth();
  const { completed, hydrated } = useProgress();
  const inputId = useId();
  const hintId = useId();

  const [name, setName] = useState("");
  const [downloading, setDownloading] = useState(false);
  const [downloadError, setDownloadError] = useState<string | null>(null);
  const [issuedOn] = useState(() => localIsoDate());

  useEffect(() => {
    const preferred = suggestedCertificateName(user?.email);
    if (!preferred) return;
    setName((current) => (current.trim() === "" ? preferred : current));
  }, [user?.email]);

  const liveLessons = useMemo(() => (level ? certificateLessons(level) : []), [level]);

  if (!level) {
    return (
      <div className={`container ${styles.missing}`}>
        <h1>Certificate not found</h1>
        <p>That level does not exist yet.</p>
        <Link href="/" className={styles.backLink}>
          <ArrowLeftIcon size={17} /> Back home
        </Link>
      </div>
    );
  }

  const done = hydrated ? liveLessons.filter((lesson) => completed.has(lesson.id)).length : 0;
  const liveCount = liveLessons.length;
  const remaining = Math.max(0, liveCount - done);
  const percent = liveCount > 0 ? Math.round((done / liveCount) * 100) : 0;
  const complete = hydrated && liveCount > 0 && done === liveCount;
  const nextLesson = liveLessons.find((lesson) => !completed.has(lesson.id));
  const cleanName = sanitizeCertificateName(name);
  const nameIsValid = isValidCertificateName(cleanName);
  const nameHasUnsupportedCharacters = cleanName.length > 0 && !isPdfSafeCertificateName(cleanName);
  const issuedLabel = isoDateToDisplay(issuedOn);

  async function handleDownload() {
    if (!nameIsValid || downloading) return;
    setDownloading(true);
    setDownloadError(null);

    try {
      const response = await fetch("/api/certificates", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ levelId: level!.id, name: cleanName, issuedOn }),
      });

      if (!response.ok) {
        const payload = (await response.json().catch(() => null)) as { error?: string } | null;
        throw new Error(payload?.error ?? "We could not create your PDF. Please try again.");
      }

      const blob = await response.blob();
      if (!blob.type.includes("application/pdf")) {
        throw new Error("The certificate download was not a PDF. Please try again.");
      }

      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `portoland-${level!.id}-certificate.pdf`;
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 1500);
    } catch (error) {
      setDownloadError(error instanceof Error ? error.message : "We could not create your PDF. Please try again.");
    } finally {
      setDownloading(false);
    }
  }

  return (
    <div className={styles.page}>
      <div className="container">
        <nav className={styles.breadcrumb} aria-label="Breadcrumb">
          <Link href="/">Learn</Link>
          <span aria-hidden="true">/</span>
          <Link href={`/${level.id}`}>{level.code}</Link>
          <span aria-hidden="true">/</span>
          <span>Certificate</span>
        </nav>

        <header className={styles.pageHead}>
          <div>
            <p className={styles.eyebrow}>
              {level.code} · {level.title}
            </p>
            <h1 className={styles.title}>
              {complete ? "Your certificate is ready" : `Your ${level.code} certificate`}
            </h1>
            <p className={styles.lead}>
              {complete
                ? `Parabéns! You finished all ${liveCount} lessons in ${level.code}. Put your name on your certificate and download it as a print-ready PDF.`
                : `Every level ends with a certificate. Finish all ${liveCount} lessons in ${level.code} to unlock yours and download it as a PDF.`}
            </p>
          </div>
          {hydrated ? (
            <Chip tone={complete ? "green" : "yellow"} className={styles.statusChip}>
              {complete ? (
                <>
                  <AwardIcon size={15} /> Level complete
                </>
              ) : (
                <>
                  <LockIcon size={14} /> {done}/{liveCount} lessons
                </>
              )}
            </Chip>
          ) : null}
        </header>

        {!hydrated ? (
          <section className={styles.checking} aria-live="polite">
            <span className={styles.spinnerDark} aria-hidden="true" />
            <div>
              <strong>Checking your progress...</strong>
              <p>We&apos;re seeing how close you are to your {level.code} certificate.</p>
            </div>
          </section>
        ) : complete ? (
          <>
            <section className={styles.builder} aria-label="Personalize your certificate">
              <div className={styles.fieldCol}>
                <label id={`${inputId}-label`} htmlFor={inputId} className={styles.fieldLabel}>
                  Name on certificate
                </label>
                <input
                  id={inputId}
                  className={styles.input}
                  value={name}
                  onChange={(event) => {
                    setName(event.target.value);
                    if (downloadError) setDownloadError(null);
                  }}
                  maxLength={CERTIFICATE_MAX_NAME_LENGTH}
                  placeholder="e.g. Maria Silva"
                  autoComplete="name"
                  spellCheck={false}
                  aria-describedby={hintId}
                  aria-invalid={cleanName.length > 0 && !nameIsValid}
                />
                <p id={hintId} className={cx(styles.fieldHint, name.length > 0 && !nameIsValid && styles.fieldHintError)}>
                  {nameHasUnsupportedCharacters
                    ? "Use Latin-script letters, accents, spaces, apostrophes, or hyphens."
                    : cleanName.length > 0 && !nameIsValid
                      ? "Enter at least 2 characters to print on your certificate."
                      : "Use your full name as you want it printed. Accents and hyphens are welcome."}
                </p>
              </div>

              <div className={styles.downloadCol}>
                <Button
                  type="button"
                  size="lg"
                  className={styles.downloadBtn}
                  onClick={() => void handleDownload()}
                  disabled={!nameIsValid || downloading}
                >
                  {downloading ? (
                    <span className={styles.spinnerLight} aria-hidden="true" />
                  ) : (
                    <DownloadIcon size={19} />
                  )}
                  {downloading ? "Preparing PDF..." : "Download PDF"}
                </Button>
                <p className={styles.downloadHint}>A4 landscape · print-ready PDF</p>
              </div>
            </section>

            {downloadError ? (
              <p role="alert" className={styles.error}>
                <InfoIcon size={17} /> {downloadError}
              </p>
            ) : null}
          </>
        ) : (
          <section className={styles.lockCard} aria-labelledby="unlock-title">
            <div className={styles.lockArt} aria-hidden="true">
              <AwardIcon size={42} />
              <span className={styles.lockBadge}>
                <LockIcon size={16} />
              </span>
            </div>
            <div className={styles.lockCopy}>
              <p className={styles.cardEyebrow}>Certificado de conclusão</p>
              <h2 id="unlock-title" className={styles.lockTitle}>
                Finish {level.code} to unlock your certificate
              </h2>
              <p className={styles.lockText}>
                You&apos;ve completed <strong>{done} of {liveCount}</strong> lessons in {level.code}. Finish the
                remaining {remaining} {remaining === 1 ? "lesson" : "lessons"} to add your name and download your
                PDF.
              </p>
              <div className={styles.progressRow}>
                <div
                  className={styles.progressBar}
                  role="progressbar"
                  aria-label={`${level.code} certificate progress`}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-valuenow={percent}
                >
                  <span style={{ width: `${percent}%` }} />
                </div>
                <span className={styles.progressPct}>{percent}%</span>
              </div>
              <div className={styles.lockActions}>
                {nextLesson ? (
                  <Button href={`/lesson/${nextLesson.id}`} size="lg">
                    Continue {level.code} <ArrowRightIcon size={19} />
                  </Button>
                ) : null}
                <Button href={`/${level.id}`} variant="secondary" size="lg">
                  Back to {level.code}
                </Button>
              </div>
            </div>
          </section>
        )}

        {hydrated ? (
          <section className={styles.previewSection} aria-labelledby="certificate-preview-title">
            <div className={styles.previewHead}>
              <div>
                <p className={styles.eyebrow}>Preview</p>
                <h2 id="certificate-preview-title" className={styles.previewTitle}>
                  {complete ? `Your ${level.code} certificate` : "A look at your certificate"}
                </h2>
              </div>
              <p className={styles.previewNote}>
                {complete
                  ? "This preview updates as you type and matches the PDF you download."
                  : "This is the design you'll download. Your name and PDF unlock when every lesson is complete."}
              </p>
            </div>

            <div className={styles.previewViewport}>
              <CertificateArt level={level} name={complete ? cleanName : ""} issuedOn={issuedOn} />
            </div>
          </section>
        ) : null}

        <div className={styles.pageFoot}>
          <Link href={`/${level.id}`} className={styles.backLink}>
            <ArrowLeftIcon size={17} /> Back to {level.code}
          </Link>
          {complete ? <span className={styles.issueNote}>Issued {issuedLabel}</span> : null}
        </div>
      </div>
    </div>
  );
}
