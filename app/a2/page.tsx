import type { Metadata } from "next";
import { LevelPage } from "@/components/home/LevelPage";

export const metadata: Metadata = {
  title: "A2 · No dia a dia",
  description: "Handle everyday situations in Brazilian Portuguese.",
};

export default function A2Page() {
  return <LevelPage levelId="a2" />;
}
