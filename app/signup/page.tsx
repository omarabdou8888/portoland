import type { Metadata } from "next";
import Link from "next/link";
import { AuthCard } from "@/components/auth/AuthCard";
import { AuthForm } from "@/components/auth/AuthForm";

export const metadata: Metadata = {
  title: "Create account",
};

export default function SignupPage() {
  return (
    <AuthCard
      eyebrow="Vamos começar"
      title="Create your account"
      subtitle="Save your progress across devices and unlock spaced-repetition review when accounts are connected."
      footer={
        <>
          Already have an account? <Link href="/login">Sign in</Link>
        </>
      }
    >
      <AuthForm mode="signup" />
    </AuthCard>
  );
}
