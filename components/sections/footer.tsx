"use client"

import { ArrowUp } from "lucide-react"
import { useLenis } from "lenis/react"
import { FaLinkedinIn } from "react-icons/fa6"
import { SiGithub } from "react-icons/si"

import { Button } from "@/components/ui/button"
import { site } from "@/data/portfolio"

export function Footer() {
  const lenis = useLenis()

  function backToTop() {
    if (lenis) {
      lenis.scrollTo(0, { duration: 1.2 })
      return
    }
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  return (
    <footer className="border-t border-border">
      <div className="page-shell flex flex-col gap-6 py-8 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-col gap-2">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground">
            {site.name} · {site.role}
          </p>
          <p className="text-sm text-muted-foreground">
            Built with Next.js, GSAP and shadcn/ui. © {new Date().getFullYear()}
          </p>
        </div>

        <div className="flex items-center gap-2">
          {site.socials.map((social, index) => {
            const Icon = index === 0 ? SiGithub : FaLinkedinIn
            return (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                className="inline-flex size-9 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-primary hover:text-primary"
              >
                <Icon className="size-4" aria-hidden="true" />
              </a>
            )
          })}
          <Button
            type="button"
            variant="outline"
            size="icon-sm"
            aria-label="Back to top"
            onClick={backToTop}
            className="rounded-full"
          >
            <ArrowUp aria-hidden="true" />
          </Button>
        </div>
      </div>
    </footer>
  )
}
