import type { Metadata } from "next";
import { LevelPage } from "@/components/home/LevelPage";

export const metadata: Metadata = {
  title: "B2 · Português natural",
  description: "Speak Brazilian Portuguese flexibly and naturally.",
};

export default function B2Page() {
  return <LevelPage levelId="b2" />;
}
