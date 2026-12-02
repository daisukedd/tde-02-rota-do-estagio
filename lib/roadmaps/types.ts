export type TopicKind = "core" | "optional" | "alternative"

export type ResourceType = "oficial" | "curso" | "artigo" | "ferramenta" | "vagas"

export type Resource = {
  label: string
  url: string
  type: ResourceType
}

export type Topic = {
  id: string
  title: string
  kind: TopicKind
  description: string
  actions?: string[]
  resources?: Resource[]
}

export type Stage = {
  id: string
  title: string
  period: string
  summary: string
  topics: Topic[]
}

export type AccentKey =
  | "sky"
  | "emerald"
  | "violet"
  | "orange"
  | "rose"
  | "indigo"
  | "teal"
  | "red"
  | "fuchsia"
  | "cyan"
  | "amber"
  | "purple"
  | "lime"

export type CourseIcon =
  | "code"
  | "apple"
  | "scale"
  | "truck"
  | "graduation"
  | "briefcase"
  | "calculator"
  | "stethoscope"
  | "sparkles"
  | "activity"
  | "users"
  | "brain"
  | "hand-heart"

export type Roadmap = {
  slug: string
  name: string
  tagline: string
  description: string
  icon: CourseIcon
  accent: AccentKey
  whereToIntern: string[]
  stages: Stage[]
  finalTips: string[]
  sources: Resource[]
}
