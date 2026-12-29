"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState, type ReactNode } from "react";
import { getOnboardingChoice } from "@/lib/onboarding";
import { SplashScreen } from "./SplashScreen";

export function FirstVisitGate({ children }: { children: ReactNode }) {
  const router = useRouter();
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (getOnboardingChoice()) {
      setReady(true);
    } else {
      router.replace("/welcome");
    }
  }, [router]);

  if (!ready) return <SplashScreen />;
  return <>{children}</>;
}
