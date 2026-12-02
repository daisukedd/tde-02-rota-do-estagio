import { CheckCircle2, CircleDashed, CircleSlash } from "lucide-react"

import { accents } from "@/lib/roadmaps/accents"
import type { AccentKey, TopicKind } from "@/lib/roadmaps/types"
import { cn } from "@/lib/utils"

import { kindClasses, kindDescriptions, kindLabels } from "./topic-styles"

const kinds: TopicKind[] = ["core", "optional", "alternative"]

export function RoadmapLegend({ accent }: { accent: AccentKey }) {
  const classes = accents[accent]
  return (
    <div className="grid gap-4 rounded-xl border bg-card p-4 text-sm sm:grid-cols-2">
      <div className="space-y-2">
        <p className="font-medium">Tipos de tópico</p>
        <ul className="space-y-2">
          {kinds.map((kind) => (
            <li key={kind} className="flex items-start gap-3">
              <span className={cn("mt-0.5 h-4 w-8 shrink-0 rounded border-2", kindClasses(kind, classes))} />
              <span>
                <span className="font-medium">{kindLabels[kind]}</span>
                <span className="text-muted-foreground"> — {kindDescriptions[kind]}</span>
              </span>
            </li>
          ))}
        </ul>
      </div>
      <div className="space-y-2">
        <p className="font-medium">Marque seu progresso</p>
        <ul className="space-y-2 text-muted-foreground">
          <li className="flex items-center gap-2">
            <CheckCircle2 className="size-4 text-emerald-600" aria-hidden />
            Concluído
          </li>
          <li className="flex items-center gap-2">
            <CircleDashed className="size-4 text-amber-500" aria-hidden />
            Em andamento
          </li>
          <li className="flex items-center gap-2">
            <CircleSlash className="size-4" aria-hidden />
            Pular (não conta no percentual)
          </li>
        </ul>
        <p className="text-xs text-muted-foreground">
          Clique em um tópico para ver detalhes, ações práticas e materiais. O progresso fica salvo neste navegador.
        </p>
      </div>
    </div>
  )
}
