import crypto from "node:crypto";
import { NextResponse } from "next/server";
import { z } from "zod";
import { appendEnquiry } from "@/lib/cms";
import { isSmtpConfigured, sendEnquiryEmail } from "@/lib/mailer";
import type { ContactEnquiry } from "@/lib/types";

const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your full name (at least 2 characters)."),
  email: z.string().trim().email("Please enter a valid email address."),
  phone: z
    .string()
    .trim()
    .min(6, "Please enter a valid phone number.")
    .max(30, "Phone number is too long."),
  company: z.string().trim().max(120).optional().default(""),
  service: z.string().trim().min(2, "Please select a service category."),
  budget: z.string().trim().max(80).optional().default(""),
  description: z
    .string()
    .trim()
    .min(15, "Please share at least 15 characters describing your project.")
    .max(4000, "Description must be under 4000 characters."),
});

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON payload." },
      { status: 400 }
    );
  }

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0] ?? "form");
      if (!fieldErrors[key]) {
        fieldErrors[key] = issue.message;
      }
    }
    return NextResponse.json(
      {
        ok: false,
        error: "Please correct the highlighted fields and try again.",
        fieldErrors,
      },
      { status: 400 }
    );
  }

  if (process.env.REQUIRE_SMTP === "true" && !isSmtpConfigured()) {
    return NextResponse.json(
      {
        ok: false,
        error:
          "Email delivery service is required but not configured on the server.",
      },
      { status: 503 }
    );
  }

  const enquiry: ContactEnquiry = {
    id: `enq-${crypto.randomUUID().slice(0, 8)}`,
    name: parsed.data.name,
    email: parsed.data.email,
    phone: parsed.data.phone,
    company: parsed.data.company,
    service: parsed.data.service,
    budget: parsed.data.budget,
    description: parsed.data.description,
    status: "new",
    emailDelivery: "stored_only",
    createdAt: new Date().toISOString(),
  };

  const mailResult = await sendEnquiryEmail(enquiry);
  enquiry.emailDelivery = mailResult.delivery;

  try {
    await appendEnquiry(enquiry);
  } catch (err) {
    console.error("Failed to persist contact enquiry:", err);
    return NextResponse.json(
      {
        ok: false,
        error: "Unable to save your enquiry right now. Please try again or reach out via WhatsApp.",
      },
      { status: 500 }
    );
  }

  if (mailResult.delivery === "smtp_failed") {
    return NextResponse.json(
      {
        ok: false,
        error:
          "Your enquiry was logged, but our email notification relay failed. Please contact us directly via WhatsApp or email to ensure immediate follow-up.",
      },
      { status: 502 }
    );
  }

  return NextResponse.json(
    {
      ok: true,
      id: enquiry.id,
      delivery: enquiry.emailDelivery,
      message:
        enquiry.emailDelivery === "configured_sent"
          ? "Thank you. Your enquiry has been saved and emailed to our studio team."
          : "Thank you. Your enquiry has been securely recorded in our studio inbox.",
    },
    { status: 201 }
  );
}
