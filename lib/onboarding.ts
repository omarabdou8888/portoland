const KEY = "portoland.onboarding.v1";

export type OnboardingChoice = "guest" | "account";

export function getOnboardingChoice(): OnboardingChoice | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as { choice?: OnboardingChoice };
    return parsed.choice === "guest" || parsed.choice === "account" ? parsed.choice : null;
  } catch {
    return null;
  }
}

export function markOnboarded(choice: OnboardingChoice): void {
  try {
    window.localStorage.setItem(KEY, JSON.stringify({ choice, at: new Date().toISOString() }));
  } catch {
    // Storage can be unavailable in private browsing; the app still works for this visit.
  }
}

export function clearOnboarding(): void {
  try {
    window.localStorage.removeItem(KEY);
  } catch {
    // ignore
  }
}
