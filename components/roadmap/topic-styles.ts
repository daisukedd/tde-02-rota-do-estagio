import type { AccentClasses } from "@/lib/roadmaps/accents"
import type { TopicKind } from "@/lib/roadmaps/types"

export const kindLabels: Record<TopicKind, string> = {
  core: "Essencial",
  optional: "Diferencial",
  alternative: "Alternativa",
}

export const kindDescriptions: Record<TopicKind, string> = {
  core: "Aparece com frequência nas vagas. Priorize.",
  optional: "Não é obrigatório, mas destaca você dos outros candidatos.",
  alternative: "Caminhos possíveis: escolha um (ou mais) conforme seu interesse.",
}

export function kindClasses(kind: TopicKind, accent: AccentClasses) {
  if (kind === "core") return `border-solid ${accent.border} ${accent.soft}`
  if (kind === "optional") return "border-dashed border-border bg-card"
  return `border-dotted ${accent.border} bg-card`
}
