import type { AccentTheme } from "./types";

export interface AccentStyle {
  badge: string;
  borderHover: string;
  iconBg: string;
  iconText: string;
  glow: string;
  dot: string;
  pill: string;
  gradientBar: string;
}

export const ACCENT_STYLES: Record<AccentTheme, AccentStyle> = {
  amber: {
    badge:
      "bg-amber-500/12 text-amber-700 dark:text-amber-300 border-amber-500/25",
    borderHover: "hover:border-amber-500/45",
    iconBg: "bg-amber-500/15 border-amber-500/30",
    iconText: "text-amber-600 dark:text-amber-300",
    glow: "from-amber-500/20 via-orange-500/10 to-transparent",
    dot: "bg-amber-400",
    pill: "bg-amber-500/10 text-amber-700 dark:text-amber-200 border-amber-500/20",
    gradientBar: "from-amber-400 to-orange-500",
  },
  indigo: {
    badge:
      "bg-indigo-500/12 text-indigo-700 dark:text-indigo-300 border-indigo-500/25",
    borderHover: "hover:border-indigo-500/45",
    iconBg: "bg-indigo-500/15 border-indigo-500/30",
    iconText: "text-indigo-600 dark:text-indigo-300",
    glow: "from-indigo-500/20 via-violet-500/10 to-transparent",
    dot: "bg-indigo-400",
    pill: "bg-indigo-500/10 text-indigo-700 dark:text-indigo-200 border-indigo-500/20",
    gradientBar: "from-indigo-400 to-violet-500",
  },
  cyan: {
    badge:
      "bg-cyan-500/12 text-cyan-700 dark:text-cyan-300 border-cyan-500/25",
    borderHover: "hover:border-cyan-500/45",
    iconBg: "bg-cyan-500/15 border-cyan-500/30",
    iconText: "text-cyan-600 dark:text-cyan-300",
    glow: "from-cyan-500/20 via-sky-500/10 to-transparent",
    dot: "bg-cyan-400",
    pill: "bg-cyan-500/10 text-cyan-700 dark:text-cyan-200 border-cyan-500/20",
    gradientBar: "from-cyan-400 to-sky-500",
  },
  emerald: {
    badge:
      "bg-emerald-500/12 text-emerald-700 dark:text-emerald-300 border-emerald-500/25",
    borderHover: "hover:border-emerald-500/45",
    iconBg: "bg-emerald-500/15 border-emerald-500/30",
    iconText: "text-emerald-600 dark:text-emerald-300",
    glow: "from-emerald-500/20 via-teal-500/10 to-transparent",
    dot: "bg-emerald-400",
    pill: "bg-emerald-500/10 text-emerald-700 dark:text-emerald-200 border-emerald-500/20",
    gradientBar: "from-emerald-400 to-teal-500",
  },
  rose: {
    badge:
      "bg-rose-500/12 text-rose-700 dark:text-rose-300 border-rose-500/25",
    borderHover: "hover:border-rose-500/45",
    iconBg: "bg-rose-500/15 border-rose-500/30",
    iconText: "text-rose-600 dark:text-rose-300",
    glow: "from-rose-500/20 via-fuchsia-500/10 to-transparent",
    dot: "bg-rose-400",
    pill: "bg-rose-500/10 text-rose-700 dark:text-rose-200 border-rose-500/20",
    gradientBar: "from-rose-400 to-fuchsia-500",
  },
};
