import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";

export function CtaBanner({
  title = "Ready to architect your next digital leap?",
  subtitle = "Share your goals and timeline. Our creative directors, engineers, and AI specialists will prepare a tailored roadmap.",
  primaryLabel = "Get Started",
  primaryHref = "/contact",
  secondaryLabel = "Explore Services",
  secondaryHref = "/services",
}: {
  title?: string;
  subtitle?: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
}) {
  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
      <div className="relative overflow-hidden rounded-[2rem] border border-indigo-500/25 bg-gradient-to-br from-slate-900 via-[#0E1326] to-[#09121E] p-8 sm:p-14 text-white shadow-2xl">
        <div className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-indigo-500/30 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-cyan-500/20 blur-3xl" />

        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
          <div className="max-w-2xl space-y-4">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-1 font-mono text-xs uppercase tracking-wider text-cyan-200">
              <Sparkles className="h-3.5 w-3.5" />
              Start a Conversation
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight">
              {title}
            </h2>
            <p className="text-base text-slate-300 leading-relaxed">{subtitle}</p>
          </div>

          <div className="flex flex-wrap items-center gap-4 shrink-0">
            <Link
              href={primaryHref}
              className="inline-flex items-center gap-2 rounded-xl bg-white text-slate-950 hover:bg-cyan-100 px-6 py-3.5 text-sm font-bold shadow-lg transition-all"
            >
              {primaryLabel}
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href={secondaryHref}
              className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/5 hover:bg-white/15 px-6 py-3.5 text-sm font-semibold text-white transition-all"
            >
              {secondaryLabel}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
