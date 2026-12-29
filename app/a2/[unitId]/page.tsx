import type { Metadata } from "next";
import { UnitPage } from "@/components/home/UnitPage";
import { getUnit } from "@/lib/levels";

export function generateMetadata({ params }: { params: { unitId: string } }): Metadata {
  const unit = getUnit("a2", params.unitId);
  return { title: unit ? `A2 · ${unit.title}` : "Unit" };
}

export default function A2UnitPage({ params }: { params: { unitId: string } }) {
  return <UnitPage levelId="a2" unitId={params.unitId} />;
}
