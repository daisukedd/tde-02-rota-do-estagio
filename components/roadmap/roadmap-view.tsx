"use client"

import { useState } from "react"
import { Check, CheckCircle2, ChevronRight, Circle, CircleDashed, CircleSlash, RotateCcw } from "lucide-react"

import { Button } from "@/components/ui/button"
import { summarizeProgress, useRoadmapProgress, type ProgressMap, type TopicStatus } from "@/hooks/use-roadmap-progress"
import { accents, type AccentClasses } from "@/lib/roadmaps/accents"
import type { Roadmap, Stage, Topic, TopicKind } from "@/lib/roadmaps/types"
import { cn } from "@/lib/utils"

import { TopicSheet } from "./topic-sheet"
import { groupTitles, kindClasses } from "./topic-styles"

type Summary = ReturnType<typeof summarizeProgress>
type GroupSide = "left" | "right" | "center"

const kindOrder: TopicKind[] = ["core", "optional", "alternative"]

export function RoadmapView({ roadmap }: { roadmap: Roadmap }) {
  const accent = accents[roadmap.accent]
  const { progress, setStatus, reset } = useRoadmapProgress(roadmap.slug)
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [sheetOpen, setSheetOpen] = useState(false)

  const allIds = roadmap.stages.flatMap((stage) => stage.topics.map((topic) => topic.id))
  const summary = summarizeProgress(progress, allIds)
  const stageSummaries = roadmap.stages.map((stage) =>
    summarizeProgress(
      progress,
      stage.topics.map((topic) => topic.id),
    ),
  )
  const selected = findTopic(roadmap, selectedId)
  const hasProgress = summary.done + summary.doing + summary.skip > 0

  function openTopic(topicId: string) {
    setSelectedId(topicId)
    setSheetOpen(true)
  }

  function toggleDone(topicId: string) {
    setStatus(topicId, progress[topicId] === "done" ? null : "done")
  }

  function handleReset() {
    if (window.confirm("Apagar tudo o que você marcou neste curso?")) reset()
  }

  return (
    <>
      <div className="top-14 z-30 -mx-4 border-y bg-background/95 px-4 pt-3 pb-2 backdrop-blur tall:sticky supports-backdrop-filter:bg-background/80 sm:mx-0 sm:rounded-xl sm:border">
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
          <p className="flex items-baseline gap-1.5">
            <span className="text-lg font-semibold tabular-nums">{summary.percent}%</span>
            <span className="text-sm text-muted-foreground">concluído</span>
          </p>
          <ul className="hidden flex-1 flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted-foreground sm:flex">
            <li className="flex items-center gap-1">
              <CheckCircle2 className="size-3.5 text-emerald-700" aria-hidden />
              {summary.done} de {summary.total - summary.skip}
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
            <Button variant="ghost" size="sm" onClick={handleReset} className="ml-auto">
              <RotateCcw aria-hidden />
              Zerar
            </Button>
          )}
        </div>
        <StageNav stages={roadmap.stages} summaries={stageSummaries} accent={accent} />
      </div>

      <div className="relative mt-10">
        <div aria-hidden className="absolute inset-y-0 left-4 w-0.5 -translate-x-1/2 bg-border md:left-1/2" />
        <ol className="relative space-y-14 md:space-y-16">
          {roadmap.stages.map((stage, index) => (
            <StageBlock
              key={stage.id}
              stage={stage}
              index={index}
              summary={stageSummaries[index]}
              accent={accent}
              progress={progress}
              onSelect={openTopic}
              onToggleDone={toggleDone}
            />
          ))}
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

function stageAnchor(stage: Stage) {
  return `etapa-${stage.id}`
}

function StageNav({ stages, summaries, accent }: { stages: Stage[]; summaries: Summary[]; accent: AccentClasses }) {
  return (
    <nav aria-label="Etapas do roadmap" className="mt-1">
      <ol className="flex gap-1">
        {stages.map((stage, index) => {
          const summary = summaries[index]
          const label = `Etapa ${index + 1}: ${stage.title}, ${summary.done} de ${summary.total - summary.skip} concluídos`
          return (
            <li key={stage.id} className="min-w-0 basis-0" style={{ flexGrow: stage.topics.length }}>
              <a href={`#${stageAnchor(stage)}`} aria-label={label} title={label} className="group flex h-6 items-center rounded-sm">
                <span className="relative h-2 w-full overflow-hidden rounded-full bg-neutral-200 transition-colors group-hover:bg-neutral-300">
                  <span
                    className={cn("absolute inset-y-0 left-0 rounded-full transition-[width] duration-300", accent.solid)}
                    style={{ width: `${summary.percent}%` }}
                  />
                </span>
              </a>
            </li>
          )
        })}
      </ol>
    </nav>
  )
}

function StageBlock({
  stage,
  index,
  summary,
  accent,
  progress,
  onSelect,
  onToggleDone,
}: {
  stage: Stage
  index: number
  summary: Summary
  accent: AccentClasses
  progress: ProgressMap
  onSelect: (topicId: string) => void
  onToggleDone: (topicId: string) => void
}) {
  const groups = kindOrder
    .map((kind) => ({ kind, topics: stage.topics.filter((topic) => topic.kind === kind) }))
    .filter((group) => group.topics.length > 0)
  const left = groups.filter((group) => group.kind === "core")
  const right = groups.filter((group) => group.kind !== "core")
  const split = left.length > 0 && right.length > 0

  const renderGroup = (group: (typeof groups)[number], side: GroupSide) => (
    <TopicGroup
      key={group.kind}
      kind={group.kind}
      topics={group.topics}
      side={side}
      accent={accent}
      progress={progress}
      onSelect={onSelect}
      onToggleDone={onToggleDone}
    />
  )

  return (
    <li id={stageAnchor(stage)} className="relative">
      <StageHeader stage={stage} index={index} summary={summary} accent={accent} />
      <p className="relative mt-3 pl-12 text-sm text-pretty text-muted-foreground md:mx-auto md:max-w-md md:bg-background md:px-3 md:py-1 md:text-center">
        {stage.summary}
      </p>
      {split ? (
        <div className="mt-6 grid gap-4 pl-12 md:grid-cols-2 md:gap-x-16 md:pl-0">
          <div className="space-y-4">{left.map((group) => renderGroup(group, "left"))}</div>
          <div className="space-y-4">{right.map((group) => renderGroup(group, "right"))}</div>
        </div>
      ) : (
        <div className="mt-6 space-y-4 pl-12 md:pl-0">{groups.map((group) => renderGroup(group, "center"))}</div>
      )}
    </li>
  )
}

function StageHeader({ stage, index, summary, accent }: { stage: Stage; index: number; summary: Summary; accent: AccentClasses }) {
  const considered = summary.total - summary.skip
  const complete = considered > 0 && summary.done === considered
  const ring = { index, percent: summary.percent, complete, accent }

  return (
    <div className="relative flex items-center gap-4 md:justify-center">
      <ProgressRing {...ring} className="z-10 size-8 shrink-0 text-xs ring-4 ring-background md:hidden" />
      <div
        className={cn(
          "relative z-10 flex min-w-0 flex-1 items-center gap-3 rounded-2xl border-2 bg-card px-4 py-3 shadow-sm md:max-w-lg md:flex-none md:pr-6",
          accent.border,
        )}
      >
        <ProgressRing {...ring} className="hidden size-11 shrink-0 text-sm md:flex" />
        <div className="min-w-0">
          <h2 className="text-lg leading-snug font-semibold text-balance">
            <span className={cn("block text-xs font-semibold tracking-wide uppercase", accent.text)}>
              Etapa {index + 1} · {stage.period}
            </span>
            {stage.title}
          </h2>
          <p className="mt-0.5 text-xs text-muted-foreground tabular-nums">
            {complete ? "Etapa concluída" : `${summary.done} de ${considered} concluídos`}
          </p>
        </div>
      </div>
    </div>
  )
}

function ProgressRing({
  index,
  percent,
  complete,
  accent,
  className,
}: {
  index: number
  percent: number
  complete: boolean
  accent: AccentClasses
  className?: string
}) {
  const radius = 15.5
  const circumference = 2 * Math.PI * radius

  return (
    <span aria-hidden className={cn("relative flex items-center justify-center rounded-full bg-card", className)}>
      <svg viewBox="0 0 36 36" className="absolute inset-0 size-full -rotate-90">
        <circle cx="18" cy="18" r={radius} fill="none" strokeWidth="3" className="stroke-neutral-200" />
        {percent > 0 && (
          <circle
            cx="18"
            cy="18"
            r={radius}
            fill="none"
            strokeWidth="3"
            strokeLinecap="round"
            stroke="currentColor"
            strokeDasharray={circumference}
            strokeDashoffset={circumference * (1 - percent / 100)}
            className={cn("transition-[stroke-dashoffset] duration-300", accent.text)}
          />
        )}
      </svg>
      {complete ? (
        <Check className={cn("size-1/2", accent.text)} strokeWidth={3} />
      ) : (
        <span className="font-bold tabular-nums">{index + 1}</span>
      )}
    </span>
  )
}

function TopicGroup({
  kind,
  topics,
  side,
  accent,
  progress,
  onSelect,
  onToggleDone,
}: {
  kind: TopicKind
  topics: Topic[]
  side: GroupSide
  accent: AccentClasses
  progress: ProgressMap
  onSelect: (topicId: string) => void
  onToggleDone: (topicId: string) => void
}) {
  const done = topics.filter((topic) => progress[topic.id] === "done").length

  return (
    <div
      className={cn(
        "relative rounded-xl border bg-card p-2 shadow-xs sm:p-3",
        "before:absolute before:top-6 before:-left-8 before:h-0.5 before:w-8 before:bg-border",
        side === "left" && "md:before:-right-8 md:before:left-auto",
        side === "center" && "md:mx-auto md:max-w-3xl md:before:hidden",
      )}
    >
      <div className="mb-2 flex items-center justify-between gap-2 px-1.5 pt-1">
        <h3 className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">{groupTitles[kind]}</h3>
        <span className="text-xs text-muted-foreground tabular-nums">
          <span aria-hidden>
            {done}/{topics.length}
          </span>
          <span className="sr-only">
            {done} de {topics.length} concluídos
          </span>
        </span>
      </div>
      <ul className={cn("grid gap-2", side === "center" && topics.length > 1 && "sm:grid-cols-2")}>
        {topics.map((topic) => (
          <li key={topic.id}>
            <TopicNode
              topic={topic}
              accent={accent}
              status={progress[topic.id]}
              onSelect={() => onSelect(topic.id)}
              onToggleDone={() => onToggleDone(topic.id)}
            />
          </li>
        ))}
      </ul>
    </div>
  )
}

const statusMeta: Record<TopicStatus, { label: string; icon: React.ReactNode }> = {
  done: { label: "concluído", icon: <CheckCircle2 className="size-5 text-emerald-700" aria-hidden /> },
  doing: { label: "em andamento", icon: <CircleDashed className="size-5 text-amber-600" aria-hidden /> },
  skip: { label: "pulado", icon: <CircleSlash className="size-5 text-muted-foreground" aria-hidden /> },
}

function TopicNode({
  topic,
  accent,
  status,
  onSelect,
  onToggleDone,
}: {
  topic: Topic
  accent: AccentClasses
  status: TopicStatus | undefined
  onSelect: () => void
  onToggleDone: () => void
}) {
  return (
    <div
      className={cn(
        "group/node flex min-h-12 items-stretch rounded-lg border-2 transition-all hover:shadow-md motion-safe:hover:-translate-y-0.5",
        kindClasses(topic.kind, accent),
        status === "doing" && "ring-2 ring-amber-600 ring-offset-2 ring-offset-card",
        status === "skip" && "border-neutral-400 bg-muted text-muted-foreground",
      )}
    >
      <button
        type="button"
        onClick={onToggleDone}
        aria-pressed={status === "done"}
        aria-label={`Concluído: ${topic.title}`}
        title={status === "done" ? "Desmarcar" : "Marcar como concluído"}
        className="flex w-11 shrink-0 items-center justify-center rounded-l-md"
      >
        {status ? statusMeta[status].icon : <Circle className="size-5 text-neutral-500" aria-hidden />}
      </button>
      <button
        type="button"
        onClick={onSelect}
        aria-haspopup="dialog"
        className="flex min-w-0 flex-1 items-center gap-2 rounded-r-md py-2.5 pr-3 text-left text-sm font-medium"
      >
        <span className={cn("flex-1", status === "done" && "text-muted-foreground line-through decoration-2")}>
          {topic.title}
          {status && <span className="sr-only">, {statusMeta[status].label}</span>}
        </span>
        <ChevronRight
          aria-hidden
          className="size-4 shrink-0 text-neutral-400 transition-transform group-hover/node:text-foreground motion-safe:group-hover/node:translate-x-0.5"
        />
      </button>
    </div>
  )
}
