import { FirstVisitGate } from "@/components/layout/FirstVisitGate";
import { Home } from "@/components/home/Home";

export default function HomePage() {
  return (
    <FirstVisitGate>
      <Home />
    </FirstVisitGate>
  );
}
