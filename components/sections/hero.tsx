"use client"

import { useRef, useState } from "react"
import { useGSAP } from "@gsap/react"
import { ArrowRight, Mail } from "lucide-react"
import { FaLinkedinIn } from "react-icons/fa6"
import { SiGithub } from "react-icons/si"

import { MagneticLink } from "@/components/magnetic-link"
import { buttonVariants } from "@/components/ui/button"
import { hero, site } from "@/data/portfolio"
import { gsap, registerGsap } from "@/lib/gsap"

function SplitHeading({ words }: { words: string[] }) {
  return (
    <h1
      className="font-heading text-[clamp(2.2rem,6.8vw,4.5rem)] font-bold leading-[0.92] tracking-[-0.04em]"
      aria-label={words.join(" ")}
    >
      {words.map((word) => (
        <span key={word} className="block overflow-hidden pb-[0.06em]" aria-hidden="true">
          {word.split("").map((char, index) => (
            <span key={`${word}-${index}`} className="hero-char inline-block">
              {char}
            </span>
          ))}
        </span>
      ))}
    </h1>
  )
}

export function Hero() {
  const root = useRef<HTMLElement>(null)
  const [introDone, setIntroDone] = useState(false)

  useGSAP(
    () => {
      registerGsap()
      const chars = Array.from(
        root.current?.querySelectorAll<HTMLElement>(".hero-char") ?? []
      )

      const mm = gsap.matchMedia()

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({ defaults: { ease: "power3.out" } })

        tl.to(".preloader-bar", { scaleX: 1, duration: 0.45, ease: "power2.inOut" })
          .to(".preloader", {
            autoAlpha: 0,
            duration: 0.3,
            onComplete: () => setIntroDone(true),
          })
          .to(
            chars,
            { yPercent: 0, autoAlpha: 1, duration: 0.85, stagger: 0.045 },
            "-=0.05"
          )
          .from(
            ".hero-reveal",
            { y: 24, autoAlpha: 0, duration: 0.6, stagger: 0.09 },
            "-=0.45"
          )

        return () => tl.kill()
      })

      mm.add("(prefers-reduced-motion: reduce)", () => {
        setIntroDone(true)
        if (chars) gsap.set(chars, { yPercent: 0, autoAlpha: 1 })
      })

      return () => mm.revert()
    },
    { scope: root }
  )

  useGSAP(
    (_, contextSafe) => {
      registerGsap()
      if (!contextSafe) return
      const safe = contextSafe

      const mm = gsap.matchMedia()

      mm.add(
        "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
        () => {
          const section = root.current
          if (!section) return

          const shapes = [...section.querySelectorAll<HTMLElement>(".hero-shape")]
          const setters = shapes.map((shape) => ({
            depth: Number(shape.dataset.depth ?? 1),
            x: gsap.quickTo(shape, "x", { duration: 0.8, ease: "power3" }),
            y: gsap.quickTo(shape, "y", { duration: 0.8, ease: "power3" }),
          }))

          const onMove = safe((event: PointerEvent) => {
            const rect = section.getBoundingClientRect()
            const nx = (event.clientX - rect.left) / rect.width - 0.5
            const ny = (event.clientY - rect.top) / rect.height - 0.5
            setters.forEach((setter) => {
              setter.x(nx * 90 * setter.depth)
              setter.y(ny * 70 * setter.depth)
            })
          })

          const onLeave = safe(() => {
            setters.forEach((setter) => {
              setter.x(0)
              setter.y(0)
            })
          })

          section.addEventListener("pointermove", onMove)
          section.addEventListener("pointerleave", onLeave)

          return () => {
            section.removeEventListener("pointermove", onMove)
            section.removeEventListener("pointerleave", onLeave)
            gsap.set(shapes, { x: 0, y: 0 })
          }
        }
      )

      return () => mm.revert()
    },
    { scope: root }
  )

  return (
    <section ref={root} id="top" className="relative overflow-hidden pt-28 md:pt-36">
      {!introDone ? (
        <div className="preloader fixed inset-0 z-[120] grid place-items-center bg-background">
          <div className="w-56 text-center">
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-primary">
              Loading portfolio
            </p>
            <div className="mt-4 h-px w-full bg-border">
              <div className="preloader-bar h-full w-full origin-left scale-x-0 bg-primary" />
            </div>
          </div>
        </div>
      ) : null}

      <div className="hero-shape absolute right-[8%] top-28 size-64 rounded-full border border-primary/25 md:size-96" data-depth="0.4" aria-hidden="true" />
      <div className="hero-shape absolute -left-16 top-1/2 size-48 border border-border md:size-72" data-depth="0.8" aria-hidden="true" />
      <div className="hero-shape absolute bottom-24 right-[28%] size-16 bg-primary/10" data-depth="1.2" aria-hidden="true" />

      <div className="page-shell relative z-10">
        <p className="hero-reveal eyebrow">
          {site.location} · Available for select projects
        </p>

        <div className="mt-4 md:mt-6">
          <SplitHeading words={hero.name} />
        </div>

        <p className="hero-reveal mt-6 font-mono text-sm font-medium uppercase tracking-[0.18em] text-primary md:text-base">
          {site.role}
        </p>

        <p className="hero-reveal mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground md:text-xl">
          {hero.pitch}
        </p>

        <div className="hero-reveal mt-8 flex flex-wrap items-center gap-4">
          <MagneticLink
            href="#projects"
            className={`${buttonVariants({ variant: "default", size: "lg" })} rounded-full`}
          >
            View Projects
            <ArrowRight aria-hidden="true" />
          </MagneticLink>
          <MagneticLink
            href="#contact"
            className={`${buttonVariants({ variant: "outline", size: "lg" })} rounded-full`}
          >
            <Mail aria-hidden="true" />
            Contact
          </MagneticLink>
        </div>

        <div className="hero-reveal mt-7 flex items-center gap-5">
          {site.socials.map((social, index) => {
            const Icon = index === 0 ? SiGithub : FaLinkedinIn
            return (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${social.label}: ${social.handle}`}
                className="inline-flex size-10 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-primary hover:text-primary"
              >
                <Icon className="size-4" aria-hidden="true" />
              </a>
            )
          })}
          <a
            href={`mailto:${site.email}`}
            className="font-mono text-xs text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
          >
            {site.email}
          </a>
        </div>

        <div className="mt-14 flex items-center justify-between border-t border-border py-5 font-mono text-xs text-muted-foreground md:mt-16">
          <span>Built with Next.js, GSAP &amp; shadcn/ui</span>
          <a href="#about" className="hover:text-primary">
            Scroll to explore ↓
          </a>
        </div>
      </div>
    </section>
  )
}
