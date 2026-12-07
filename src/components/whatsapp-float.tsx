"use client";

import { MessageCircle } from "lucide-react";

export function WhatsAppFloat({ whatsappNumber }: { whatsappNumber: string }) {
  const cleanNumber = whatsappNumber.replace(/[^\d]/g, "") || "15550102400";
  const href = `https://wa.me/${cleanNumber}?text=${encodeURIComponent(
    "Hello! I would like to discuss a digital project with your team."
  )}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="group fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 rounded-full bg-emerald-500 hover:bg-emerald-400 px-4 py-3 text-sm font-semibold text-slate-950 shadow-xl shadow-emerald-500/30 transition-all hover:scale-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300"
    >
      <span className="relative flex h-5 w-5 items-center justify-center">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-slate-950/30" />
        <MessageCircle className="relative h-5 w-5" />
      </span>
      <span className="hidden sm:inline">WhatsApp</span>
    </a>
  );
}
