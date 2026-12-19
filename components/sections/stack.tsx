"use client"

import { useRef } from "react"
import { useGSAP } from "@gsap/react"
import {
  SiExpress,
  SiGit,
  SiGithub,
  SiJsonwebtokens,
  SiMongodb,
  SiNextdotjs,
  SiNodedotjs,
  SiPostgresql,
  SiPrisma,
  SiRazorpay,
  SiReact,
  SiRedux,
  SiTailwindcss,
  SiTypescript,
} from "react-icons/si"
import type { IconType } from "react-icons"

import { SectionHeading } from "@/components/sections/section-heading"
import { techStack, type Tech, type TechKey } from "@/data/portfolio"
import { gsap, registerGsap } from "@/lib/gsap"

const techIcons: Record<TechKey, IconType> = {
  react: SiReact,
  nextjs: SiNextdotjs,
  nodejs: SiNodedotjs,
  express: SiExpress,
  postgresql: SiPostgresql,
  prisma: SiPrisma,
  typescript: SiTypescript,
  mongodb: SiMongodb,
  jwt: SiJsonwebtokens,
  razorpay: SiRazorpay,
  redux: SiRedux,
  tailwind: SiTailwindcss,
  git: SiGit,
  github: SiGithub,
}

const dailyDrivers: TechKey[] = [
  "react",
  "nextjs",
  "typescript",
  "nodejs",
  "express",
  "postgresql",
  "prisma",
  "tailwind",
]

function TechCard({ tech, duplicate = false }: { tech: Tech; duplicate?: boolean }) {
  const Icon = techIcons[tech.key]

  return (
    <li
      className="tech-card surface-raised flex min-w-40 shrink-0 items-center gap-3 rounded-xl border border-border px-4 py-3 transition-colors duration-300 hover:border-primary focus-visible:border-primary md:min-w-45"
      tabIndex={duplicate ? -1 : 0}
      aria-hidden={duplicate ? true : undefined}
      aria-label={duplicate ? undefined : `${tech.name} in my stack`}
    >
      <Icon
        className="size-5 shrink-0 text-primary"
        aria-hidden="true"
      />
      <span className="text-sm font-medium tracking-tight">{tech.name}</span>
    </li>
  )
}

export function Stack() {
  const root = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      registerGsap()

      const mm = gsap.matchMedia()

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const reveal = gsap.from(".stack-reveal", {
          y: 24,
          autoAlpha: 0,
          duration: 0.7,
          stagger: 0.08,
          ease: "power3.out",
          scrollTrigger: {
            trigger: root.current,
            start: "top 75%",
            once: true,
          },
        })

        return () => reveal.kill()
      })

      mm.add(
        "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
        () => {
          const cards = [...root.current!.querySelectorAll<HTMLElement>(".tech-card")]
          const cleanups: Array<() => void> = []

          cards.forEach((card) => {
            gsap.set(card, { transformPerspective: 700, transformStyle: "preserve-3d" })

            const rotateX = gsap.quickTo(card, "rotationX", { duration: 0.35, ease: "power3" })
            const rotateY = gsap.quickTo(card, "rotationY", { duration: 0.35, ease: "power3" })
            const lift = gsap.quickTo(card, "y", { duration: 0.35, ease: "power3" })

            const onMove = (event: PointerEvent) => {
              const rect = card.getBoundingClientRect()
              const nx = (event.clientX - rect.left) / rect.width - 0.5
              const ny = (event.clientY - rect.top) / rect.height - 0.5
              rotateX(-ny * 12)
              rotateY(nx * 12)
              lift(-4)
            }

            const onLeave = () => {
              rotateX(0)
              rotateY(0)
              lift(0)
            }

            card.addEventListener("pointermove", onMove)
            card.addEventListener("pointerleave", onLeave)

            cleanups.push(() => {
              card.removeEventListener("pointermove", onMove)
              card.removeEventListener("pointerleave", onLeave)
              gsap.set(card, { rotationX: 0, rotationY: 0, y: 0 })
            })
          })

          return () => cleanups.forEach((cleanup) => cleanup())
        }
      )

      return () => mm.revert()
    },
    { scope: root }
  )

  return (
    <section ref={root} id="stack" className="section-pad scroll-mt-24 overflow-hidden pb-8 md:pb-10">
      <div className="page-shell">
        <SectionHeading
          eyebrow="02 / Stack"
          title="Tools chosen for the job."
          description="A working set across interfaces, APIs, data, and payments — with real logos and no decorative noise."
        />
      </div>

      <div className="stack-reveal marquee mt-8 border-y border-border py-4" aria-label="Technologies I use">
        <div className="marquee-track gap-3 px-3">
          {[...techStack, ...techStack].map((tech, index) => (
            <TechCard key={`${tech.key}-${index}`} tech={tech} duplicate={index >= techStack.length} />
          ))}
        </div>
      </div>

      <div className="page-shell mt-8">
        <div className="stack-reveal flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="eyebrow">Daily drivers</p>
            <p className="mt-1 text-sm text-muted-foreground">
              The tools I reach for first on most builds.
            </p>
          </div>
          <p className="font-mono text-xs text-muted-foreground">
            Hover or focus a tile for depth
          </p>
        </div>

        <ul className="mt-4 grid grid-cols-2 gap-3 md:grid-cols-4">
          {dailyDrivers.map((key) => {
            const tech = techStack.find((item) => item.key === key)
            return tech ? <TechCard key={key} tech={tech} /> : null
          })}
        </ul>
      </div>
    </section>
  )
}
