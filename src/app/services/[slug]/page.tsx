import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Sparkles,
} from "lucide-react";
import { CtaBanner } from "@/components/cta-banner";
import { Reveal, StaggerCard, StaggerGrid } from "@/components/motion-primitives";
import { ServiceIcon } from "@/components/service-icon";
import { readPublicCmsData } from "@/lib/cms";
import { ACCENT_STYLES } from "@/lib/theme-styles";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const cms = await readPublicCmsData();
  const service = cms.services.find((s) => s.slug === slug);
  if (!service) {
    return { title: "Service Not Found" };
  }
  return {
    title: `${service.code} – ${service.title}`,
    description: service.shortDescription,
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const cms = await readPublicCmsData();
  const service = cms.services.find((s) => s.slug === slug);

  if (!service) {
    notFound();
  }

  const accent = ACCENT_STYLES[service.accentColor];
  const otherServices = cms.services.filter((s) => s.slug !== service.slug);

  return (
    <div className="flex flex-col">
      {/* Hero Banner */}
      <section className="relative overflow-hidden border-b border-slate-200 dark:border-white/10 bg-studio-grid py-16 sm:py-24">
        <div
          className={`pointer-events-none absolute -top-28 right-1/4 h-96 w-96 rounded-full bg-gradient-to-br ${accent.glow} blur-3xl`}
        />

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8 relative z-10">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-white transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to All Services
          </Link>

          <div className="grid gap-12 lg:grid-cols-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div className="flex items-center gap-3">
                <span
                  className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1 font-mono text-xs font-semibold ${accent.badge}`}
                >
                  <span className={`h-1.5 w-1.5 rounded-full ${accent.dot}`} />
                  {service.code}
                </span>
                <span
                  className={`flex h-10 w-10 items-center justify-center rounded-xl border ${accent.iconBg} ${accent.iconText}`}
                >
                  <ServiceIcon name={service.iconName} className="h-5 w-5" />
                </span>
              </div>

              <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight">
                {service.title}
              </h1>

              <p className="text-lg sm:text-xl font-medium text-slate-700 dark:text-slate-200">
                {service.tagline}
              </p>

              <p className="text-base leading-relaxed text-slate-600 dark:text-slate-300">
                {service.whatItIs}
              </p>

              <div className="flex flex-wrap gap-4 pt-2">
                <Link
                  href={`/contact?service=${encodeURIComponent(service.title)}`}
                  className="inline-flex items-center gap-2 rounded-2xl bg-indigo-600 hover:bg-indigo-500 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-indigo-500/25 transition-all"
                >
                  Get a Quote for {service.shortTitle}
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/portfolio"
                  className="inline-flex items-center gap-2 rounded-2xl border border-slate-300 dark:border-white/15 bg-white/80 dark:bg-white/5 px-6 py-3.5 text-sm font-semibold transition-all hover:border-indigo-500/40"
                >
                  Explore Sample Work
                </Link>
              </div>
            </div>

            {/* Visual Showcase */}
            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-3xl border border-slate-200 dark:border-white/15 bg-slate-900 shadow-2xl">
                <div className="relative aspect-16/10 w-full">
                  <Image
                    src={service.visualExampleImage}
                    alt={service.title}
                    fill
                    priority
                    className="object-cover"
                  />
                </div>
                <div className="border-t border-white/10 bg-[#0B0E17] px-5 py-4">
                  <p className="text-xs text-slate-300 leading-relaxed">
                    {service.visualExampleCaption}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Problems Solved & Deliverables */}
      <section className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 py-20 grid gap-10 lg:grid-cols-12">
        <Reveal className="lg:col-span-5">
          <div className="h-full rounded-3xl border border-slate-200 dark:border-white/10 bg-white/80 dark:bg-[#0B0E17] p-8 space-y-6">
            <div className="flex items-center gap-3">
              <AlertCircle className={`h-5 w-5 ${accent.iconText}`} />
              <h2 className="font-display text-2xl font-bold">
                Problems This Solves
              </h2>
            </div>
            <ul className="space-y-4">
              {service.problemsSolved.map((problem) => (
                <li
                  key={problem}
                  className="flex items-start gap-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300"
                >
                  <span
                    className={`mt-1.5 h-2 w-2 rounded-full shrink-0 ${accent.dot}`}
                  />
                  <span>{problem}</span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        <Reveal delay={0.08} className="lg:col-span-7">
          <div className="h-full rounded-3xl border border-slate-200 dark:border-white/10 bg-white/80 dark:bg-[#0B0E17] p-8 space-y-6">
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <Sparkles className={`h-5 w-5 ${accent.iconText}`} />
                <h2 className="font-display text-2xl font-bold">
                  What We Deliver
                </h2>
              </div>
              <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
                {service.deliverables.length} Core Services
              </span>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              {service.deliverables.map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-3 rounded-2xl border border-slate-200/80 dark:border-white/10 bg-slate-50/70 dark:bg-white/[0.03] px-4 py-3"
                >
                  <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0" />
                  <span className="text-sm font-medium">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </section>

      {/* How Our Process Works for This Service */}
      <section className="border-y border-slate-200 dark:border-white/10 bg-slate-50/70 dark:bg-[#080B12] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          <Reveal>
            <div className="max-w-2xl space-y-2">
              <span className="font-mono text-xs uppercase tracking-widest text-indigo-600 dark:text-cyan-300">
                Execution Workflow
              </span>
              <h2 className="font-display text-3xl font-bold tracking-tight">
                How our {service.shortTitle} process works
              </h2>
            </div>
          </Reveal>

          <StaggerGrid className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {service.processSteps.map((step, index) => (
              <StaggerCard key={step.title}>
                <div className="h-full rounded-3xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#0B0E17] p-6 space-y-3">
                  <span
                    className={`inline-flex rounded-full border px-2.5 py-0.5 font-mono text-xs font-bold ${accent.badge}`}
                  >
                    STEP 0{index + 1}
                  </span>
                  <h3 className="font-display text-lg font-bold">
                    {step.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {step.detail}
                  </p>
                </div>
              </StaggerCard>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* Explore Other Disciplines */}
      <section className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 pt-20 space-y-6">
        <h2 className="font-display text-2xl font-bold">
          Explore Other Studio Services
        </h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {otherServices.map((other) => {
            const otherAccent = ACCENT_STYLES[other.accentColor];
            return (
              <Link
                key={other.id}
                href={`/services/${other.slug}`}
                className={`group rounded-2xl border border-slate-200 dark:border-white/10 bg-white/75 dark:bg-[#0B0E17] p-5 transition-all ${otherAccent.borderHover}`}
              >
                <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                  {other.code}
                </span>
                <p className="mt-1 font-display font-bold group-hover:text-indigo-600 dark:group-hover:text-cyan-300 transition-colors">
                  {other.title}
                </p>
              </Link>
            );
          })}
        </div>
      </section>

      <CtaBanner
        title={`Ready to launch your ${service.shortTitle} initiative?`}
        subtitle="Request a tailored scope, timeline, and investment estimate from our specialists."
        primaryLabel="Get a Quote"
        primaryHref={`/contact?service=${encodeURIComponent(service.title)}`}
      />
    </div>
  );
}
