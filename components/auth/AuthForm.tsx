"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { useAuth } from "@/lib/auth";
import { Button } from "@/components/ui/Button";
import { ArrowRightIcon, CheckIcon, InfoIcon } from "@/components/ui/icons";
import styles from "./Auth.module.css";

type Mode = "login" | "signup" | "forgot" | "reset";

interface AuthFormProps {
  mode: Mode;
}

const COPY: Record<Mode, { button: string; busy: string }> = {
  login: { button: "Sign in", busy: "Signing in..." },
  signup: { button: "Create account", busy: "Creating account..." },
  forgot: { button: "Send reset link", busy: "Sending..." },
  reset: { button: "Update password", busy: "Updating..." },
};

export function AuthForm({ mode }: AuthFormProps) {
  const router = useRouter();
  const { signIn, signUp, resetPassword, updatePassword, configured } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);

  const needsEmail = mode !== "reset";
  const needsPassword = mode !== "forgot";
  const needsConfirm = mode === "signup" || mode === "reset";

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setMessage(null);

    if (!configured) {
      setError("Accounts are not connected in this preview yet. Add your Supabase keys to .env.local to enable them.");
      return;
    }

    if (needsEmail && !email.trim()) {
      setError("Enter your email address.");
      return;
    }

    if (needsPassword) {
      if (password.length < 6) {
        setError("Use a password with at least 6 characters.");
        return;
      }
      if (needsConfirm && password !== confirm) {
        setError("The passwords do not match.");
        return;
      }
    }

    setBusy(true);
    try {
      if (mode === "login") {
        const result = await signIn(email.trim(), password);
        if (result.error) setError(result.error);
        else router.replace("/account");
      } else if (mode === "signup") {
        const result = await signUp(email.trim(), password);
        if (result.error) setError(result.error);
        else if (result.message) setMessage(result.message);
        else router.replace("/account");
      } else if (mode === "forgot") {
        const result = await resetPassword(email.trim());
        if (result.error) setError(result.error);
        else setMessage(result.message ?? "Check your inbox for the reset link.");
      } else {
        const result = await updatePassword(password);
        if (result.error) setError(result.error);
        else {
          setMessage(result.message ?? "Password updated. You can sign in now.");
          setPassword("");
          setConfirm("");
        }
      }
    } finally {
      setBusy(false);
    }
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit} noValidate>
      {!configured ? (
        <div className={styles.previewNote} role="note">
          <InfoIcon size={18} />
          <p>
            <strong>Preview mode:</strong> accounts are optional and not connected yet. The app works fully as a
            guest; add Supabase keys to turn on sync and review.
          </p>
        </div>
      ) : null}

      {needsEmail ? (
        <label className={styles.field}>
          <span>Email</span>
          <input
            type="email"
            name="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="voce@email.com"
            autoComplete="email"
            required
          />
        </label>
      ) : null}

      {needsPassword ? (
        <label className={styles.field}>
          <span>{mode === "reset" ? "New password" : "Password"}</span>
          <input
            type="password"
            name="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            placeholder={mode === "login" ? "Your password" : "At least 6 characters"}
            autoComplete={mode === "login" ? "current-password" : "new-password"}
            required
          />
        </label>
      ) : null}

      {needsConfirm ? (
        <label className={styles.field}>
          <span>Confirm password</span>
          <input
            type="password"
            name="confirm"
            value={confirm}
            onChange={(event) => setConfirm(event.target.value)}
            placeholder="Type it again"
            autoComplete="new-password"
            required
          />
        </label>
      ) : null}

      {error ? (
        <p className={styles.error} role="alert">
          {error}
        </p>
      ) : null}

      {message ? (
        <p className={styles.success} role="status">
          <CheckIcon size={17} /> {message}
        </p>
      ) : null}

      {mode === "login" ? (
        <div className={styles.inlineLinks}>
          <Link href="/forgot-password">Forgot your password?</Link>
        </div>
      ) : null}

      <Button type="submit" size="lg" fullWidth disabled={busy || !configured}>
        {busy ? COPY[mode].busy : COPY[mode].button}
        {busy ? null : <ArrowRightIcon size={19} />}
      </Button>

      {mode === "reset" && message ? (
        <Button href="/login" variant="secondary" size="lg" fullWidth>
          Go to sign in
        </Button>
      ) : null}
    </form>
  );
}
