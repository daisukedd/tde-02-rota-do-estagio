import Link from "next/link"

import { buttonVariants } from "@/components/ui/button"

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-xl flex-col items-center px-4 py-24 text-center">
      <p className="text-sm font-medium text-muted-foreground">Erro 404</p>
      <h1 className="mt-2 text-3xl font-bold tracking-tight">Página não encontrada</h1>
      <p className="mt-3 text-muted-foreground">Esse curso ainda não tem roadmap. Veja os que já estão prontos.</p>
      <Link href="/" className={buttonVariants({ className: "mt-6" })}>
        Ver cursos
      </Link>
    </div>
  )
}
