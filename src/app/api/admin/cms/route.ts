import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { readCmsDatabase, writeCmsDatabase } from "@/lib/cms";
import type { CmsDatabase } from "@/lib/types";

export const dynamic = "force-dynamic";

export async function GET() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }
  const db = await readCmsDatabase();
  return NextResponse.json({ ok: true, data: db });
}

export async function PUT(request: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }

  let payload: Partial<CmsDatabase>;
  try {
    payload = (await request.json()) as Partial<CmsDatabase>;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON payload." },
      { status: 400 }
    );
  }

  const current = await readCmsDatabase();
  const next: CmsDatabase = {
    site: payload.site ?? current.site,
    services: Array.isArray(payload.services) ? payload.services : current.services,
    portfolio: Array.isArray(payload.portfolio) ? payload.portfolio : current.portfolio,
    testimonials: Array.isArray(payload.testimonials)
      ? payload.testimonials
      : current.testimonials,
    enquiries: current.enquiries,
  };

  await writeCmsDatabase(next);
  return NextResponse.json({ ok: true, data: next });
}
