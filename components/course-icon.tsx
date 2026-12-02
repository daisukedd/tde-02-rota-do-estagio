import {
  Activity,
  Apple,
  Brain,
  Briefcase,
  Calculator,
  Code2,
  GraduationCap,
  HandHeart,
  Scale,
  Sparkles,
  Stethoscope,
  Truck,
  Users,
  type LucideProps,
} from "lucide-react"

import type { CourseIcon as CourseIconKey } from "@/lib/roadmaps/types"

const icons = {
  code: Code2,
  apple: Apple,
  scale: Scale,
  truck: Truck,
  graduation: GraduationCap,
  briefcase: Briefcase,
  calculator: Calculator,
  stethoscope: Stethoscope,
  sparkles: Sparkles,
  activity: Activity,
  users: Users,
  brain: Brain,
  "hand-heart": HandHeart,
} satisfies Record<CourseIconKey, React.ComponentType<LucideProps>>

export function CourseIcon({ icon, ...props }: { icon: CourseIconKey } & LucideProps) {
  const Icon = icons[icon]
  return <Icon aria-hidden {...props} />
}
