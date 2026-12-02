import { Apple, Code2, GraduationCap, Scale, Truck, type LucideProps } from "lucide-react"

import type { CourseIcon as CourseIconKey } from "@/lib/roadmaps/types"

const icons = {
  code: Code2,
  apple: Apple,
  scale: Scale,
  truck: Truck,
  graduation: GraduationCap,
} satisfies Record<CourseIconKey, React.ComponentType<LucideProps>>

export function CourseIcon({ icon, ...props }: { icon: CourseIconKey } & LucideProps) {
  const Icon = icons[icon]
  return <Icon aria-hidden {...props} />
}
