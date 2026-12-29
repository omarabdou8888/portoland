import type { Metadata } from "next";
import { UnitPage } from "@/components/home/UnitPage";
import { getUnit } from "@/lib/levels";

export function generateMetadata({ params }: { params: { unitId: string } }): Metadata {
  const unit = getUnit("b1", params.unitId);
  return { title: unit ? `B1 · ${unit.title}` : "Unit" };
}

export default function B1UnitPage({ params }: { params: { unitId: string } }) {
  return <UnitPage levelId="b1" unitId={params.unitId} />;
}
