import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CertificatePage } from "@/components/certificate/CertificatePage";
import { getLevel, levels } from "@/lib/levels";

export function generateStaticParams() {
  return levels.map((level) => ({ levelId: level.id }));
}

export function generateMetadata({ params }: { params: { levelId: string } }): Metadata {
  const level = getLevel(params.levelId);
  if (!level) return { title: "Certificate" };
  return {
    title: `${level.code} Certificate of Completion`,
    description: `View and download your Portoland ${level.code} · ${level.title} certificate of completion as a PDF.`,
  };
}

export default function CertificateRoute({ params }: { params: { levelId: string } }) {
  const level = getLevel(params.levelId);
  if (!level) notFound();
  return <CertificatePage levelId={level.id} />;
}
