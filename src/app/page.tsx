import Link from "next/link";
import {
  ArrowRight,
  Cpu,
  Layers,
  Quote,
  ShieldCheck,
  Zap,
} from "lucide-react";
import { CtaBanner } from "@/components/cta-banner";
import { HomeHero } from "@/components/home-hero";
import { Reveal, StaggerCard, StaggerGrid } from "@/components/motion-primitives";
import { PortfolioShowcase } from "@/components/portfolio-showcase";
import { ProcessTimeline } from "@/components/process-timeline";
import { ServiceCard } from "@/components/service-card";
import { readPublicCmsData } from "@/lib/cms";
import { TECH_STACK } from "@/lib/default-data";

export const dynamic = "force-dynamic";

const WHY_CHOOSE_US = [
  {
    icon: Layers,
    title: "Unified Creative & Tech Execution",
    description:
      "Brand identity, software architecture, 3D visuals, and marketing live under one roof—eliminating fragmented vendor handoffs.",
    accent: "text-amber-500 bg-amber-500/15 border-amber-500/25",
  },
  {
    icon: Cpu,
    title: "Engineered for Speed & Scale",
    description:
      "Every web application, CRM, and e-commerce storefront is built with clean, modern TypeScript architectures and SEO fundamentals.",
    accent: "text-indigo-500 bg-indigo-500/15 border-indigo-500/25",
  },
  {
    icon: Zap,
    title: "AI & Automation Native",
    description:
      "We embed practical AI chatbots, WhatsApp Cloud workflows, and CRM automations directly into your customer acquisition funnel.",
    accent: "text-rose-500 bg-rose-500/15 border-rose-500/25",
  },
  {
    icon: ShieldCheck,
    title: "Transparent Process & Ownership",
    description:
      "Clear milestones, documented guidelines, maintainable codebases, and measurable analytics without vanity promises.",
    accent: "text-emerald-500 bg-emerald-500/15 border-emerald-500/25",
  },
];

export default async function HomePage() {
  const cms = await readPublicCmsData();

  return (
    <div className="flex flex-col">
      {/* 1. Hero */}
      <HomeHero
        headline={cms.site.heroHeadline}
        subheadline={cms.site.heroSubheadline}
        brandTagline={cms.site.brandTagline}
      />

      {/* 2. Technologies Marquee Strip */}
      <section
        aria-label="Technologies and Capabilities"
        className="border-b border-slate-200 dark:border-white/10 bg-slate-50/70 dark:bg-[#080A10] py-5 overflow-hidden"
      >
        <div className="flex w-max animate-marquee items-center gap-8">
          {[...TECH_STACK, ...TECH_STACK].map((tech, i) => (
            <div
              key={`${tech.name}-${i}`}
              className="flex items-center gap-3 whitespace-nowrap text-sm"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-indigo-500" />
              <span className="font-display font-semibold">{tech.name}</span>
              <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
                / {tech.category}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Featured Services Preview */}
      <section className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 py-20 sm:py-28 space-y-12">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-2xl space-y-3">
              <span className="font-mono text-xs uppercase tracking-widest text-indigo-600 dark:text-cyan-300">
                What We Do
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight">
                Five specialized practices designed to work as one ecosystem.
              </h2>
            </div>
            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-sm font-semibold text-indigo-600 dark:text-cyan-300 hover:underline shrink-0"
            >
              View All 5 Service Categories
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </Reveal>

        <StaggerGrid className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {cms.services.map((service) => (
            <StaggerCard key={service.id} className="flex">
              <ServiceCard service={service} />
            </StaggerCard>
          ))}
        </StaggerGrid>
      </section>

      {/* 4. Company Introduction + Why Choose Us (Asymmetric Split) */}
      <section className="border-y border-slate-200 dark:border-white/10 bg-slate-50/70 dark:bg-[#080B12] py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid gap-14 lg:grid-cols-12 items-start">
          <Reveal className="lg:col-span-5 space-y-6 lg:sticky lg:top-28">
            <span className="font-mono text-xs uppercase tracking-widest text-indigo-600 dark:text-cyan-300">
              Who We Are
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight">
              Where creative direction meets systems engineering.
            </h2>
            <p className="text-base leading-relaxed text-slate-600 dark:text-slate-300">
              {cms.site.companyIntro}
            </p>
            <p className="text-sm leading-relaxed text-slate-500 dark:text-slate-400">
              {cms.site.approach}
            </p>
            <div className="pt-2">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 dark:border-white/15 bg-white dark:bg-white/5 hover:border-indigo-500/45 px-5 py-3 text-sm font-semibold transition-colors"
              >
                Learn About Our Studio
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>

          <div className="lg:col-span-7 space-y-6">
            <Reveal>
              <span className="font-mono text-xs uppercase tracking-widest text-slate-500 dark:text-slate-400">
                Why Choose Us
              </span>
            </Reveal>
            <StaggerGrid className="grid gap-5 sm:grid-cols-2">
              {WHY_CHOOSE_US.map((item) => {
                const Icon = item.icon;
                return (
                  <StaggerCard key={item.title}>
                    <div className="h-full rounded-3xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#0B0E17] p-6 space-y-4">
                      <span
                        className={`inline-flex h-11 w-11 items-center justify-center rounded-2xl border ${item.accent}`}
                      >
                        <Icon className="h-5 w-5" />
                      </span>
                      <h3 className="font-display text-lg font-bold">
                        {item.title}
                      </h3>
                      <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                        {item.description}
                      </p>
                    </div>
                  </StaggerCard>
                );
              })}
            </StaggerGrid>
          </div>
        </div>
      </section>

      {/* 5. Portfolio / Our Work Preview */}
      <section className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 py-20 sm:py-28 space-y-10">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-2xl space-y-3">
              <span className="font-mono text-xs uppercase tracking-widest text-indigo-600 dark:text-cyan-300">
                Selected Concepts
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight">
                Portfolio & Studio Showcase
              </h2>
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300">
                Explore sample cross-discipline concepts. Each card is clearly
                marked as demo content and can be replaced with live client work
                from the Admin CMS.
              </p>
            </div>
            <Link
              href="/portfolio"
              className="inline-flex items-center gap-2 text-sm font-semibold text-indigo-600 dark:text-cyan-300 hover:underline shrink-0"
            >
              Explore Full Portfolio
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </Reveal>

        <PortfolioShowcase projects={cms.portfolio} showFilter limit={3} />
      </section>

      {/* 6. Interactive Process Overview */}
      <section className="border-y border-slate-200 dark:border-white/10 bg-slate-50/70 dark:bg-[#080B12] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div className="max-w-2xl space-y-3">
                <span className="font-mono text-xs uppercase tracking-widest text-indigo-600 dark:text-cyan-300">
                  How We Work
                </span>
                <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight">
                  From discovery to continuous optimization.
                </h2>
              </div>
              <Link
                href="/process"
                className="inline-flex items-center gap-2 text-sm font-semibold text-indigo-600 dark:text-cyan-300 hover:underline shrink-0"
              >
                See Detailed Workflow
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>

          <ProcessTimeline compact />
        </div>
      </section>

      {/* 7. Technologies & Tools Grid */}
      <section className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 py-20 sm:py-24 space-y-10">
        <Reveal>
          <div className="max-w-2xl space-y-3">
            <span className="font-mono text-xs uppercase tracking-widest text-indigo-600 dark:text-cyan-300">
              Technologies & Stack
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight">
              Modern tooling across design, code, 3D, and AI.
            </h2>
          </div>
        </Reveal>

        <StaggerGrid className="grid gap-4 grid-cols-2 sm:grid-cols-3 lg:grid-cols-4">
          {TECH_STACK.map((tool) => (
            <StaggerCard key={tool.name}>
              <div className="rounded-2xl border border-slate-200 dark:border-white/10 bg-white/80 dark:bg-[#0B0E17]/80 p-5 hover:border-indigo-500/40 transition-colors">
                <p className="font-display font-semibold text-sm sm:text-base">
                  {tool.name}
                </p>
                <p className="mt-1 font-mono text-xs text-slate-500 dark:text-slate-400">
                  {tool.category}
                </p>
              </div>
            </StaggerCard>
          ))}
        </StaggerGrid>
      </section>

      {/* 8. Client Testimonials (Clearly Tagged Editable Demo Slots) */}
      <section className="border-t border-slate-200 dark:border-white/10 bg-slate-50/70 dark:bg-[#080B12] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div className="space-y-3 max-w-2xl">
                <span className="font-mono text-xs uppercase tracking-widest text-indigo-600 dark:text-cyan-300">
                  Client Perspectives
                </span>
                <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight">
                  Testimonials & Partner Feedback
                </h2>
                <p className="text-sm text-slate-600 dark:text-slate-400">
                  Placeholder slots below demonstrate the testimonial layout
                  without fabricating client endorsements—update them in the Admin
                  CMS as verified reviews come in.
                </p>
              </div>
            </div>
          </Reveal>

          <StaggerGrid className="grid gap-6 md:grid-cols-3">
            {cms.testimonials.map((item) => (
              <StaggerCard key={item.id}>
                <blockquote className="h-full flex flex-col justify-between rounded-3xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#0B0E17] p-7 space-y-6">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <Quote className="h-6 w-6 text-indigo-500/60" />
                      {item.isPlaceholder && (
                        <span className="rounded-full border border-amber-500/30 bg-amber-500/10 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-amber-700 dark:text-amber-300">
                          Editable Demo Slot
                        </span>
                      )}
                    </div>
                    <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-200">
                      “{item.quote}”
                    </p>
                  </div>
                  <footer className="border-t border-slate-200 dark:border-white/10 pt-4">
                    <p className="font-display text-sm font-bold">
                      {item.authorName}
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      {item.authorRole} · {item.company}
                    </p>
                  </footer>
                </blockquote>
              </StaggerCard>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* 9. Contact CTA */}
      <CtaBanner />
    </div>
  );
}
