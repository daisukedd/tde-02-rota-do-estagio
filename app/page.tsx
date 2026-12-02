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
    title: "Até 6h por dia",
    text: "Limite de 30h semanais para estudantes do ensino superior.",
  },
  {
    icon: CalendarClock,
    title: "30 dias de recesso",
    text: "Para estágios de 1 ano ou mais, remunerado quando há bolsa.",
  },
  {
    icon: Wallet,
    title: "Bolsa + transporte",
    text: "Obrigatórios no estágio não obrigatório. Média nacional da bolsa no superior: R$ 1.468 (NUBE, set/2026).",
  },
  {
    icon: FileSignature,
    title: "Termo de Compromisso",
    text: "Assinado por você, pela empresa e pela faculdade. Máximo de 2 anos na mesma empresa.",
  },
]

const steps = [
  {
    title: "Escolha seu curso",
    text: "Cada roadmap tem etapas organizadas pelo momento do curso em que fazem sentido.",
  },
  {
    title: "Abra os tópicos",
    text: "Cada tópico explica o que é, por que as vagas pedem e traz materiais gratuitos e fontes.",
  },
  {
    title: "Marque seu progresso",
    text: "Concluído, em andamento ou pular. Fica salvo no seu navegador.",
  },
]

export default function Home() {
  return (
    <main>
      <section className="relative overflow-hidden border-b">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,var(--color-muted),transparent_65%)]"
        />
        <div className="relative mx-auto max-w-6xl px-4 py-16 text-center sm:py-24">
          <Badge variant="outline" className="mb-5">
            5 cursos · roadmaps interativos
          </Badge>
          <h1 className="mx-auto max-w-3xl text-4xl font-bold tracking-tight text-balance sm:text-5xl">
            O caminho do primeiro semestre até a vaga de estágio
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-lg text-pretty text-muted-foreground">
            Roadmaps no estilo do roadmap.sh, feitos para estudantes universitários: o que estudar, o que praticar, onde
            procurar vagas e como passar no processo seletivo.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-2">
            {roadmaps.map((roadmap) => (
              <Link
                key={roadmap.slug}
                href={`/roadmap/${roadmap.slug}`}
                className={cn(
                  "inline-flex items-center gap-2 rounded-full border-2 px-4 py-2 text-sm font-medium transition-transform hover:-translate-y-0.5",
                  accents[roadmap.accent].border,
                  accents[roadmap.accent].soft,
                )}
              >
                <CourseIcon icon={roadmap.icon} className={cn("size-4", accents[roadmap.accent].text)} />
                {roadmap.name}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section id="cursos" className="mx-auto max-w-6xl px-4 py-16">
        <h2 className="text-2xl font-semibold tracking-tight">Roadmaps por curso</h2>
        <p className="mt-1 text-muted-foreground">Clique em um curso para abrir o mapa completo.</p>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {roadmaps.map((roadmap) => {
            const accent = accents[roadmap.accent]
            return (
              <Link key={roadmap.slug} href={`/roadmap/${roadmap.slug}`} className="group rounded-xl outline-none focus-visible:ring-3 focus-visible:ring-ring/50">
                <Card className="relative h-full transition-all group-hover:-translate-y-1 group-hover:shadow-lg">
                  <div aria-hidden className={cn("absolute inset-x-0 top-0 h-24 bg-linear-to-b to-transparent", accent.glow)} />
                  <CardHeader className="relative">
                    <span className={cn("mb-2 flex size-11 items-center justify-center rounded-xl", accent.solid)}>
                      <CourseIcon icon={roadmap.icon} className="size-5" />
                    </span>
                    <CardTitle className="text-lg font-semibold">{roadmap.name}</CardTitle>
                    <CardDescription>{roadmap.tagline}</CardDescription>
                  </CardHeader>
                  <CardContent className="relative flex flex-wrap gap-1.5">
                    {roadmap.whereToIntern.slice(0, 3).map((place) => (
                      <Badge key={place} variant="secondary">
                        {place}
                      </Badge>
                    ))}
                  </CardContent>
                  <CardFooter className="relative mt-auto flex-col items-stretch gap-3 border-t pt-4 pb-4">
                    <CourseProgress slug={roadmap.slug} topicIds={topicIds(roadmap)} progressClass={accent.progress} />
                    <span className={cn("flex items-center justify-between text-sm font-medium", accent.text)}>
                      {roadmap.stages.length} etapas · {countTopics(roadmap)} tópicos
                      <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
                    </span>
                  </CardFooter>
                </Card>
              </Link>
            )
          })}
          <Card className="h-full border-dashed bg-muted/40 ring-0">
            <CardHeader>
              <CardTitle className="text-lg font-semibold">Como usar</CardTitle>
            </CardHeader>
            <CardContent>
              <ol className="space-y-4">
                {steps.map((step, index) => (
                  <li key={step.title} className="flex gap-3">
                    <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-semibold text-primary-foreground">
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
        </div>
      </section>

      <section className="border-t bg-muted/30">
        <div className="mx-auto max-w-6xl px-4 py-16">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="text-2xl font-semibold tracking-tight">Lei do Estágio em 30 segundos</h2>
              <p className="mt-1 text-muted-foreground">Vale para todos os cursos. Conheça antes de assinar.</p>
            </div>
            <a
              href={lawResource.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-medium underline underline-offset-4"
            >
              Ler a Lei 11.788/2008
            </a>
          </div>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {lawFacts.map((fact) => (
              <Card key={fact.title} size="sm">
                <CardHeader>
                  <fact.icon className="mb-1 size-5 text-muted-foreground" aria-hidden />
                  <CardTitle className="font-semibold">{fact.title}</CardTitle>
                  <CardDescription>{fact.text}</CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
