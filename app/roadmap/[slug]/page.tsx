import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeft, ExternalLink, Lightbulb } from "lucide-react"

import { CourseIcon } from "@/components/course-icon"
import { RoadmapLegend } from "@/components/roadmap/roadmap-legend"
import { RoadmapView } from "@/components/roadmap/roadmap-view"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { countTopics, getRoadmap, roadmaps } from "@/lib/roadmaps"
import { accents } from "@/lib/roadmaps/accents"
import { cn } from "@/lib/utils"

export function generateStaticParams() {
  return roadmaps.map((roadmap) => ({ slug: roadmap.slug }))
}

export async function generateMetadata({ params }: PageProps<"/roadmap/[slug]">): Promise<Metadata> {
  const { slug } = await params
  const roadmap = getRoadmap(slug)
  if (!roadmap) return {}
  return {
    title: `Estágio em ${roadmap.name}`,
    description: roadmap.tagline,
  }
}

export default async function RoadmapPage({ params }: PageProps<"/roadmap/[slug]">) {
  const { slug } = await params
  const roadmap = getRoadmap(slug)
  if (!roadmap) notFound()

  const accent = accents[roadmap.accent]

  return (
    <div className="mx-auto max-w-5xl px-4 pb-20">
      <section aria-labelledby="titulo" className="relative isolate pt-6 pb-8 sm:pt-8 sm:pb-10">
        <div aria-hidden className={cn("pointer-events-none absolute inset-x-0 top-0 -z-10 h-64 bg-linear-to-b to-transparent", accent.glow)} />
        <Link
          href="/"
          className="-ml-1 inline-flex min-h-11 items-center gap-1 rounded-md px-1 text-sm text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="size-4" aria-hidden />
          Todos os cursos
        </Link>
        <div className="mt-4 flex flex-col gap-5 sm:mt-6 sm:flex-row sm:items-start">
          <span aria-hidden className={cn("flex size-14 shrink-0 items-center justify-center rounded-2xl shadow-sm", accent.solid)}>
            <CourseIcon icon={roadmap.icon} className="size-7" />
          </span>
          <div className="min-w-0 space-y-3">
            <p className={cn("text-sm font-medium", accent.text)}>Roadmap de estágio</p>
            <h1 id="titulo" className="text-3xl font-bold tracking-tight text-balance sm:text-4xl">
              {roadmap.name}
            </h1>
            <p className="text-lg text-pretty text-muted-foreground">{roadmap.tagline}</p>
            <p className="max-w-3xl leading-relaxed">{roadmap.description}</p>
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1.5 pt-1">
              <span className="text-sm font-medium">Onde estagiar:</span>
              <ul className="flex flex-wrap gap-1.5">
                {roadmap.whereToIntern.map((place) => (
                  <li key={place}>
                    <Badge variant="secondary">{place}</Badge>
                  </li>
                ))}
              </ul>
            </div>
            <p className="text-sm text-muted-foreground">
              {roadmap.stages.length} etapas, {countTopics(roadmap)} tópicos
            </p>
          </div>
        </div>
      </section>

      <RoadmapLegend accent={roadmap.accent} />

      <section aria-label="Roadmap" className="mt-6">
        <RoadmapView roadmap={roadmap} />
      </section>

      <div className="mt-16 grid gap-5 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="text-base font-semibold">
              <h2 className="flex items-center gap-2">
                <Lightbulb className={cn("size-5", accent.text)} aria-hidden />
                Dicas
              </h2>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-3">
              {roadmap.finalTips.map((tip) => (
                <li key={tip} className="flex gap-2 leading-relaxed">
                  <span aria-hidden className={cn("mt-2 size-1.5 shrink-0 rounded-full", accent.solid)} />
                  {tip}
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="text-base font-semibold">
              <h2>Fontes</h2>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-1">
              {roadmap.sources.map((source) => (
                <li key={source.url}>
                  <a
                    href={source.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-start gap-1.5 rounded-sm py-1 text-muted-foreground hover:text-foreground"
                  >
                    <ExternalLink className="mt-0.5 size-3.5 shrink-0" aria-hidden />
                    <span className="underline-offset-4 group-hover:underline">
                      {source.label}
                      <span className="sr-only"> (abre em nova aba)</span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
