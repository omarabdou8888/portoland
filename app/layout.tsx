import type { Metadata, Viewport } from "next";
import { Fraunces, Nunito } from "next/font/google";
import type { ReactNode } from "react";
import { AuthProvider } from "@/lib/auth";
import { AppChrome } from "@/components/layout/AppChrome";
import "./globals.css";

const nunito = Nunito({
  subsets: ["latin"],
  variable: "--font-nunito",
  display: "swap",
  weight: ["400", "500", "600", "700", "800", "900"],
});

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://portoland.app"),
  title: {
    default: "Portoland — Brazilian Portuguese for real conversations",
    template: "%s · Portoland",
  },
  description:
    "Learn Brazilian Portuguese from A1 to B2 with short, practical lessons built around the words and grammar you actually use in conversation.",
  applicationName: "Portoland",
  authors: [{ name: "Omar" }],
  openGraph: {
    title: "Portoland — Brazilian Portuguese for real conversations",
    description:
      "A practical A1–B2 Brazilian Portuguese course: high-frequency words, clear grammar, and conversations that build on each other.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#f8f3e5",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${nunito.variable} ${fraunces.variable}`}>
      <body>
        <AuthProvider>
          <AppChrome>{children}</AppChrome>
        </AuthProvider>
      </body>
    </html>
  );
}
