import type { Metadata } from "next";
import { UnitPage } from "@/components/home/UnitPage";
import { getUnit } from "@/lib/levels";

export function generateMetadata({ params }: { params: { unitId: string } }): Metadata {
  const unit = getUnit("b2", params.unitId);
  return { title: unit ? `B2 · ${unit.title}` : "Unit" };
}

export default function B2UnitPage({ params }: { params: { unitId: string } }) {
  return <UnitPage levelId="b2" unitId={params.unitId} />;
}
