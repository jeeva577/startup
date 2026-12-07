import type { Metadata } from "next";
import { ArrowUpRight, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { ContactForm } from "@/components/contact-form";
import { Reveal } from "@/components/motion-primitives";
import { readPublicCmsData } from "@/lib/cms";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Start a project with our branding, software engineering, 3D production, and AI automation specialists.",
};

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ service?: string }>;
}) {
  const [{ service }, cms] = await Promise.all([
    searchParams,
    readPublicCmsData(),
  ]);

  const serviceOptions = cms.services.map((s) => s.title);
  const cleanWhatsapp =
    cms.site.whatsappNumber.replace(/[^\d]/g, "") || "15550102400";
  const whatsappUrl = `https://wa.me/${cleanWhatsapp}?text=${encodeURIComponent(
    "Hello! I would like to inquire about your agency services."
  )}`;

  return (
    <div className="flex flex-col">
      <section className="border-b border-slate-200 dark:border-white/10 bg-studio-grid py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-4">
          <Reveal immediate>
            <span className="font-mono text-xs uppercase tracking-widest text-indigo-600 dark:text-cyan-300">
              Start a Project
            </span>
            <h1 className="mt-3 max-w-3xl font-display text-4xl sm:text-5xl font-bold tracking-tight gradient-headline">
              Let’s build something remarkable together.
            </h1>
            <p className="mt-4 max-w-2xl text-base sm:text-lg text-slate-600 dark:text-slate-300">
              Complete the brief below or message us directly on WhatsApp for a
              rapid discovery conversation.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <div className="grid gap-10 lg:grid-cols-12 items-start">
          {/* Contact Details Sidebar */}
          <div className="lg:col-span-4 space-y-6">
            <div className="rounded-3xl border border-slate-200 dark:border-white/10 bg-white/80 dark:bg-[#0B0E17] p-7 space-y-6">
              <h2 className="font-display text-xl font-bold">
                Direct Studio Channels
              </h2>

              <div className="space-y-5 text-sm">
                <div className="flex items-start gap-3.5">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-500/15 text-indigo-500 shrink-0">
                    <Mail className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      Business Email (Editable)
                    </p>
                    <a
                      href={`mailto:${cms.site.contactEmail}`}
                      className="font-medium hover:text-indigo-600 dark:hover:text-cyan-300 break-all"
                    >
                      {cms.site.contactEmail}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-500/15 text-cyan-500 shrink-0">
                    <Phone className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      Phone Placeholder
                    </p>
                    <p className="font-medium">{cms.site.contactPhone}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-500 shrink-0">
                    <MapPin className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      Studio Location
                    </p>
                    <p className="font-medium">{cms.site.location}</p>
                  </div>
                </div>
              </div>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-emerald-500 hover:bg-emerald-400 px-5 py-3.5 text-sm font-bold text-slate-950 shadow-lg shadow-emerald-500/20 transition-all"
              >
                <MessageCircle className="h-4 w-4" />
                Chat on WhatsApp
                <ArrowUpRight className="h-4 w-4" />
              </a>

              <div className="border-t border-slate-200 dark:border-white/10 pt-5 space-y-3">
                <p className="font-mono text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Social Channels
                </p>
                <div className="flex flex-wrap gap-2">
                  {cms.site.socialLinks.map((social) => (
                    <a
                      key={social.label}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-lg border border-slate-200 dark:border-white/10 px-3 py-1.5 text-xs font-medium hover:border-indigo-500/40 transition-colors"
                    >
                      {social.label}
                      <ArrowUpRight className="h-3 w-3" />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-8">
            <ContactForm
              serviceOptions={serviceOptions}
              defaultService={service}
            />
          </div>
        </div>
      </section>
    </div>
  );
}
