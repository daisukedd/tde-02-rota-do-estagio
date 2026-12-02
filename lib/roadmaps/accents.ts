import type { AccentKey } from "./types"

export type AccentClasses = {
  solid: string
  soft: string
  border: string
  text: string
  glow: string
  progress: string
}

export const accents: Record<AccentKey, AccentClasses> = {
  sky: {
    solid: "bg-sky-700 text-white",
    soft: "bg-sky-50 dark:bg-sky-950/40",
    border: "border-sky-600 dark:border-sky-400",
    text: "text-sky-700 dark:text-sky-300",
    glow: "from-sky-500/15",
    progress: "[&_[data-slot=progress-indicator]]:bg-sky-700",
  },
  emerald: {
    solid: "bg-emerald-700 text-white",
    soft: "bg-emerald-50 dark:bg-emerald-950/40",
    border: "border-emerald-600 dark:border-emerald-400",
    text: "text-emerald-700 dark:text-emerald-300",
    glow: "from-emerald-500/15",
    progress: "[&_[data-slot=progress-indicator]]:bg-emerald-700",
  },
  violet: {
    solid: "bg-violet-700 text-white",
    soft: "bg-violet-50 dark:bg-violet-950/40",
    border: "border-violet-600 dark:border-violet-400",
    text: "text-violet-700 dark:text-violet-300",
    glow: "from-violet-500/15",
    progress: "[&_[data-slot=progress-indicator]]:bg-violet-700",
  },
  orange: {
    solid: "bg-orange-700 text-white",
    soft: "bg-orange-50 dark:bg-orange-950/40",
    border: "border-orange-600 dark:border-orange-400",
    text: "text-orange-700 dark:text-orange-300",
    glow: "from-orange-500/15",
    progress: "[&_[data-slot=progress-indicator]]:bg-orange-700",
  },
  rose: {
    solid: "bg-rose-700 text-white",
    soft: "bg-rose-50 dark:bg-rose-950/40",
    border: "border-rose-600 dark:border-rose-400",
    text: "text-rose-700 dark:text-rose-300",
    glow: "from-rose-500/15",
    progress: "[&_[data-slot=progress-indicator]]:bg-rose-700",
  },
  indigo: {
    solid: "bg-indigo-700 text-white",
    soft: "bg-indigo-50 dark:bg-indigo-950/40",
    border: "border-indigo-600 dark:border-indigo-400",
    text: "text-indigo-700 dark:text-indigo-300",
    glow: "from-indigo-500/15",
    progress: "[&_[data-slot=progress-indicator]]:bg-indigo-700",
  },
  teal: {
    solid: "bg-teal-700 text-white",
    soft: "bg-teal-50 dark:bg-teal-950/40",
    border: "border-teal-600 dark:border-teal-400",
    text: "text-teal-700 dark:text-teal-300",
    glow: "from-teal-500/15",
    progress: "[&_[data-slot=progress-indicator]]:bg-teal-700",
  },
  red: {
    solid: "bg-red-700 text-white",
    soft: "bg-red-50 dark:bg-red-950/40",
    border: "border-red-600 dark:border-red-400",
    text: "text-red-700 dark:text-red-300",
    glow: "from-red-500/15",
    progress: "[&_[data-slot=progress-indicator]]:bg-red-700",
  },
  fuchsia: {
    solid: "bg-fuchsia-700 text-white",
    soft: "bg-fuchsia-50 dark:bg-fuchsia-950/40",
    border: "border-fuchsia-600 dark:border-fuchsia-400",
    text: "text-fuchsia-700 dark:text-fuchsia-300",
    glow: "from-fuchsia-500/15",
    progress: "[&_[data-slot=progress-indicator]]:bg-fuchsia-700",
  },
  cyan: {
    solid: "bg-cyan-700 text-white",
    soft: "bg-cyan-50 dark:bg-cyan-950/40",
    border: "border-cyan-600 dark:border-cyan-400",
    text: "text-cyan-700 dark:text-cyan-300",
    glow: "from-cyan-500/15",
    progress: "[&_[data-slot=progress-indicator]]:bg-cyan-700",
  },
  amber: {
    solid: "bg-amber-700 text-white",
    soft: "bg-amber-50 dark:bg-amber-950/40",
    border: "border-amber-600 dark:border-amber-400",
    text: "text-amber-700 dark:text-amber-300",
    glow: "from-amber-500/15",
    progress: "[&_[data-slot=progress-indicator]]:bg-amber-700",
  },
  purple: {
    solid: "bg-purple-700 text-white",
    soft: "bg-purple-50 dark:bg-purple-950/40",
    border: "border-purple-600 dark:border-purple-400",
    text: "text-purple-700 dark:text-purple-300",
    glow: "from-purple-500/15",
    progress: "[&_[data-slot=progress-indicator]]:bg-purple-700",
  },
  lime: {
    solid: "bg-lime-700 text-white",
    soft: "bg-lime-50 dark:bg-lime-950/40",
    border: "border-lime-600 dark:border-lime-400",
    text: "text-lime-700 dark:text-lime-300",
    glow: "from-lime-500/15",
    progress: "[&_[data-slot=progress-indicator]]:bg-lime-700",
  },
}
