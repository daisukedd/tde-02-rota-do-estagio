import type { AccentClasses } from "@/lib/roadmaps/accents"
import type { TopicKind } from "@/lib/roadmaps/types"

export const kindLabels: Record<TopicKind, string> = {
  core: "Essencial",
  optional: "Diferencial",
  alternative: "Alternativa",
}

export const kindDescriptions: Record<TopicKind, string> = {
  core: "aparece na maioria das vagas. Comece por aqui.",
  optional: "não é exigido, mas ajuda a se destacar.",
  alternative: "caminhos diferentes. Escolha o que combina com você.",
}

export const groupTitles: Record<TopicKind, string> = {
  core: "Essencial",
  optional: "Diferencial",
  alternative: "Escolha um ou mais",
}

export function kindClasses(kind: TopicKind, accent: AccentClasses) {
  if (kind === "core") return `border-solid ${accent.border} ${accent.soft}`
  if (kind === "optional") return "border-dashed border-neutral-500 bg-card"
  return `border-dotted ${accent.border} bg-card`
}
