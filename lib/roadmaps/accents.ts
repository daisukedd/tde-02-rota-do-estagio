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
    solid: "bg-sky-600 text-white dark:bg-sky-500",
    soft: "bg-sky-50 dark:bg-sky-950/40",
    border: "border-sky-300 dark:border-sky-800",
    text: "text-sky-700 dark:text-sky-300",
    glow: "from-sky-500/20",
    progress: "[&_[data-slot=progress-indicator]]:bg-sky-600",
  },
  emerald: {
    solid: "bg-emerald-600 text-white dark:bg-emerald-500",
    soft: "bg-emerald-50 dark:bg-emerald-950/40",
    border: "border-emerald-300 dark:border-emerald-800",
    text: "text-emerald-700 dark:text-emerald-300",
    glow: "from-emerald-500/20",
    progress: "[&_[data-slot=progress-indicator]]:bg-emerald-600",
  },
  violet: {
    solid: "bg-violet-600 text-white dark:bg-violet-500",
    soft: "bg-violet-50 dark:bg-violet-950/40",
    border: "border-violet-300 dark:border-violet-800",
    text: "text-violet-700 dark:text-violet-300",
    glow: "from-violet-500/20",
    progress: "[&_[data-slot=progress-indicator]]:bg-violet-600",
  },
  orange: {
    solid: "bg-orange-600 text-white dark:bg-orange-500",
    soft: "bg-orange-50 dark:bg-orange-950/40",
    border: "border-orange-300 dark:border-orange-800",
    text: "text-orange-700 dark:text-orange-300",
    glow: "from-orange-500/20",
    progress: "[&_[data-slot=progress-indicator]]:bg-orange-600",
  },
  rose: {
    solid: "bg-rose-600 text-white dark:bg-rose-500",
    soft: "bg-rose-50 dark:bg-rose-950/40",
    border: "border-rose-300 dark:border-rose-800",
    text: "text-rose-700 dark:text-rose-300",
    glow: "from-rose-500/20",
    progress: "[&_[data-slot=progress-indicator]]:bg-rose-600",
  },
}
