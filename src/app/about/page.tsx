import type { Metadata } from "next";
import { Compass, Eye, HeartHandshake, Lightbulb, Shield, Target } from "lucide-react";
import { CtaBanner } from "@/components/cta-banner";
import { Reveal, StaggerCard, StaggerGrid } from "@/components/motion-primitives";
import { readPublicCmsData } from "@/lib/cms";
import { ACCENT_STYLES } from "@/lib/theme-styles";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about our digital agency's mission, vision, values, multidisciplinary team, and collaborative engineering approach.",
};

const VALUES = [
  {
    icon: Lightbulb,
    title: "Intentional Creativity",
    description:
      "Every color, motion curve, and layout decision serves clarity, brand recall, and user intent—never decoration for its own sake.",
  },
  {
    icon: Shield,
    title: "Engineering Rigor",
    description:
      "Clean, documented codebases, accessible UI, and resilient APIs ensure your digital products age gracefully.",
  },
  {
    icon: Compass,
    title: "Pragmatic AI Innovation",
    description:
      "We adopt AI and automation where they solve real bottlenecks—faster response times, smarter routing, and sharper campaigns.",
  },
  {
    icon: HeartHandshake,
    title: "Honest Partnership",
    description:
      "Transparent timelines, realistic scopes, and clear communication at every step from initial discovery to post-launch optimization.",
  },
];

export default async function AboutPage() {
  const cms = await readPublicCmsData();

  return (
    <div className="flex flex-col">
      {/* Header */}
      <section className="border-b border-slate-200 dark:border-white/10 bg-studio-grid py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-6">
          <Reveal immediate>
            <span className="font-mono text-xs uppercase tracking-widest text-indigo-600 dark:text-cyan-300">
              About {cms.site.brandName}
            </span>
            <h1 className="mt-3 max-w-4xl font-display text-4xl sm:text-5xl font-bold tracking-tight gradient-headline">
              A multidisciplinary studio built for brands that refuse to blend in.
            </h1>
            <p className="mt-5 max-w-3xl text-base sm:text-lg leading-relaxed text-slate-600 dark:text-slate-300">
              {cms.site.companyIntro}
            </p>
          </Reveal>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 py-20 grid gap-6 md:grid-cols-2">
        <Reveal>
          <div className="h-full rounded-3xl border border-indigo-500/25 bg-indigo-500/5 dark:bg-indigo-500/10 p-8 sm:p-10 space-y-4">
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-indigo-500/15 text-indigo-600 dark:text-indigo-300">
              <Target className="h-5 w-5" />
            </span>
            <h2 className="font-display text-2xl font-bold">Our Mission</h2>
            <p className="text-sm sm:text-base leading-relaxed text-slate-700 dark:text-slate-300">
              {cms.site.mission}
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="h-full rounded-3xl border border-cyan-500/25 bg-cyan-500/5 dark:bg-cyan-500/10 p-8 sm:p-10 space-y-4">
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-cyan-500/15 text-cyan-600 dark:text-cyan-300">
              <Eye className="h-5 w-5" />
            </span>
            <h2 className="font-display text-2xl font-bold">Our Vision</h2>
            <p className="text-sm sm:text-base leading-relaxed text-slate-700 dark:text-slate-300">
              {cms.site.vision}
            </p>
          </div>
        </Reveal>
      </section>

      {/* Approach & Why Businesses Choose Us */}
      <section className="border-y border-slate-200 dark:border-white/10 bg-slate-50/70 dark:bg-[#080B12] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid gap-12 lg:grid-cols-12 items-start">
          <Reveal className="lg:col-span-5 space-y-4">
            <span className="font-mono text-xs uppercase tracking-widest text-indigo-600 dark:text-cyan-300">
              Our Approach
            </span>
            <h2 className="font-display text-3xl font-bold tracking-tight">
              Cohesive systems instead of disconnected deliverables.
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-300">
              {cms.site.approach}
            </p>
            <div className="rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#0B0E17] p-6 space-y-2 mt-4">
              <h3 className="font-display font-bold text-base">
                Why Businesses Choose Us
              </h3>
              <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-300">
                <li>• Single accountable team spanning brand, web, 3D, and AI</li>
                <li>• Custom engineering—never bloated generic templates</li>
                <li>• Built-in growth readiness: SEO, analytics, and automation</li>
                <li>• Editable CMS & clean documentation for full client control</li>
              </ul>
            </div>
          </Reveal>

          <div className="lg:col-span-7 space-y-5">
            <Reveal immediate>
              <span className="font-mono text-xs uppercase tracking-widest text-slate-500 dark:text-slate-400">
                Our Core Values
              </span>
            </Reveal>
            <StaggerGrid className="grid gap-5 sm:grid-cols-2">
              {VALUES.map((v) => {
                const Icon = v.icon;
                return (
                  <StaggerCard key={v.title}>
                    <div className="h-full rounded-3xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#0B0E17] p-6 space-y-3">
                      <Icon className="h-5 w-5 text-indigo-500" />
                      <h3 className="font-display text-lg font-bold">{v.title}</h3>
                      <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                        {v.description}
                      </p>
                    </div>
                  </StaggerCard>
                );
              })}
            </StaggerGrid>
          </div>
        </div>
      </section>

      {/* Studio Metrics & Editable Achievement Slots */}
      <section className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 py-20 space-y-8">
        <Reveal>
          <div className="max-w-2xl space-y-2">
            <span className="font-mono text-xs uppercase tracking-widest text-indigo-600 dark:text-cyan-300">
              Studio Snapshot & Achievements
            </span>
            <h2 className="font-display text-3xl font-bold tracking-tight">
              Factual studio architecture & customizable KPI slots
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              We never fabricate statistics. Structural facts sit alongside
              placeholder KPI cards ready for your verified numbers in Admin.
            </p>
          </div>
        </Reveal>

        <StaggerGrid className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {cms.site.stats.map((stat) => (
            <StaggerCard key={stat.id}>
              <div className="h-full rounded-3xl border border-slate-200 dark:border-white/10 bg-white/80 dark:bg-[#0B0E17] p-6 space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-display text-2xl sm:text-3xl font-bold text-indigo-600 dark:text-cyan-300">
                    {stat.value}
                  </span>
                  {stat.isPlaceholder && (
                    <span className="rounded-full border border-amber-500/30 bg-amber-500/10 px-2 py-0.5 font-mono text-[10px] text-amber-700 dark:text-amber-300">
                      Editable
                    </span>
                  )}
                </div>
                <h3 className="font-semibold text-sm">{stat.label}</h3>
                <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                  {stat.note}
                </p>
              </div>
            </StaggerCard>
          ))}
        </StaggerGrid>
      </section>

      {/* Team Section (Editable Placeholder Profiles) */}
      <section className="border-t border-slate-200 dark:border-white/10 bg-slate-50/70 dark:bg-[#080B12] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          <Reveal immediate>
            <div className="max-w-2xl space-y-2">
              <span className="font-mono text-xs uppercase tracking-widest text-indigo-600 dark:text-cyan-300">
                Leadership & Craft
              </span>
              <h2 className="font-display text-3xl font-bold tracking-tight">
                Studio Team (Editable Profiles)
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                Customize team member names, specialties, and bios anytime from
                the Admin dashboard.
              </p>
            </div>
          </Reveal>

          <StaggerGrid className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {cms.site.team.map((member) => {
              const accent = ACCENT_STYLES[member.accent] ?? ACCENT_STYLES.indigo;
              return (
                <StaggerCard key={member.id}>
                  <article className="h-full rounded-3xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#0B0E17] p-6 space-y-4">
                    <div
                      className={`flex h-14 w-14 items-center justify-center rounded-2xl border font-display text-lg font-bold ${accent.iconBg} ${accent.iconText}`}
                    >
                      {member.initials}
                    </div>
                    <div>
                      <h3 className="font-display text-lg font-bold">
                        {member.name}
                      </h3>
                      <p className="text-xs font-medium text-indigo-600 dark:text-cyan-300 mt-0.5">
                        {member.role}
                      </p>
                    </div>
                    <p className="text-xs font-mono text-slate-500 dark:text-slate-400">
                      {member.specialty}
                    </p>
                    <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                      {member.bio}
                    </p>
                  </article>
                </StaggerCard>
              );
            })}
          </StaggerGrid>
        </div>
      </section>

      <CtaBanner />
    </div>
  );
}
