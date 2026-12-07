"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { ACCENT_STYLES } from "@/lib/theme-styles";
import type { ServiceCategory } from "@/lib/types";
import { ServiceIcon } from "./service-icon";

export function ServiceCard({
  service,
  showAllDeliverables = false,
}: {
  service: ServiceCategory;
  showAllDeliverables?: boolean;
}) {
  const accent = ACCENT_STYLES[service.accentColor];
  const visibleDeliverables = showAllDeliverables
    ? service.deliverables
    : service.deliverables.slice(0, 5);

  return (
    <motion.article
      whileHover={{ y: -5 }}
      transition={{ duration: 0.25, ease: "easeOut" }}
      className={`group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-slate-200 dark:border-white/10 bg-white/80 dark:bg-[#0B0E17]/85 p-7 backdrop-blur-xl transition-colors duration-300 ${accent.borderHover}`}
    >
      {/* Subtle top accent gradient glow */}
      <div
        className={`pointer-events-none absolute -top-24 -right-24 h-56 w-56 rounded-full bg-gradient-to-br ${accent.glow} blur-2xl opacity-60 transition-opacity duration-300 group-hover:opacity-100`}
      />

      <div className="relative z-10 space-y-5">
        <div className="flex items-center justify-between gap-3">
          <span
            className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 font-mono text-[11px] font-semibold tracking-wider ${accent.badge}`}
          >
            <span className={`h-1.5 w-1.5 rounded-full ${accent.dot}`} />
            {service.code}
          </span>
          <span
            className={`flex h-11 w-11 items-center justify-center rounded-2xl border ${accent.iconBg} ${accent.iconText} transition-transform duration-300 group-hover:scale-110`}
          >
            <ServiceIcon name={service.iconName} className="h-5 w-5" />
          </span>
        </div>

        <div className="space-y-2.5">
          <h3 className="font-display text-xl sm:text-2xl font-bold tracking-tight">
            {service.title}
          </h3>
          <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            {service.shortDescription}
          </p>
        </div>

        <div className="flex flex-wrap gap-1.5 pt-1">
          {visibleDeliverables.map((item) => (
            <span
              key={item}
              className={`rounded-lg border px-2.5 py-1 text-xs font-medium ${accent.pill}`}
            >
              {item}
            </span>
          ))}
          {!showAllDeliverables && service.deliverables.length > 5 && (
            <span className="rounded-lg border border-slate-200 dark:border-white/10 px-2.5 py-1 text-xs text-slate-500 dark:text-slate-400">
              +{service.deliverables.length - 5} more
            </span>
          )}
        </div>
      </div>

      <div className="relative z-10 mt-7 flex items-center justify-between border-t border-slate-200/80 dark:border-white/10 pt-5">
        <Link
          href={`/services/${service.slug}`}
          className="inline-flex items-center gap-2 text-sm font-semibold text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-cyan-300 transition-colors"
        >
          View Details
          <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
        </Link>
        <Link
          href={`/contact?service=${encodeURIComponent(service.title)}`}
          className="text-xs font-mono uppercase tracking-wider text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white transition-colors"
        >
          Get Quote
        </Link>
      </div>
    </motion.article>
  );
}
