"use client";

import type { ReviewGrade } from "@/lib/srs";
import { REVIEW_GRADES } from "@/lib/srs";
import styles from "./Review.module.css";

interface GradeBarProps {
  disabled?: boolean;
  onGrade: (grade: ReviewGrade) => void;
}

export function GradeBar({ disabled = false, onGrade }: GradeBarProps) {
  return (
    <div className={styles.gradeBar} role="group" aria-label="How well did you remember?">
      {REVIEW_GRADES.map((grade) => (
        <button
          key={grade.id}
          type="button"
          className={styles.gradeButton}
          data-grade={grade.id}
          disabled={disabled}
          onClick={() => onGrade(grade.id)}
        >
          <span>{grade.label}</span>
          <small>{grade.hint}</small>
        </button>
      ))}
    </div>
  );
}
