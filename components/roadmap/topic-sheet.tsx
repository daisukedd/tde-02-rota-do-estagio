"use client"

import { BookOpen, Briefcase, CheckCircle2, CircleDashed, CircleSlash, ExternalLink, FileText, Landmark, Wrench } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetDescription, SheetFooter, SheetHeader, SheetTitle } from "@/components/ui/sheet"
import type { TopicStatus } from "@/hooks/use-roadmap-progress"
import type { AccentClasses } from "@/lib/roadmaps/accents"
import type { ResourceType, Topic } from "@/lib/roadmaps/types"
import { cn } from "@/lib/utils"

import { kindLabels } from "./topic-styles"

const resourceMeta: Record<ResourceType, { label: string; icon: React.ComponentType<{ className?: string }> }> = {
  oficial: { label: "Oficial", icon: Landmark },
  curso: { label: "Curso", icon: BookOpen },
  artigo: { label: "Artigo", icon: FileText },
  ferramenta: { label: "Ferramenta", icon: Wrench },
  vagas: { label: "Vagas", icon: Briefcase },
}

const statusButtons: { status: TopicStatus; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { status: "done", label: "Concluído", icon: CheckCircle2 },
  { status: "doing", label: "Em andamento", icon: CircleDashed },
  { status: "skip", label: "Pular", icon: CircleSlash },
]

type TopicSheetProps = {
  topic: Topic | null
  stageTitle: string
  accent: AccentClasses
  status: TopicStatus | undefined
  open: boolean
  onOpenChange: (open: boolean) => void
  onStatusChange: (status: TopicStatus | null) => void
}

export function TopicSheet({ topic, stageTitle, accent, status, open, onOpenChange, onStatusChange }: TopicSheetProps) {
  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="w-full gap-0 data-[side=right]:sm:max-w-lg">
        {topic && (
          <>
            <SheetHeader className="gap-2 border-b pr-14">
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="outline">{stageTitle}</Badge>
                <Badge className={accent.solid}>{kindLabels[topic.kind]}</Badge>
              </div>
              <SheetTitle className="text-xl font-semibold text-balance">{topic.title}</SheetTitle>
              <SheetDescription className="sr-only">
                Etapa {stageTitle}. Tópico {kindLabels[topic.kind].toLowerCase()}.
              </SheetDescription>
            </SheetHeader>

            <div className="flex-1 space-y-6 overflow-y-auto p-4">
              <p className="text-base leading-relaxed">{topic.description}</p>

              {topic.actions && topic.actions.length > 0 && (
                <section aria-labelledby="como-praticar" className="space-y-2">
                  <h3 id="como-praticar" className="font-semibold">
                    Como praticar
                  </h3>
                  <ul className="space-y-2">
                    {topic.actions.map((action) => (
                      <li key={action} className="flex gap-2 leading-relaxed">
                        <span aria-hidden className={cn("mt-2 size-1.5 shrink-0 rounded-full", accent.solid)} />
                        {action}
                      </li>
                    ))}
                  </ul>
                </section>
              )}

              {topic.resources && topic.resources.length > 0 && (
                <section aria-labelledby="links" className="space-y-2">
                  <h3 id="links" className="font-semibold">
                    Links
                  </h3>
                  <ul className="space-y-1.5">
                    {topic.resources.map((resource) => {
                      const meta = resourceMeta[resource.type]
                      const Icon = meta.icon
                      return (
                        <li key={resource.url}>
                          <a
                            href={resource.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group flex min-h-11 items-center gap-3 rounded-lg border p-2.5 transition-colors hover:bg-muted"
                          >
                            <Icon className={cn("size-4 shrink-0", accent.text)} aria-hidden />
                            <span className="flex-1">
                              {resource.label}
                              <span className="sr-only"> ({meta.label.toLowerCase()}, abre em nova aba)</span>
                            </span>
                            <span aria-hidden className="text-xs text-muted-foreground">
                              {meta.label}
                            </span>
                            <ExternalLink className="size-3.5 shrink-0 text-muted-foreground group-hover:text-foreground" aria-hidden />
                          </a>
                        </li>
                      )
                    })}
                  </ul>
                </section>
              )}
            </div>

            <SheetFooter className="gap-2 border-t">
              <p id="status-label" className="text-xs font-medium text-muted-foreground">
                Status
              </p>
              <div role="group" aria-labelledby="status-label" className="grid grid-cols-1 gap-2 min-[400px]:grid-cols-3">
                {statusButtons.map(({ status: value, label, icon: Icon }) => (
                  <Button
                    key={value}
                    variant={status === value ? "default" : "outline"}
                    aria-pressed={status === value}
                    onClick={() => onStatusChange(status === value ? null : value)}
                    className="h-10"
                  >
                    <Icon aria-hidden />
                    {label}
                  </Button>
                ))}
              </div>
              {status && <p className="text-xs text-muted-foreground">Clique de novo no botão marcado para desmarcar.</p>}
            </SheetFooter>
          </>
        )}
      </SheetContent>
    </Sheet>
  )
}
