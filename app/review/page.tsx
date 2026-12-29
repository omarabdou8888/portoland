import type { Metadata } from "next";
import { ReviewDashboard } from "@/components/review/ReviewDashboard";
import { RepeatIcon } from "@/components/ui/icons";
import styles from "@/components/review/Review.module.css";

export const metadata: Metadata = {
  title: "Review",
  description: "Keep the Brazilian Portuguese you have learned fresh with spaced-repetition review.",
};

export default function ReviewPage() {
  return (
    <div className={`container ${styles.page}`}>
      <header className={styles.pageHeader}>
        <p className={styles.pageKicker}>Revise · lembre · use</p>
        <h1 className={styles.pageTitle}>
          <RepeatIcon size={34} /> Smart review
        </h1>
      </header>
      <ReviewDashboard />
    </div>
  );
}
