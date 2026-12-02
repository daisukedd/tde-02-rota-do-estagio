import Link from "next/link"
import { Map } from "lucide-react"

import { SiteNav } from "@/components/site-nav"
import { roadmaps } from "@/lib/roadmaps"

export function SiteHeader() {
  return (
    <header className="top-0 z-40 h-14 border-b bg-background/90 backdrop-blur tall:sticky supports-backdrop-filter:bg-background/75">
      <div className="mx-auto flex h-full max-w-6xl items-center gap-4 px-4 sm:gap-6">
        <Link href="/" className="flex shrink-0 items-center gap-2 rounded-md font-semibold">
          <span className="flex size-7 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <Map className="size-4" aria-hidden />
          </span>
          <span className="sr-only sm:not-sr-only">Rota do Estágio</span>
        </Link>
        <SiteNav links={roadmaps.map((roadmap) => ({ href: `/roadmap/${roadmap.slug}`, label: roadmap.name }))} />
      </div>
    </header>
  )
}
