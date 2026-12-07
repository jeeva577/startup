import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import type { ServiceCategory, SiteContent } from "@/lib/types";

export function Footer({
  site,
  services,
}: {
  site: SiteContent;
  services: ServiceCategory[];
}) {
  return (
    <footer className="border-t border-slate-200 dark:border-white/10 bg-slate-50/80 dark:bg-[#040508]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-indigo-500 to-cyan-400 text-white font-display font-bold text-sm">
                A
              </span>
              <span className="font-display text-base font-bold tracking-wider uppercase">
                {site.brandName}
              </span>
            </Link>
            <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400 max-w-sm">
              {site.brandTagline}. We partner with growth-focused organizations to
              design memorable brands, build custom software, produce 3D visual
              stories, and deploy intelligent AI automation.
            </p>
            <div className="flex flex-wrap gap-2 pt-2">
              {site.socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-200 dark:border-white/10 bg-white dark:bg-white/5 px-3 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-300 hover:border-indigo-500/40 hover:text-indigo-600 dark:hover:text-white transition-colors"
                >
                  {social.label}
                  <ArrowUpRight className="h-3 w-3" />
                </a>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="font-mono text-xs uppercase tracking-widest text-slate-500 dark:text-slate-400">
              Studio
            </h3>
            <ul className="space-y-2.5 text-sm">
              {[
                { href: "/", label: "Home" },
                { href: "/about", label: "About Us" },
                { href: "/services", label: "Our Services" },
                { href: "/portfolio", label: "Portfolio" },
                { href: "/process", label: "Our Process" },
                { href: "/contact", label: "Contact Us" },
                { href: "/admin", label: "Admin CMS" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-slate-600 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-cyan-300 transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="font-mono text-xs uppercase tracking-widest text-slate-500 dark:text-slate-400">
              Capabilities
            </h3>
            <ul className="space-y-2.5 text-sm">
              {services.map((svc) => (
                <li key={svc.id}>
                  <Link
                    href={`/services/${svc.slug}`}
                    className="text-slate-600 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-cyan-300 transition-colors"
                  >
                    {svc.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="font-mono text-xs uppercase tracking-widest text-slate-500 dark:text-slate-400">
              Connect
            </h3>
            <ul className="space-y-3 text-sm text-slate-600 dark:text-slate-300">
              <li className="flex items-start gap-2.5">
                <Mail className="h-4 w-4 mt-0.5 text-indigo-500 shrink-0" />
                <a
                  href={`mailto:${site.contactEmail}`}
                  className="hover:text-indigo-600 dark:hover:text-white break-all"
                >
                  {site.contactEmail}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="h-4 w-4 mt-0.5 text-cyan-500 shrink-0" />
                <span>{site.contactPhone}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 mt-0.5 text-emerald-500 shrink-0" />
                <span>{site.location}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-slate-200 dark:border-white/10 pt-8 text-xs text-slate-500 dark:text-slate-400">
          <p>
            © {new Date().getFullYear()} {site.brandName}. Editable studio template —
            all placeholder details customizable via Admin CMS.
          </p>
          <p className="font-mono">Built with Next.js · Tailwind · Framer Motion</p>
        </div>
      </div>
    </footer>
  );
}
