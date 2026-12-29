import type { Metadata } from "next";
import { WelcomeScreen } from "@/components/welcome/WelcomeScreen";

export const metadata: Metadata = {
  title: "Bem-vindo",
};

export default function WelcomePage() {
  return <WelcomeScreen />;
}
