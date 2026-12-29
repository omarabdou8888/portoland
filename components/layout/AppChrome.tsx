"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { AppFooter } from "./AppFooter";
import { AppHeader } from "./AppHeader";

export function AppChrome({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const immersive = pathname.startsWith("/lesson/") || pathname.startsWith("/welcome");

  return (
    <>
      <a href="#main" className="skipLink">
        Skip to content
      </a>
      {!immersive && <AppHeader />}
      <main id="main">{children}</main>
      {!immersive && <AppFooter />}
    </>
  );
}
