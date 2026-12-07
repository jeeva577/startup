"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { PROCESS_STAGES } from "@/lib/default-data";

export function ProcessTimeline({ compact = false }: { compact?: boolean }) {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <div className="space-y-8">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {PROCESS_STAGES.map((stage, idx) => {
          const isActive = idx === activeIndex;
          return (
            <motion.button
              key={stage.step}
              type="button"
              onClick={() => setActiveIndex(idx)}
              whileHover={{ y: -3 }}
              className={`group text-left rounded-3xl border p-6 transition-all cursor-pointer ${
                isActive
                  ? "border-indigo-500/60 bg-indigo-500/10 dark:bg-indigo-500/15 shadow-lg shadow-indigo-500/10"
                  : "border-slate-200 dark:border-white/10 bg-white/75 dark:bg-[#0B0E17]/80 hover:border-indigo-500/35"
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-bold tracking-widest text-indigo-600 dark:text-cyan-300">
                  PHASE {stage.step}
                </span>
                <span
                  className={`h-2.5 w-2.5 rounded-full transition-colors ${
                    isActive
                      ? "bg-cyan-400 shadow-[0_0_12px_#22d3ee]"
                      : "bg-slate-300 dark:bg-white/20"
                  }`}
                />
              </div>
              <h3 className="mt-4 font-display text-xl font-bold">
                {stage.title}
              </h3>
              <p className="mt-1.5 text-sm font-medium text-indigo-700 dark:text-indigo-200">
                {stage.short}
              </p>
              {!compact && (
                <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {stage.description}
                </p>
              )}
              {!compact && (
                <ul className="mt-4 space-y-1.5 border-t border-slate-200/80 dark:border-white/10 pt-4">
                  {stage.outputs.map((out) => (
                    <li
                      key={out}
                      className="flex items-center gap-2 text-xs text-slate-600 dark:text-slate-300"
                    >
                      <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500 shrink-0" />
                      {out}
                    </li>
                  ))}
                </ul>
              )}
            </motion.button>
          );
        })}
      </div>

      {compact && (
        <div className="glass-surface rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <span className="font-mono text-xs uppercase tracking-widest text-indigo-600 dark:text-cyan-300">
              Active Stage · {PROCESS_STAGES[activeIndex].step} —{" "}
              {PROCESS_STAGES[activeIndex].title}
            </span>
            <p className="text-base leading-relaxed text-slate-700 dark:text-slate-200">
              {PROCESS_STAGES[activeIndex].description}
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            {PROCESS_STAGES[activeIndex].outputs.map((out) => (
              <span
                key={out}
                className="rounded-xl border border-indigo-500/25 bg-indigo-500/10 px-3 py-1.5 text-xs font-medium text-indigo-700 dark:text-indigo-200"
              >
                {out}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
