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
}
