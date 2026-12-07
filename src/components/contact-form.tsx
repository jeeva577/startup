"use client";

import React, { useState } from "react";
import { AlertTriangle, CheckCircle2, Loader2, Send } from "lucide-react";

interface ContactFormProps {
  serviceOptions: string[];
  defaultService?: string;
}

const BUDGET_OPTIONS = [
  "Prefer to discuss",
  "Under $2,500",
  "$2,500 – $7,500",
  "$7,500 – $20,000",
  "$20,000+",
];

export function ContactForm({
  serviceOptions,
  defaultService = "",
}: ContactFormProps) {
  const matchedDefault =
    serviceOptions.find(
      (opt) => opt.toLowerCase() === defaultService.toLowerCase()
    ) ?? serviceOptions[0] ?? "";

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [company, setCompany] = useState("");
  const [service, setService] = useState(matchedDefault);
  const [budget, setBudget] = useState("");
  const [description, setDescription] = useState("");

  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<{
    type: "idle" | "submitting" | "success" | "error";
    message?: string;
  }>({ type: "idle" });

  const validateClient = () => {
    const errors: Record<string, string> = {};
    if (name.trim().length < 2) {
      errors.name = "Please enter your full name (at least 2 characters).";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      errors.email = "Please enter a valid email address.";
    }
    if (phone.trim().length < 6) {
      errors.phone = "Please enter a valid phone or WhatsApp number.";
    }
    if (!service) {
      errors.service = "Please choose a service category.";
    }
    if (description.trim().length < 15) {
      errors.description =
        "Please describe your project in at least 15 characters.";
    }
    return errors;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const clientErrors = validateClient();
    if (Object.keys(clientErrors).length > 0) {
      setFieldErrors(clientErrors);
      setStatus({
        type: "error",
        message: "Please review the highlighted fields before submitting.",
      });
      return;
    }

    setFieldErrors({});
    setStatus({ type: "submitting" });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          phone,
          company,
          service,
          budget,
          description,
        }),
      });

      const data = (await response.json().catch(() => null)) as {
        ok?: boolean;
        message?: string;
        error?: string;
        fieldErrors?: Record<string, string>;
      } | null;

      if (!response.ok || !data?.ok) {
        if (data?.fieldErrors) {
          setFieldErrors(data.fieldErrors);
        }
        setStatus({
          type: "error",
          message:
            data?.error ||
            "Submission could not be completed. Please try again or contact us via WhatsApp.",
        });
        return;
      }

      setStatus({
        type: "success",
        message:
          data.message || "Your project enquiry was received successfully.",
      });
      setName("");
      setEmail("");
      setPhone("");
      setCompany("");
      setBudget("");
      setDescription("");
    } catch {
      setStatus({
        type: "error",
        message:
          "Network error while sending your request. Please check your connection and try again.",
      });
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-3xl border border-slate-200 dark:border-white/10 bg-white/85 dark:bg-[#0B0E17]/90 p-6 sm:p-10 shadow-xl space-y-6"
    >
      <div className="space-y-1.5">
        <h2 className="font-display text-2xl font-bold">
          Tell us about your project
        </h2>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Fields marked with * are required. Submissions are validated and
          stored in our studio backend.
        </p>
      </div>

      {status.type === "error" && (
        <div
          role="alert"
          className="flex items-start gap-3 rounded-2xl border border-rose-500/35 bg-rose-500/10 p-4 text-sm text-rose-700 dark:text-rose-200"
        >
          <AlertTriangle className="h-5 w-5 shrink-0 mt-0.5 text-rose-500" />
          <span>{status.message}</span>
        </div>
      )}

      {status.type === "success" && (
        <div
          role="status"
          className="flex items-start gap-3 rounded-2xl border border-emerald-500/35 bg-emerald-500/10 p-4 text-sm text-emerald-800 dark:text-emerald-200"
        >
          <CheckCircle2 className="h-5 w-5 shrink-0 mt-0.5 text-emerald-500" />
          <span>{status.message}</span>
        </div>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <label htmlFor="contact-name" className="block text-sm font-medium">
            Name *
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your full name"
            className="w-full rounded-xl border border-slate-300 dark:border-white/15 bg-white dark:bg-white/5 px-4 py-3 text-sm focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
          />
          {fieldErrors.name && (
            <p className="text-xs text-rose-500">{fieldErrors.name}</p>
          )}
        </div>

        <div className="space-y-2">
          <label htmlFor="contact-email" className="block text-sm font-medium">
            Email *
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@company.com"
            className="w-full rounded-xl border border-slate-300 dark:border-white/15 bg-white dark:bg-white/5 px-4 py-3 text-sm focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
          />
          {fieldErrors.email && (
            <p className="text-xs text-rose-500">{fieldErrors.email}</p>
          )}
        </div>

        <div className="space-y-2">
          <label htmlFor="contact-phone" className="block text-sm font-medium">
            Phone Number *
          </label>
          <input
            id="contact-phone"
            name="phone"
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+1 (555) 000-0000"
            className="w-full rounded-xl border border-slate-300 dark:border-white/15 bg-white dark:bg-white/5 px-4 py-3 text-sm focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
          />
          {fieldErrors.phone && (
            <p className="text-xs text-rose-500">{fieldErrors.phone}</p>
          )}
        </div>

        <div className="space-y-2">
          <label
            htmlFor="contact-company"
            className="block text-sm font-medium"
          >
            Company Name
          </label>
          <input
            id="contact-company"
            name="company"
            type="text"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            placeholder="Your organization (optional)"
            className="w-full rounded-xl border border-slate-300 dark:border-white/15 bg-white dark:bg-white/5 px-4 py-3 text-sm focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
          />
        </div>

        <div className="space-y-2">
          <label
            htmlFor="contact-service"
            className="block text-sm font-medium"
          >
            Service Interested In *
          </label>
          <select
            id="contact-service"
            name="service"
            required
            value={service}
            onChange={(e) => setService(e.target.value)}
            className="w-full rounded-xl border border-slate-300 dark:border-white/15 bg-white dark:bg-[#111626] px-4 py-3 text-sm focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
          >
            {serviceOptions.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
          {fieldErrors.service && (
            <p className="text-xs text-rose-500">{fieldErrors.service}</p>
          )}
        </div>

        <div className="space-y-2">
          <label htmlFor="contact-budget" className="block text-sm font-medium">
            Project Budget (Optional)
          </label>
          <select
            id="contact-budget"
            name="budget"
            value={budget}
            onChange={(e) => setBudget(e.target.value)}
            className="w-full rounded-xl border border-slate-300 dark:border-white/15 bg-white dark:bg-[#111626] px-4 py-3 text-sm focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
          >
            <option value="">Select estimated range (optional)</option>
            {BUDGET_OPTIONS.map((b) => (
              <option key={b} value={b}>
                {b}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="space-y-2">
        <label
          htmlFor="contact-description"
          className="block text-sm font-medium"
        >
          Project Description *
        </label>
        <textarea
          id="contact-description"
          name="description"
          rows={5}
          required
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Tell us about your goals, deliverables, timeline, and any existing links or references..."
          className="w-full rounded-xl border border-slate-300 dark:border-white/15 bg-white dark:bg-white/5 px-4 py-3 text-sm focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
        />
        {fieldErrors.description && (
          <p className="text-xs text-rose-500">{fieldErrors.description}</p>
        )}
      </div>

      <button
        type="submit"
        disabled={status.type === "submitting"}
        className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-2xl bg-indigo-600 hover:bg-indigo-500 disabled:opacity-60 px-8 py-4 text-sm font-semibold text-white shadow-xl shadow-indigo-500/25 transition-all cursor-pointer"
      >
        {status.type === "submitting" ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            Submitting Enquiry...
          </>
        ) : (
          <>
            Submit Project Enquiry
            <Send className="h-4 w-4" />
          </>
        )}
      </button>
    </form>
  );
}
