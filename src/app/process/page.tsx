import type { Metadata } from "next";
import { CtaBanner } from "@/components/cta-banner";
import { Reveal } from "@/components/motion-primitives";
import { ProcessTimeline } from "@/components/process-timeline";

export const metadata: Metadata = {
  title: "Our Process",
  description:
    "Explore our six-stage digital delivery workflow: Discover, Strategize, Design, Develop, Launch, and Optimize.",
};

export default function ProcessPage() {
  return (
    <div className="flex flex-col">
      <section className="border-b border-slate-200 dark:border-white/10 bg-studio-grid py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-5">
          <Reveal immediate>
            <span className="font-mono text-xs uppercase tracking-widest text-indigo-600 dark:text-cyan-300">
              Our Methodology
            </span>
            <h1 className="mt-3 max-w-3xl font-display text-4xl sm:text-5xl font-bold tracking-tight gradient-headline">
              A structured 6-stage process built for clarity and momentum.
            </h1>
            <p className="mt-4 max-w-2xl text-base sm:text-lg leading-relaxed text-slate-600 dark:text-slate-300">
              Whether we are shaping a brand identity, engineering custom
              software, producing 3D visuals, or automating lead workflows, every
              project follows a disciplined six-step framework.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 py-20">
        <ProcessTimeline />
      </section>

      <CtaBanner
        title="Want to walk through stage one together?"
        subtitle="Book a discovery call or submit your project brief to receive a structured scope and delivery plan."
      />
    </div>
  );
}
