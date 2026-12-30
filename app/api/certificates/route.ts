import { NextResponse } from "next/server";
import { createCertificatePdf } from "@/lib/certificate-pdf";
import {
  isPdfSafeCertificateName,
  isValidCertificateName,
  parseIsoDate,
  sanitizeCertificateName,
} from "@/lib/certificates";
import { getLevel, isLevelId } from "@/lib/levels";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function utcNoonToday(): Date {
  const now = new Date();
  return new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate(), 12));
}

export async function POST(request: Request) {
  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  if (!payload || typeof payload !== "object") {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const { levelId, name, issuedOn } = payload as Record<string, unknown>;

  if (typeof levelId !== "string" || !isLevelId(levelId)) {
    return NextResponse.json({ error: "Choose a valid course level." }, { status: 400 });
  }

  const level = getLevel(levelId);
  if (!level) {
    return NextResponse.json({ error: "Level not found." }, { status: 404 });
  }

  const cleanName = typeof name === "string" ? sanitizeCertificateName(name) : "";
  if (!isValidCertificateName(cleanName)) {
    const unsupportedCharacters = cleanName.length > 0 && !isPdfSafeCertificateName(cleanName);
    return NextResponse.json(
      {
        error: unsupportedCharacters
          ? "Use Latin-script letters, accents, spaces, apostrophes, or hyphens in the name."
          : "Enter the name you want printed on the certificate (2–60 characters).",
      },
      { status: 400 },
    );
  }

  const issuedAt = (typeof issuedOn === "string" ? parseIsoDate(issuedOn) : null) ?? utcNoonToday();

  try {
    const pdf = await createCertificatePdf({ level, name: cleanName, issuedAt });
    const filename = `portoland-${level.id}-certificate.pdf`;

    return new NextResponse(Buffer.from(pdf), {
      status: 200,
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": `attachment; filename="${filename}"`,
        "Content-Length": String(pdf.byteLength),
        "Cache-Control": "no-store",
        "X-Content-Type-Options": "nosniff",
      },
    });
  } catch (error) {
    console.error("Failed to generate certificate PDF", error);
    return NextResponse.json({ error: "We could not create the PDF. Please try again." }, { status: 500 });
  }
}
