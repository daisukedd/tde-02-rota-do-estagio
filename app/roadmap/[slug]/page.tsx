import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeft, ExternalLink, Lightbulb, MapPin } from "lucide-react"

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
    title: `Roadmap de estágio — ${roadmap.name}`,
    description: roadmap.tagline,
  }
}

export default async function RoadmapPage({ params }: PageProps<"/roadmap/[slug]">) {
  const { slug } = await params
  const roadmap = getRoadmap(slug)
  if (!roadmap) notFound()

  const accent = accents[roadmap.accent]

  return (
    <main className="mx-auto max-w-5xl px-4 pb-20">
      <section className="relative pt-8 pb-10">
        <div aria-hidden className={cn("pointer-events-none absolute inset-x-0 top-0 -z-10 h-64 bg-linear-to-b to-transparent", accent.glow)} />
        <Link href="/" className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground">
          <ArrowLeft className="size-4" aria-hidden />
          Todos os cursos
        </Link>
        <div className="mt-6 flex flex-col gap-5 sm:flex-row sm:items-start">
          <span className={cn("flex size-14 shrink-0 items-center justify-center rounded-2xl shadow-sm", accent.solid)}>
            <CourseIcon icon={roadmap.icon} className="size-7" />
          </span>
          <div className="space-y-3">
            <p className={cn("text-sm font-medium", accent.text)}>Roadmap de estágio</p>
            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">{roadmap.name}</h1>
            <p className="text-lg text-muted-foreground">{roadmap.tagline}</p>
            <p className="max-w-3xl leading-relaxed">{roadmap.description}</p>
            <div className="flex flex-wrap items-center gap-1.5 pt-1">
              <MapPin className="size-4 text-muted-foreground" aria-label="Onde estagiar" />
              {roadmap.whereToIntern.map((place) => (
                <Badge key={place} variant="secondary">
                  {place}
                </Badge>
              ))}
            </div>
            <p className="text-sm text-muted-foreground">
              {roadmap.stages.length} etapas · {countTopics(roadmap)} tópicos
            </p>
          </div>
        </div>
      </section>

      <RoadmapLegend accent={roadmap.accent} />

      <div className="mt-6">
        <RoadmapView roadmap={roadmap} />
      </div>

      <section className="mt-16 grid gap-5 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 font-semibold">
              <Lightbulb className={cn("size-5", accent.text)} aria-hidden />
              Dicas finais
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-3">
              {roadmap.finalTips.map((tip) => (
                <li key={tip} className="flex gap-2 leading-relaxed">
                  <span className={cn("mt-2 size-1.5 shrink-0 rounded-full", accent.solid)} />
                  {tip}
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="font-semibold">Fontes da pesquisa</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2">
              {roadmap.sources.map((source) => (
                <li key={source.url}>
                  <a
                    href={source.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-start gap-1.5 text-muted-foreground hover:text-foreground"
                  >
                    <ExternalLink className="mt-0.5 size-3.5 shrink-0" aria-hidden />
                    <span className="underline-offset-4 group-hover:underline">{source.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </section>
    </main>
  )
}
