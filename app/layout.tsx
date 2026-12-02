import type { Metadata, Viewport } from "next"
import { Geist, Geist_Mono } from "next/font/google"

import { SiteHeader } from "@/components/site-header"

import "./globals.css"

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
})

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
})

export const metadata: Metadata = {
  title: {
    default: "Rota do Estágio",
    template: "%s | Rota do Estágio",
  },
  description:
    "Roadmaps de estágio para Sistemas de Informação, Nutrição, Direito, Logística e Pedagogia: o que estudar, onde procurar vaga e como funciona a seleção.",
}

export const viewport: Viewport = {
  themeColor: "#ffffff",
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col">
        <a
          href="#conteudo"
          className="sr-only rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50"
        >
          Pular para o conteúdo
        </a>
        <SiteHeader />
        <main id="conteudo" tabIndex={-1} className="flex-1 focus:outline-none">
          {children}
        </main>
        <footer className="border-t py-8 text-sm text-muted-foreground">
          <div className="mx-auto max-w-6xl px-4">
            <p>
              Formato inspirado no{" "}
              <a
                href="https://roadmap.sh"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-foreground underline underline-offset-4"
              >
                roadmap.sh
                <span className="sr-only"> (abre em nova aba)</span>
              </a>
              . As regras de estágio mudam de uma faculdade para outra, então confira sempre o regulamento do seu curso.
            </p>
          </div>
        </footer>
      </body>
    </html>
  )
}
