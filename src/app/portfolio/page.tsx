import type { Metadata } from "next";
import { CtaBanner } from "@/components/cta-banner";
import { Reveal } from "@/components/motion-primitives";
import { PortfolioShowcase } from "@/components/portfolio-showcase";
import { readPublicCmsData } from "@/lib/cms";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Portfolio & Our Work",
  description:
    "Browse sample case concepts across Branding, Web Development, Social Media, 3D Visualization, and Digital Marketing.",
};

export default async function PortfolioPage() {
  const cms = await readPublicCmsData();

  return (
    <div className="flex flex-col">
      <section className="border-b border-slate-200 dark:border-white/10 bg-studio-grid py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-5">
          <Reveal immediate>
            <span className="font-mono text-xs uppercase tracking-widest text-indigo-600 dark:text-cyan-300">
              Our Work
            </span>
            <h1 className="mt-3 max-w-4xl font-display text-4xl sm:text-5xl font-bold tracking-tight gradient-headline">
              Curated showcase concepts across brand, web, 3D, and AI growth.
            </h1>
            <p className="mt-4 max-w-2xl text-base sm:text-lg leading-relaxed text-slate-600 dark:text-slate-300">
              Filter by discipline below. All entries are clearly marked as
              sample demo projects and can be updated or replaced anytime via the
              Admin CMS.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <PortfolioShowcase projects={cms.portfolio} showFilter />
      </section>

      <CtaBanner
        title="Have a product or brand ready for launch?"
        subtitle="Tell us what you are building and we will share relevant workflows and a tailored proposal."
      />
    </div>
  );
}
