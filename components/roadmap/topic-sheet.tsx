"use client"

import { BookOpen, Briefcase, CheckCircle2, CircleDashed, CircleSlash, ExternalLink, FileText, Landmark, RotateCcw, Wrench } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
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
            <SheetHeader className="gap-2 border-b pr-12">
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="outline">{stageTitle}</Badge>
                <Badge className={accent.solid}>{kindLabels[topic.kind]}</Badge>
              </div>
              <SheetTitle className="text-xl font-semibold">{topic.title}</SheetTitle>
              <SheetDescription className="sr-only">Detalhes do tópico {topic.title}</SheetDescription>
            </SheetHeader>

            <div className="flex-1 space-y-6 overflow-y-auto p-4">
              <p className="leading-relaxed text-foreground/90">{topic.description}</p>

              {topic.actions && topic.actions.length > 0 && (
                <section className="space-y-2">
                  <h3 className="font-medium">Como praticar</h3>
                  <ul className="space-y-2">
                    {topic.actions.map((action) => (
                      <li key={action} className="flex gap-2 text-muted-foreground">
                        <span className={cn("mt-2 size-1.5 shrink-0 rounded-full", accent.solid)} />
                        {action}
                      </li>
                    ))}
                  </ul>
                </section>
              )}

              {topic.resources && topic.resources.length > 0 && (
                <section className="space-y-2">
                  <h3 className="font-medium">Materiais gratuitos e fontes</h3>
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
                            className="group flex items-center gap-3 rounded-lg border p-2.5 transition-colors hover:bg-muted"
                          >
                            <Icon className={cn("size-4 shrink-0", accent.text)} />
                            <span className="flex-1">{resource.label}</span>
                            <span className="text-xs text-muted-foreground">{meta.label}</span>
                            <ExternalLink className="size-3.5 shrink-0 text-muted-foreground group-hover:text-foreground" />
                          </a>
                        </li>
                      )
                    })}
                  </ul>
                </section>
              )}
            </div>

            <Separator />
            <SheetFooter className="gap-3">
              <p className="text-xs text-muted-foreground">Marcar este tópico como</p>
              <div className="grid grid-cols-3 gap-2">
                {statusButtons.map(({ status: value, label, icon: Icon }) => (
                  <Button
                    key={value}
                    variant={status === value ? "default" : "outline"}
                    aria-pressed={status === value}
                    onClick={() => onStatusChange(status === value ? null : value)}
                  >
                    <Icon />
                    {label}
                  </Button>
                ))}
              </div>
              {status && (
                <Button variant="ghost" size="sm" onClick={() => onStatusChange(null)}>
                  <RotateCcw />
                  Limpar marcação
                </Button>
              )}
            </SheetFooter>
          </>
        )}
      </SheetContent>
    </Sheet>
  )
}
