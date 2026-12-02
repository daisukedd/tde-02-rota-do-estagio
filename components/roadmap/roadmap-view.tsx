"use client"

import { useState } from "react"
import { CheckCircle2, CircleDashed, CircleSlash, RotateCcw } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { summarizeProgress, useRoadmapProgress, type TopicStatus } from "@/hooks/use-roadmap-progress"
import { accents, type AccentClasses } from "@/lib/roadmaps/accents"
import type { Roadmap, Topic } from "@/lib/roadmaps/types"
import { cn } from "@/lib/utils"

import { TopicSheet } from "./topic-sheet"
import { kindClasses, kindLabels } from "./topic-styles"

export function RoadmapView({ roadmap }: { roadmap: Roadmap }) {
  const accent = accents[roadmap.accent]
  const { progress, setStatus, reset } = useRoadmapProgress(roadmap.slug)
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [sheetOpen, setSheetOpen] = useState(false)

  const allIds = roadmap.stages.flatMap((stage) => stage.topics.map((topic) => topic.id))
  const summary = summarizeProgress(progress, allIds)
  const selected = findTopic(roadmap, selectedId)
  const hasProgress = summary.done + summary.doing + summary.skip > 0

  function openTopic(topicId: string) {
    setSelectedId(topicId)
    setSheetOpen(true)
  }

  function handleReset() {
    if (window.confirm("Apagar tudo o que você marcou neste curso?")) reset()
  }

  return (
    <>
      <div className="top-14 z-30 -mx-4 border-y bg-background/95 px-4 py-3 backdrop-blur tall:sticky supports-backdrop-filter:bg-background/80 sm:mx-0 sm:rounded-xl sm:border">
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
          <div className="flex min-w-40 flex-1 items-center gap-3">
            <span className="text-sm font-semibold tabular-nums" aria-hidden>
              {summary.percent}%
            </span>
            <Progress value={summary.percent} className={cn("flex-1", accent.progress)} aria-label="Progresso no roadmap" />
          </div>
          <ul className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted-foreground">
            <li className="flex items-center gap-1">
              <CheckCircle2 className="size-3.5 text-emerald-700" aria-hidden />
              {summary.done} de {summary.total - summary.skip} concluídos
            </li>
            <li className="flex items-center gap-1">
              <CircleDashed className="size-3.5 text-amber-600" aria-hidden />
              {summary.doing} em andamento
            </li>
            <li className="flex items-center gap-1">
              <CircleSlash className="size-3.5" aria-hidden />
              {summary.skip} {summary.skip === 1 ? "pulado" : "pulados"}
            </li>
          </ul>
          {hasProgress && (
            <Button variant="ghost" size="sm" onClick={handleReset}>
              <RotateCcw aria-hidden />
              Zerar
            </Button>
          )}
        </div>
      </div>

      <div className="relative mt-10">
        <div aria-hidden className="absolute inset-y-0 left-4 w-0.5 -translate-x-1/2 bg-border md:left-1/2" />
        <ol className="relative">
          {roadmap.stages.map((stage, index) => {
            const stageSummary = summarizeProgress(
              progress,
              stage.topics.map((topic) => topic.id),
            )
            return (
              <li key={stage.id} className="relative pb-14 last:pb-4 md:pb-16">
                <div className="relative flex items-start gap-4 md:flex-col md:items-center">
                  <span
                    aria-hidden
                    className={cn(
                      "relative z-10 mt-3 flex size-8 shrink-0 items-center justify-center rounded-full text-sm font-bold ring-4 ring-background md:hidden",
                      accent.solid,
                    )}
                  >
                    {index + 1}
                  </span>
                  <div className={cn("relative z-10 min-w-0 flex-1 rounded-xl px-5 py-3 shadow-sm md:max-w-md md:flex-none md:text-center", accent.solid)}>
                    <h2 className="text-lg leading-snug font-semibold">
                      <span className="block text-xs font-medium tracking-wide text-white/90 uppercase">
                        Etapa {index + 1} · {stage.period}
                      </span>
                      {stage.title}
                    </h2>
                    <p className="mt-0.5 text-xs text-white/90 tabular-nums">
                      {stageSummary.done} de {stageSummary.total - stageSummary.skip} concluídos
                    </p>
                  </div>
                </div>
                <p className="relative z-10 mt-3 pl-12 text-sm text-muted-foreground md:mx-auto md:max-w-md md:bg-background md:px-3 md:py-1 md:text-center">
                  {stage.summary}
                </p>

                <ul className="mt-6 grid gap-3 pl-12 md:grid-cols-2 md:gap-x-16 md:pl-0">
                  {stage.topics.map((topic) => (
                    <li
                      key={topic.id}
                      className="relative before:absolute before:top-1/2 before:-left-8 before:h-0.5 before:w-8 before:bg-border md:odd:before:-right-8 md:odd:before:left-auto"
                    >
                      <TopicNode
                        topic={topic}
                        accent={accent}
                        status={progress[topic.id]}
                        onSelect={() => openTopic(topic.id)}
                      />
                    </li>
                  ))}
                </ul>
              </li>
            )
          })}
        </ol>
      </div>

      <TopicSheet
        topic={selected?.topic ?? null}
        stageTitle={selected?.stageTitle ?? ""}
        accent={accent}
        status={selectedId ? progress[selectedId] : undefined}
        open={sheetOpen}
        onOpenChange={setSheetOpen}
        onStatusChange={(status) => selectedId && setStatus(selectedId, status)}
      />
    </>
  )
}

function findTopic(roadmap: Roadmap, topicId: string | null) {
  for (const stage of roadmap.stages) {
    const topic = stage.topics.find((item) => item.id === topicId)
    if (topic) return { topic, stageTitle: stage.title }
  }
  return null
}

const statusMeta: Record<TopicStatus, { label: string; icon: React.ReactNode }> = {
  done: { label: "concluído", icon: <CheckCircle2 className="size-4 shrink-0 text-emerald-700" aria-hidden /> },
  doing: { label: "em andamento", icon: <CircleDashed className="size-4 shrink-0 text-amber-600" aria-hidden /> },
  skip: { label: "pulado", icon: <CircleSlash className="size-4 shrink-0 text-muted-foreground" aria-hidden /> },
}

function TopicNode({
  topic,
  accent,
  status,
  onSelect,
}: {
  topic: Topic
  accent: AccentClasses
  status: TopicStatus | undefined
  onSelect: () => void
}) {
  return (
    <button
      type="button"
      onClick={onSelect}
      aria-haspopup="dialog"
      className={cn(
        "flex min-h-12 w-full items-center gap-3 rounded-lg border-2 px-4 py-3 text-left text-sm font-medium transition-all hover:shadow-md motion-safe:hover:-translate-y-0.5",
        kindClasses(topic.kind, accent),
        status === "doing" && "ring-2 ring-amber-600 ring-offset-2 ring-offset-background",
        status === "skip" && "border-neutral-400 bg-muted text-muted-foreground",
      )}
    >
      <span className={cn("flex-1", status === "done" && "text-muted-foreground line-through decoration-2")}>
        {topic.title}
        <span className="sr-only">
          , {kindLabels[topic.kind].toLowerCase()}
          {status && `, ${statusMeta[status].label}`}
        </span>
      </span>
      {status && statusMeta[status].icon}
    </button>
  )
}
