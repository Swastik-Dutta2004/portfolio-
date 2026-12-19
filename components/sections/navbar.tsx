"use client"

import { useRef, useState } from "react"
import { useGSAP } from "@gsap/react"
import { Download, Menu, X } from "lucide-react"
import Image from "next/image"

import { ThemeToggle } from "@/components/theme-toggle"
import { buttonVariants } from "@/components/ui/button"
import { site } from "@/data/portfolio"
import { gsap, registerGsap, ScrollTrigger } from "@/lib/gsap"

export function Navbar() {
  const root = useRef<HTMLElement>(null)
  const [open, setOpen] = useState(false)

  useGSAP(
    (_, contextSafe) => {
      registerGsap()
      if (!contextSafe) return
      const safe = contextSafe

      const mm = gsap.matchMedia()

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const bar = root.current
        if (!bar) return

        const show = safe(() => {
          gsap.to(bar, { yPercent: 0, duration: 0.3, ease: "power2.out", overwrite: "auto" })
        })
        const hide = safe(() => {
          gsap.to(bar, { yPercent: -110, duration: 0.3, ease: "power2.out", overwrite: "auto" })
        })

        const trigger = ScrollTrigger.create({
          start: 0,
          end: "max",
          onUpdate: (self) => {
            if (open || self.scroll() < 120 || self.direction === -1) show()
            else hide()
          },
        })

        return () => trigger.kill()
      })

      return () => mm.revert()
    },
    { scope: root, dependencies: [open], revertOnUpdate: true }
  )

  const closeMenu = () => setOpen(false)

  return (
    <header
      ref={root}
      className="glass fixed inset-x-0 top-0 z-90 border-b border-border md:h-18"
    >
      <div className="page-shell flex h-16 items-center justify-between gap-4 md:h-18">
        <a href="#top" className="group flex items-center gap-3" onClick={closeMenu}>
          <span className="relative size-10 overflow-hidden rounded-lg border border-border bg-muted">
            <Image
              src="/profile.jpg"
              alt="Swastik Dutta"
              fill
              sizes="40px"
              className="object-cover"
              priority
            />
          </span>
          <span className="hidden text-sm font-semibold tracking-tight sm:block">
            {site.name}
          </span>
        </a>

        <nav aria-label="Main navigation" className="hidden items-center gap-7 md:flex">
          {site.nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <a
            href={site.resumeUrl}
            download
            className={`${buttonVariants({ variant: "default", size: "sm" })} hidden sm:inline-flex`}
          >
            <Download aria-hidden="true" />
            Resume
          </a>
          <button
            type="button"
            className="inline-flex size-9 items-center justify-center rounded-md text-foreground md:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      {open ? (
        <nav
          id="mobile-menu"
          aria-label="Mobile navigation"
          className="glass border-t border-border px-4 py-4 md:hidden"
        >
          <div className="page-shell flex flex-col gap-1">
            {site.nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={closeMenu}
                className="rounded-md px-3 py-2 text-sm text-muted-foreground hover:bg-muted hover:text-foreground"
              >
                {item.label}
              </a>
            ))}
            <a
              href={site.resumeUrl}
              download
              onClick={closeMenu}
              className={`${buttonVariants({ variant: "default", size: "sm" })} mt-3 w-full`}
            >
              <Download aria-hidden="true" />
              Download resume
            </a>
          </div>
        </nav>
      ) : null}
    </header>
  )
}
