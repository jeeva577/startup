import { NextResponse } from "next/server";
import { z } from "zod";
import { getAdminSession } from "@/lib/auth";
import { readCmsDatabase, writeCmsDatabase } from "@/lib/cms";

const updateStatusSchema = z.object({
  id: z.string().min(1),
  status: z.enum(["new", "in_review", "replied", "archived"]),
});

export async function PATCH(request: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON." }, { status: 400 });
  }

  const parsed = updateStatusSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }

  const db = await readCmsDatabase();
  const idx = db.enquiries.findIndex((e) => e.id === parsed.data.id);
  if (idx === -1) {
    return NextResponse.json({ ok: false, error: "Enquiry not found." }, { status: 404 });
  }

  db.enquiries[idx] = { ...db.enquiries[idx], status: parsed.data.status };
  await writeCmsDatabase(db);
  return NextResponse.json({ ok: true, enquiry: db.enquiries[idx] });
}

export async function DELETE(request: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }

  const { searchParams } = new URL(request.url);
  const id = searchParams.get("id");
  if (!id) {
    return NextResponse.json({ ok: false, error: "Missing enquiry id." }, { status: 400 });
  }

  const db = await readCmsDatabase();
  db.enquiries = db.enquiries.filter((e) => e.id !== id);
  await writeCmsDatabase(db);
  return NextResponse.json({ ok: true });
}
