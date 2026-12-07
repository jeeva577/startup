import { NextResponse } from "next/server";
import { readPublicCmsData } from "@/lib/cms";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const data = await readPublicCmsData();
    return NextResponse.json({ ok: true, data });
  } catch (err) {
    console.error("Error reading public CMS data:", err);
    return NextResponse.json(
      { ok: false, error: "Failed to load site content." },
      { status: 500 }
    );
  }
}
