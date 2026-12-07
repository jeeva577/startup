import nodemailer from "nodemailer";
import type { ContactEnquiry } from "./types";

export interface MailResult {
  delivery: "configured_sent" | "stored_only" | "smtp_failed";
  error?: string;
}

export function isSmtpConfigured(): boolean {
  return Boolean(
    process.env.SMTP_HOST &&
      process.env.SMTP_USER &&
      process.env.SMTP_PASS &&
      process.env.CONTACT_TO_EMAIL
  );
}

export async function sendEnquiryEmail(
  enquiry: ContactEnquiry
): Promise<MailResult> {
  if (!isSmtpConfigured()) {
    return { delivery: "stored_only" };
  }

  const port = Number(process.env.SMTP_PORT || "587");
  const secure = process.env.SMTP_SECURE === "true" || port === 465;

  try {
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port,
      secure,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    await transporter.sendMail({
      from: process.env.MAIL_FROM || process.env.SMTP_USER,
      to: process.env.CONTACT_TO_EMAIL,
      replyTo: enquiry.email,
      subject: `New Project Enquiry (${enquiry.service}) — ${enquiry.name}`,
      text: [
        `Name: ${enquiry.name}`,
        `Email: ${enquiry.email}`,
        `Phone: ${enquiry.phone}`,
        `Company: ${enquiry.company || "Not provided"}`,
        `Service: ${enquiry.service}`,
        `Budget: ${enquiry.budget || "Not specified"}`,
        `Submitted: ${enquiry.createdAt}`,
        "",
        "Project Description:",
        enquiry.description,
      ].join("\n"),
    });

    return { delivery: "configured_sent" };
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Failed to deliver email via SMTP.";
    return { delivery: "smtp_failed", error: message };
  }
}
