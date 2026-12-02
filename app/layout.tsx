import type { Metadata } from "next"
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
    default: "Rota do Estágio — roadmaps para conseguir seu estágio",
    template: "%s · Rota do Estágio",
  },
  description:
    "Roadmaps interativos para estudantes de Sistemas de Informação, Nutrição, Direito, Logística e Pedagogia conseguirem estágio.",
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col">
        <SiteHeader />
        <div className="flex-1">{children}</div>
        <footer className="border-t py-8 text-center text-sm text-muted-foreground">
          <div className="mx-auto max-w-6xl px-4">
            Inspirado no formato do{" "}
            <a
              href="https://roadmap.sh"
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-4 hover:text-foreground"
            >
              roadmap.sh
            </a>
            . Conteúdo baseado em pesquisa de vagas, legislação e manuais de estágio — confira sempre o regulamento da
            sua faculdade.
          </div>
        </footer>
      </body>
    </html>
  )
}
