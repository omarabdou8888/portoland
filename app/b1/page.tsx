import type { Metadata } from "next";
import { LevelPage } from "@/components/home/LevelPage";

export const metadata: Metadata = {
  title: "B1 · Voz própria",
  description: "Become an independent Brazilian Portuguese speaker.",
};

export default function B1Page() {
  return <LevelPage levelId="b1" />;
}
