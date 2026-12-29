import { CheckIcon, CloseIcon } from "./icons";
import styles from "./FeedbackBanner.module.css";

interface FeedbackBannerProps {
  status: "correct" | "incorrect";
  answer?: string;
  message?: string;
}

export function FeedbackBanner({ status, answer, message }: FeedbackBannerProps) {
  const correct = status === "correct";
  return (
    <div
      className={styles.banner}
      data-status={status}
      role={correct ? "status" : "alert"}
      aria-live="polite"
    >
      <span className={styles.icon} aria-hidden="true">
        {correct ? <CheckIcon size={20} /> : <CloseIcon size={18} />}
      </span>
      <div className={styles.copy}>
        <p className={styles.title}>{correct ? "Muito bem!" : "Quase!"}</p>
        <p className={styles.message}>
          {correct
            ? message ?? "That's right."
            : answer
              ? (
                  <>
                    Correct answer: <strong>{answer}</strong>
                  </>
                )
              : message ?? "Take another look at the correct answer."}
        </p>
      </div>
    </div>
  );
}
