"use client"

import { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { ChevronDown } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { cn } from "@/lib/utils"

export function SiteNav({ links }: { links: { href: string; label: string }[] }) {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
  const current = links.find((link) => link.href === pathname)

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger render={<Button variant="ghost" className="h-10 gap-1.5 px-3" />}>
        <span>Cursos</span>
        {current && (
          <span className="hidden max-w-48 truncate font-normal text-muted-foreground sm:inline">· {current.label}</span>
        )}
        <ChevronDown aria-hidden className={cn("transition-transform", open && "rotate-180")} />
      </PopoverTrigger>
      <PopoverContent align="start" sideOffset={8} className="w-[min(calc(100vw-2rem),20rem)] p-1.5 sm:w-[30rem]">
        <nav aria-label="Cursos">
          <ul className="grid gap-0.5 sm:grid-cols-2">
            {links.map((link) => {
              const active = link.href === pathname
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    aria-current={active ? "page" : undefined}
                    onClick={() => setOpen(false)}
                    className={cn(
                      "flex min-h-11 items-center rounded-md px-3 text-sm transition-colors hover:bg-muted",
                      active && "bg-muted font-medium",
                    )}
                  >
                    {link.label}
                  </Link>
                </li>
              )
            })}
          </ul>
        </nav>
      </PopoverContent>
    </Popover>
  )
}
