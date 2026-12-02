import { CheckCircle2, Circle, CircleDashed, CircleSlash } from "lucide-react"

import { accents } from "@/lib/roadmaps/accents"
import type { AccentKey, TopicKind } from "@/lib/roadmaps/types"
import { cn } from "@/lib/utils"

import { kindClasses, kindDescriptions, kindLabels } from "./topic-styles"

const kinds: TopicKind[] = ["core", "optional", "alternative"]

export function RoadmapLegend({ accent }: { accent: AccentKey }) {
  const classes = accents[accent]
  return (
    <section aria-labelledby="legenda" className="grid gap-5 rounded-xl border bg-card p-4 text-sm sm:grid-cols-2">
      <h2 id="legenda" className="sr-only">
        Legenda
      </h2>
      <div className="space-y-2">
        <h3 className="font-medium">Tipos de tópico</h3>
        <ul className="space-y-2">
          {kinds.map((kind) => (
            <li key={kind} className="flex items-start gap-3">
              <span aria-hidden className={cn("mt-0.5 h-4 w-8 shrink-0 rounded border-2", kindClasses(kind, classes))} />
              <span>
                <span className="font-medium">{kindLabels[kind]}:</span>{" "}
                <span className="text-muted-foreground">{kindDescriptions[kind]}</span>
              </span>
            </li>
          ))}
        </ul>
      </div>
      <div className="space-y-2">
        <h3 className="font-medium">Status</h3>
        <ul className="space-y-2 text-muted-foreground">
          <li className="flex items-center gap-2">
            <Circle className="size-4 shrink-0 text-neutral-500" aria-hidden />
            Pendente
          </li>
          <li className="flex items-center gap-2">
            <CheckCircle2 className="size-4 shrink-0 text-emerald-700" aria-hidden />
            Concluído
          </li>
          <li className="flex items-center gap-2">
            <CircleDashed className="size-4 shrink-0 text-amber-600" aria-hidden />
            Em andamento
          </li>
          <li className="flex items-center gap-2">
            <CircleSlash className="size-4 shrink-0" aria-hidden />
            Pulado, não entra no percentual
          </li>
        </ul>
        <p className="text-xs text-muted-foreground">
          Clique no círculo para marcar como concluído. Clique no nome para ver detalhes, links e os outros status. Fica
          salvo neste navegador.
        </p>
      </div>
    </section>
  )
}
