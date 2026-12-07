"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, CheckCircle2, Layers, X } from "lucide-react";
import type { PortfolioCategory, PortfolioProject } from "@/lib/types";

const CATEGORIES: Array<"All" | PortfolioCategory> = [
  "All",
  "Branding",
  "Web Development",
  "Social Media",
  "3D Visualization",
  "Digital Marketing",
];

export function PortfolioShowcase({
  projects,
  showFilter = true,
  limit,
}: {
  projects: PortfolioProject[];
  showFilter?: boolean;
  limit?: number;
}) {
  const [selectedCategory, setSelectedCategory] = useState<
    "All" | PortfolioCategory
  >("All");
  const [activeProject, setActiveProject] = useState<PortfolioProject | null>(
    null
  );

  useEffect(() => {
    if (!activeProject) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveProject(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeProject]);

  const filtered =
    selectedCategory === "All"
      ? projects
      : projects.filter((p) => p.category === selectedCategory);

  const visibleProjects = limit ? filtered.slice(0, limit) : filtered;

  return (
    <div className="space-y-8">
      {showFilter && (
        <div
          role="tablist"
          aria-label="Filter portfolio by category"
          className="flex flex-wrap items-center gap-2"
        >
          {CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(category)}
                className={`relative rounded-full px-4 py-2 text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                  active
                    ? "bg-indigo-600 text-white shadow-lg shadow-indigo-500/25"
                    : "border border-slate-200 dark:border-white/10 bg-white/70 dark:bg-white/5 text-slate-600 dark:text-slate-300 hover:border-indigo-500/40"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      )}

      {visibleProjects.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-slate-300 dark:border-white/15 p-12 text-center text-sm text-slate-500 dark:text-slate-400">
          No projects found in this category yet. Add or update projects from the
          Admin CMS.
        </div>
      ) : (
        <motion.div
          layout
          className="grid gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {visibleProjects.map((project) => (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.3 }}
                className="group flex flex-col overflow-hidden rounded-3xl border border-slate-200 dark:border-white/10 bg-white/80 dark:bg-[#0B0E17]/90 backdrop-blur-xl hover:border-indigo-500/40 transition-colors"
              >
                <div className="relative aspect-16/10 w-full overflow-hidden bg-slate-900">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
                  <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2">
                    <span className="rounded-full bg-black/60 backdrop-blur-md border border-white/15 px-3 py-1 text-[11px] font-medium text-white">
                      {project.category}
                    </span>
                    {project.isDemo && (
                      <span className="rounded-full bg-amber-500/90 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-slate-950">
                        Sample / Demo
                      </span>
                    )}
                  </div>
                </div>

                <div className="flex flex-1 flex-col justify-between p-6 space-y-4">
                  <div className="space-y-2">
                    <h3 className="font-display text-lg font-bold tracking-tight">
                      {project.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300 line-clamp-3">
                      {project.summary}
                    </p>
                  </div>

                  <div className="space-y-4 pt-2">
                    <div className="flex flex-wrap gap-1.5">
                      {project.tools.slice(0, 3).map((tool) => (
                        <span
                          key={tool}
                          className="rounded-md bg-slate-100 dark:bg-white/5 px-2 py-0.5 font-mono text-[11px] text-slate-600 dark:text-slate-300"
                        >
                          {tool}
                        </span>
                      ))}
                    </div>

                    <button
                      type="button"
                      onClick={() => setActiveProject(project)}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 dark:border-white/15 bg-slate-50 dark:bg-white/5 hover:bg-indigo-600 hover:text-white hover:border-indigo-600 px-4 py-2.5 text-sm font-semibold transition-all cursor-pointer"
                    >
                      Inspect Case Concept
                      <ArrowUpRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      )}

      {/* Case Study Detail Modal */}
      <AnimatePresence>
        {activeProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.97 }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-labelledby="modal-project-title"
              className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-slate-200 dark:border-white/15 bg-white dark:bg-[#0B0E17] p-6 sm:p-8 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setActiveProject(null)}
                aria-label="Close project details"
                className="absolute top-5 right-5 flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 dark:border-white/15 bg-slate-100 dark:bg-white/10 text-slate-700 dark:text-white cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="space-y-6">
                <div className="flex flex-wrap items-center gap-2 pr-10">
                  <span className="rounded-full bg-indigo-500/15 border border-indigo-500/30 px-3 py-1 text-xs font-semibold text-indigo-600 dark:text-indigo-300">
                    {activeProject.category}
                  </span>
                  {activeProject.isDemo && (
                    <span className="rounded-full bg-amber-500/15 border border-amber-500/30 px-3 py-1 font-mono text-xs font-semibold text-amber-700 dark:text-amber-300">
                      Sample Demo Case — Editable in Admin
                    </span>
                  )}
                </div>

                <h2
                  id="modal-project-title"
                  className="font-display text-2xl sm:text-3xl font-bold"
                >
                  {activeProject.title}
                </h2>

                <div className="relative aspect-16/9 w-full overflow-hidden rounded-2xl border border-slate-200 dark:border-white/10">
                  <Image
                    src={activeProject.image}
                    alt={activeProject.title}
                    fill
                    className="object-cover"
                  />
                </div>

                <div className="grid gap-6 sm:grid-cols-2">
                  <div className="rounded-2xl border border-slate-200 dark:border-white/10 p-5 space-y-2">
                    <h3 className="font-mono text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      The Challenge
                    </h3>
                    <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                      {activeProject.challenge}
                    </p>
                  </div>
                  <div className="rounded-2xl border border-slate-200 dark:border-white/10 p-5 space-y-2">
                    <h3 className="font-mono text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      The Studio Solution
                    </h3>
                    <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                      {activeProject.solution}
                    </p>
                  </div>
                </div>

                <div className="grid gap-6 sm:grid-cols-2">
                  <div className="space-y-3">
                    <h3 className="flex items-center gap-2 text-sm font-semibold">
                      <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                      Key Deliverables
                    </h3>
                    <ul className="space-y-1.5 text-sm text-slate-600 dark:text-slate-300">
                      {activeProject.deliverables.map((d) => (
                        <li key={d} className="flex items-center gap-2">
                          <span className="h-1.5 w-1.5 rounded-full bg-indigo-500" />
                          {d}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="space-y-3">
                    <h3 className="flex items-center gap-2 text-sm font-semibold">
                      <Layers className="h-4 w-4 text-cyan-500" />
                      Stack & Production Tools
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {activeProject.tools.map((t) => (
                        <span
                          key={t}
                          className="rounded-lg border border-slate-200 dark:border-white/10 px-3 py-1 font-mono text-xs"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 dark:border-white/10 pt-5">
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Want a tailored execution like this concept?
                  </p>
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 px-5 py-2.5 text-sm font-semibold text-white transition-colors"
                  >
                    Start a Similar Project
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
