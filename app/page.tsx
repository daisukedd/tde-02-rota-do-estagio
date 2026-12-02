import Link from "next/link"
import { ArrowRight, CalendarClock, Clock, FileSignature, Wallet } from "lucide-react"

import { CourseIcon } from "@/components/course-icon"
import { CourseProgress } from "@/components/course-progress"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { countTopics, roadmaps, topicIds } from "@/lib/roadmaps"
import { accents } from "@/lib/roadmaps/accents"
import { lawResource } from "@/lib/roadmaps/shared"
import { cn } from "@/lib/utils"

const lawFacts = [
  {
    icon: Clock,
    title: "Até 6 horas por dia",
    text: "E no máximo 30 horas por semana no ensino superior.",
  },
  {
    icon: CalendarClock,
    title: "30 dias de recesso",
    text: "Para estágio de 1 ano ou mais. Se houver bolsa, o recesso é pago.",
  },
  {
    icon: Wallet,
    title: "Bolsa e vale-transporte",
    text: "Obrigatórios no estágio não obrigatório. A bolsa média no ensino superior é de R$ 1.468 (NUBE, set/2026).",
  },
  {
    icon: FileSignature,
    title: "Termo de compromisso",
    text: "Assinado por você, pela empresa e pela faculdade. Na mesma empresa, o estágio dura no máximo 2 anos.",
  },
]

const steps = [
  {
    title: "Escolha o curso",
    text: "As etapas seguem a ordem da graduação, do primeiro semestre até o processo seletivo.",
  },
  {
    title: "Abra um tópico",
    text: "Cada um explica o assunto, sugere como praticar e traz links para estudar.",
  },
  {
    title: "Marque o que já fez",
    text: "O progresso fica salvo neste navegador. Não precisa criar conta.",
  },
]

export default function Home() {
  return (
    <>
      <section aria-labelledby="titulo" className="relative overflow-hidden border-b">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,var(--color-muted),transparent_65%)]"
        />
        <div className="relative mx-auto max-w-6xl px-4 py-14 text-center sm:py-24">
          <h1 id="titulo" className="mx-auto max-w-3xl text-4xl font-bold tracking-tight text-balance sm:text-5xl">
            O que fazer, semestre a semestre, para conseguir estágio
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-lg text-pretty text-muted-foreground">
            Escolha seu curso e veja o que estudar, onde procurar vaga e como costuma ser a seleção na sua área.
          </p>
          <ul aria-label="Cursos" className="mx-auto mt-8 flex max-w-4xl flex-wrap justify-center gap-2 sm:mt-10 sm:gap-2.5">
            {roadmaps.map((roadmap) => {
              const accent = accents[roadmap.accent]
              return (
                <li key={roadmap.slug}>
                  <Link
                    href={`/roadmap/${roadmap.slug}`}
                    className="group inline-flex h-10 items-center gap-2 rounded-full border bg-background/90 pr-4 pl-1.5 text-sm font-medium shadow-xs transition-all hover:border-foreground/25 hover:bg-background hover:shadow-sm motion-safe:hover:-translate-y-0.5"
                  >
                    <span aria-hidden className={cn("flex size-7 shrink-0 items-center justify-center rounded-full", accent.solid)}>
                      <CourseIcon icon={roadmap.icon} className="size-3.5" />
                    </span>
                    {roadmap.name}
                  </Link>
                </li>
              )
            })}
          </ul>
        </div>
      </section>

      <section aria-labelledby="cursos" className="mx-auto max-w-6xl px-4 py-14 sm:py-16">
        <h2 id="cursos" className="text-2xl font-semibold tracking-tight">
          Cursos
        </h2>
        <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {roadmaps.map((roadmap) => {
            const accent = accents[roadmap.accent]
            return (
              <li key={roadmap.slug}>
                <Card className="relative isolate h-full transition-all focus-within:ring-2 focus-within:ring-ring hover:shadow-lg motion-safe:hover:-translate-y-1">
                  <div aria-hidden className={cn("absolute inset-x-0 top-0 -z-10 h-24 bg-linear-to-b to-transparent", accent.glow)} />
                  <CardHeader>
                    <span aria-hidden className={cn("mb-2 flex size-11 items-center justify-center rounded-xl", accent.solid)}>
                      <CourseIcon icon={roadmap.icon} className="size-5" />
                    </span>
                    <CardTitle className="text-lg font-semibold">
                      <h3>
                        <Link
                          href={`/roadmap/${roadmap.slug}`}
                          className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-none"
                        >
                          {roadmap.name}
                        </Link>
                      </h3>
                    </CardTitle>
                    <CardDescription>{roadmap.tagline}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="sr-only">Onde estagiar:</p>
                    <ul className="flex flex-wrap gap-1.5">
                      {roadmap.whereToIntern.slice(0, 3).map((place) => (
                        <li key={place}>
                          <Badge variant="secondary">{place}</Badge>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                  <CardFooter className="mt-auto flex-col items-stretch gap-3 pt-4 pb-4">
                    <CourseProgress slug={roadmap.slug} topicIds={topicIds(roadmap)} progressClass={accent.progress} />
                    <p className={cn("flex items-center justify-between text-sm font-medium", accent.text)}>
                      {roadmap.stages.length} etapas, {countTopics(roadmap)} tópicos
                      <ArrowRight className="size-4" aria-hidden />
                    </p>
                  </CardFooter>
                </Card>
              </li>
            )
          })}
          <li>
            <Card className="h-full border border-dashed bg-muted/40 ring-0">
              <CardHeader>
                <CardTitle className="text-lg font-semibold">
                  <h3>Como usar</h3>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ol className="space-y-4">
                  {steps.map((step, index) => (
                    <li key={step.title} className="flex gap-3">
                      <span
                        aria-hidden
                        className="flex size-6 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-semibold text-primary-foreground"
                      >
                        {index + 1}
                      </span>
                      <div>
                        <p className="font-medium">{step.title}</p>
                        <p className="text-muted-foreground">{step.text}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </CardContent>
            </Card>
          </li>
        </ul>
      </section>

      <section aria-labelledby="lei" className="border-t bg-muted/30">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:py-16">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 id="lei" className="text-2xl font-semibold tracking-tight">
                O que a Lei do Estágio garante
              </h2>
              <p className="mt-1 text-muted-foreground">Vale para qualquer curso. Leia antes de assinar o contrato.</p>
            </div>
            <a
              href={lawResource.url}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-sm text-sm font-medium underline underline-offset-4"
            >
              Ler a Lei 11.788/2008
              <span className="sr-only"> (abre em nova aba)</span>
            </a>
          </div>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {lawFacts.map((fact) => (
              <li key={fact.title}>
                <Card size="sm" className="h-full">
                  <CardHeader>
                    <fact.icon className="mb-1 size-5 text-muted-foreground" aria-hidden />
                    <CardTitle className="font-semibold">
                      <h3>{fact.title}</h3>
                    </CardTitle>
                    <CardDescription>{fact.text}</CardDescription>
                  </CardHeader>
                </Card>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  )
}
