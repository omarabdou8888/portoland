import type { Metadata } from "next";
import { UnitPage } from "@/components/home/UnitPage";
import { getUnit } from "@/lib/levels";

export function generateMetadata({ params }: { params: { unitId: string } }): Metadata {
  const unit = getUnit("a1", params.unitId);
  return { title: unit ? `A1 · ${unit.title}` : "Unit" };
}

export default function A1UnitPage({ params }: { params: { unitId: string } }) {
  return <UnitPage levelId="a1" unitId={params.unitId} />;
}
