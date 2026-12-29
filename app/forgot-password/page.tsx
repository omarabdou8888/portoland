import type { Metadata } from "next";
import Link from "next/link";
import { AuthCard } from "@/components/auth/AuthCard";
import { AuthForm } from "@/components/auth/AuthForm";

export const metadata: Metadata = {
  title: "Forgot password",
};

export default function ForgotPasswordPage() {
  return (
    <AuthCard
      eyebrow="Sem problema"
      title="Forgot your password?"
      subtitle="Enter the email connected to your account and we will send you a link to choose a new password."
      footer={
        <>
          Remembered it? <Link href="/login">Back to sign in</Link>
        </>
      }
    >
      <AuthForm mode="forgot" />
    </AuthCard>
  );
}
