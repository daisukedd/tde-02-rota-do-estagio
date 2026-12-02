"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"

import { cn } from "@/lib/utils"

export function SiteNav({ links }: { links: { href: string; label: string }[] }) {
  const pathname = usePathname()

  return (
    <nav
      aria-label="Cursos"
      className="-my-2 flex min-w-0 flex-1 items-center gap-1 overflow-x-auto px-1 py-2 text-sm [scrollbar-width:none] max-lg:[mask-image:linear-gradient(to_right,black_85%,transparent)]"
    >
      {links.map((link) => {
        const active = pathname === link.href
        return (
          <Link
            key={link.href}
            href={link.href}
            aria-current={active ? "page" : undefined}
            className={cn(
              "shrink-0 rounded-md px-3 py-2 transition-colors hover:bg-muted hover:text-foreground",
              active ? "bg-muted font-medium text-foreground" : "text-muted-foreground",
            )}
          >
            {link.label}
          </Link>
        )
      })}
    </nav>
  )
}
