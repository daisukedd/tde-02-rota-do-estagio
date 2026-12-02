import Link from "next/link"
import { Map } from "lucide-react"

import { roadmaps } from "@/lib/roadmaps"

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 h-14 border-b bg-background/85 backdrop-blur supports-backdrop-filter:bg-background/70">
      <div className="mx-auto flex h-full max-w-6xl items-center gap-6 px-4">
        <Link href="/" className="flex shrink-0 items-center gap-2 font-semibold">
          <span className="flex size-7 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <Map className="size-4" aria-hidden />
          </span>
          <span className="hidden sm:inline">Rota do Estágio</span>
        </Link>
        <nav aria-label="Roadmaps por curso" className="-mx-1 flex flex-1 items-center gap-1 overflow-x-auto text-sm [scrollbar-width:none]">
          {roadmaps.map((roadmap) => (
            <Link
              key={roadmap.slug}
              href={`/roadmap/${roadmap.slug}`}
              className="shrink-0 rounded-md px-2.5 py-1.5 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            >
              {roadmap.name}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  )
}
