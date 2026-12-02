"use client"

import { Progress } from "@/components/ui/progress"
import { summarizeProgress, useRoadmapProgress } from "@/hooks/use-roadmap-progress"
import { cn } from "@/lib/utils"

export function CourseProgress({ slug, topicIds, progressClass }: { slug: string; topicIds: string[]; progressClass: string }) {
  const { progress } = useRoadmapProgress(slug)
  const summary = summarizeProgress(progress, topicIds)

  if (summary.done + summary.doing === 0) {
    return <p className="text-xs text-muted-foreground">{summary.total} tópicos para explorar</p>
  }

  return (
    <div className="flex items-center gap-3">
      <Progress value={summary.percent} className={cn("flex-1", progressClass)} aria-label="Seu progresso" />
      <span className="text-xs font-medium tabular-nums">{summary.percent}%</span>
    </div>
  )
}
