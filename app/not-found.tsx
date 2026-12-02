import Link from "next/link"

import { buttonVariants } from "@/components/ui/button"

export default function NotFound() {
  return (
    <main className="mx-auto flex max-w-xl flex-col items-center px-4 py-24 text-center">
      <p className="text-sm font-medium text-muted-foreground">404</p>
      <h1 className="mt-2 text-3xl font-bold tracking-tight">Roadmap não encontrado</h1>
      <p className="mt-3 text-muted-foreground">Esse curso ainda não tem um roadmap. Veja os disponíveis na página inicial.</p>
      <Link href="/" className={buttonVariants({ className: "mt-6" })}>
        Ver cursos
      </Link>
    </main>
  )
}
