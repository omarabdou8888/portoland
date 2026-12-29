import type { Metadata } from "next";
import Link from "next/link";
import { AuthCard } from "@/components/auth/AuthCard";
import { AuthForm } from "@/components/auth/AuthForm";

export const metadata: Metadata = {
  title: "Sign in",
};

export default function LoginPage() {
  return (
    <AuthCard
      eyebrow="Bem-vindo de volta"
      title="Sign in to Portoland"
      subtitle="Pick up where you left off and keep your Brazilian Portuguese conversations moving."
      footer={
        <>
          New here? <Link href="/signup">Create an account</Link>
        </>
      }
    >
      <AuthForm mode="login" />
    </AuthCard>
  );
}
