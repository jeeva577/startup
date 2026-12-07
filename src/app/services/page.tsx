import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CtaBanner } from "@/components/cta-banner";
import { Reveal, StaggerCard, StaggerGrid } from "@/components/motion-primitives";
import { ServiceCard } from "@/components/service-card";
import { readPublicCmsData } from "@/lib/cms";
import { ACCENT_STYLES } from "@/lib/theme-styles";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Our Services",
  description:
    "Explore our five core digital practices: Branding & Brand Design, Website & Software Development, Web & Social Media Management, Product Visualization & Video Production, and Digital Marketing, AI & Automation.",
};

export default async function ServicesPage() {
  const cms = await readPublicCmsData();

  return (
    <div className="flex flex-col">
      <section className="border-b border-slate-200 dark:border-white/10 bg-studio-grid py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
          <Reveal immediate>
            <span className="font-mono text-xs uppercase tracking-widest text-indigo-600 dark:text-cyan-300">
              Studio Capabilities
            </span>
            <h1 className="mt-3 max-w-4xl font-display text-4xl sm:text-5xl font-bold tracking-tight gradient-headline">
              Five integrated disciplines engineered for brand authority and
              scalable growth.
            </h1>
            <p className="mt-4 max-w-3xl text-base sm:text-lg leading-relaxed text-slate-600 dark:text-slate-300">
              Each service category carries its own specialist workflow and
              visual identity—while integrating seamlessly with the rest of your
              digital ecosystem.
            </p>
          </Reveal>

          <div className="flex flex-wrap gap-2.5">
            {cms.services.map((svc) => {
              const accent = ACCENT_STYLES[svc.accentColor];
              return (
                <Link
                  key={svc.id}
                  href={`/services/${svc.slug}`}
                  className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold transition-all hover:scale-[1.02] ${accent.badge}`}
                >
                  <span className={`h-1.5 w-1.5 rounded-full ${accent.dot}`} />
                  {svc.code}: {svc.shortTitle}
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 py-20">
        <StaggerGrid className="grid gap-8 lg:grid-cols-2">
          {cms.services.map((service) => (
            <StaggerCard key={service.id} className="flex">
              <ServiceCard service={service} showAllDeliverables />
            </StaggerCard>
          ))}
        </StaggerGrid>
      </section>

      <CtaBanner
        title="Need a custom multi-service retainer or launch package?"
        subtitle="Combine brand design, custom development, 3D visuals, and AI automation into one coordinated roadmap."
      />
    </div>
  );
}
