import type { Metadata } from "next";
import Link from "next/link";
import { AuthCard } from "@/components/auth/AuthCard";
import { AuthForm } from "@/components/auth/AuthForm";

export const metadata: Metadata = {
  title: "Reset password",
};

export default function ResetPasswordPage() {
  return (
    <AuthCard
      eyebrow="Novo começo"
      title="Choose a new password"
      subtitle="Open this page from the reset link in your email, then pick a password with at least 6 characters."
      footer={
        <>
          Need a new link? <Link href="/forgot-password">Request another</Link>
        </>
      }
    >
      <AuthForm mode="reset" />
    </AuthCard>
  );
}
