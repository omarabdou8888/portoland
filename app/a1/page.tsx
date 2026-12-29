import type { Metadata } from "next";
import { LevelPage } from "@/components/home/LevelPage";

export const metadata: Metadata = {
  title: "A1 · Primeiras conversas",
  description: "Start speaking Brazilian Portuguese from day one.",
};

export default function A1Page() {
  return <LevelPage levelId="a1" />;
}
