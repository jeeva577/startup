"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Compass, Sparkles } from "lucide-react";
import { Hero3DVisual } from "./hero-3d-visual";

export function HomeHero({
  headline,
  subheadline,
  brandTagline,
}: {
  headline: string;
  subheadline: string;
  brandTagline: string;
}) {
  return (
    <section className="relative overflow-hidden bg-studio-grid border-b border-slate-200/80 dark:border-white/10">
      {/* Ambient radial lighting */}
      <div className="pointer-events-none absolute -top-40 left-1/4 h-[520px] w-[520px] rounded-full bg-indigo-500/15 blur-[120px]" />
      <div className="pointer-events-none absolute -bottom-32 right-1/4 h-[420px] w-[420px] rounded-full bg-cyan-500/15 blur-[110px]" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-24 lg:py-28">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7 space-y-8 relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="inline-flex items-center gap-2.5 rounded-full border border-indigo-500/30 bg-indigo-500/10 px-4 py-1.5 text-xs font-mono uppercase tracking-widest text-indigo-700 dark:text-cyan-300"
            >
              <Sparkles className="h-3.5 w-3.5" />
              {brandTagline}
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08 }}
              className="font-display text-4xl sm:text-5xl lg:text-[3.75rem] font-bold tracking-tight leading-[1.07] gradient-headline"
            >
              {headline}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.16 }}
              className="max-w-2xl text-base sm:text-lg leading-relaxed text-slate-600 dark:text-slate-300"
            >
              {subheadline}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.24 }}
              className="flex flex-wrap items-center gap-4 pt-2"
            >
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-2xl bg-indigo-600 hover:bg-indigo-500 px-7 py-4 text-sm sm:text-base font-semibold text-white shadow-xl shadow-indigo-500/25 transition-all hover:translate-y-[-2px]"
              >
                Get Started
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/services"
                className="inline-flex items-center gap-2 rounded-2xl border border-slate-300 dark:border-white/15 bg-white/80 dark:bg-white/5 hover:border-indigo-500/50 px-7 py-4 text-sm sm:text-base font-semibold transition-all"
              >
                <Compass className="h-4 w-4 text-indigo-500 dark:text-cyan-300" />
                Explore Our Services
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.35 }}
              className="grid grid-cols-3 gap-4 pt-6 border-t border-slate-200/80 dark:border-white/10 max-w-xl"
            >
              <div>
                <p className="font-display text-lg sm:text-xl font-bold">
                  5 Disciplines
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Unified Under One Studio
                </p>
              </div>
              <div>
                <p className="font-display text-lg sm:text-xl font-bold">
                  6-Stage Process
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Discover to Optimize
                </p>
              </div>
              <div>
                <p className="font-display text-lg sm:text-xl font-bold">
                  AI-Native
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Chatbots & Automation
                </p>
              </div>
            </motion.div>
          </div>

          <div className="lg:col-span-5">
            <Hero3DVisual />
          </div>
        </div>
      </div>
    </section>
  );
}
