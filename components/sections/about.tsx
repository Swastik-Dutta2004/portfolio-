"use client"

import { useRef } from "react"
import { useGSAP } from "@gsap/react"

import { SectionHeading } from "@/components/sections/section-heading"
import { Card, CardContent } from "@/components/ui/card"
import { about, type Stat } from "@/data/portfolio"
import { gsap, registerGsap, ScrollTrigger } from "@/lib/gsap"

function StatCounter({ stat }: { stat: Stat }) {
  const ref = useRef<HTMLParagraphElement>(null)
  const format = (value: number) =>
    `${value.toFixed(stat.decimals ?? 0)}${stat.suffix ?? ""}`

  useGSAP(
    () => {
      registerGsap()
      const node = ref.current
      if (!node) return

      const mm = gsap.matchMedia()

      mm.add("(prefers-reduced-motion: reduce)", () => {
        node.textContent = format(stat.value)
      })

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const proxy = { value: 0 }
        node.textContent = format(0)

        const tween = gsap.to(proxy, {
          value: stat.value,
          duration: 1.5,
          ease: "power2.out",
          paused: true,
          onUpdate: () => {
            node.textContent = format(proxy.value)
          },
        })

        const trigger = ScrollTrigger.create({
          trigger: node,
          start: "top 85%",
          once: true,
          onEnter: () => tween.play(),
        })

        return () => {
          tween.kill()
          trigger.kill()
        }
      })

      return () => mm.revert()
    },
    { scope: ref }
  )

  return (
    <Card className="about-reveal surface-raised rounded-xl">
      <CardContent className="flex flex-col gap-2">
        <p
          ref={ref}
          className="font-heading text-4xl font-semibold tracking-tight text-primary md:text-5xl"
          aria-label={`${stat.value}${stat.suffix ?? ""} ${stat.label}`}
        >
          {format(0)}
        </p>
        <p className="text-sm leading-snug text-muted-foreground">{stat.label}</p>
      </CardContent>
    </Card>
  )
}

export function About() {
  const root = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      registerGsap()

      const mm = gsap.matchMedia()

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tween = gsap.from(".about-reveal", {
          y: 28,
          autoAlpha: 0,
          duration: 0.7,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: root.current,
            start: "top 75%",
            once: true,
          },
        })
        return () => tween.kill()
      })

      return () => mm.revert()
    },
    { scope: root }
  )

  return (
    <section ref={root} id="about" className="section-pad scroll-mt-24">
      <div className="page-shell">
        <SectionHeading
          eyebrow="01 / About"
          title="Built for the details that matter."
          description="A short version of the work, the education behind it, and the numbers that keep me honest."
        />

        <div className="mt-8 grid gap-4 lg:grid-cols-[1.35fr_0.65fr]">
          <Card className="about-reveal surface-raised rounded-xl">
            <CardContent className="flex flex-col gap-5">
              <p className="eyebrow">Profile</p>
              <p className="text-lg leading-relaxed text-foreground/90 md:text-xl">
                {about.bio}
              </p>
            </CardContent>
          </Card>

          <Card className="about-reveal surface-raised rounded-xl">
            <CardContent className="flex h-full flex-col justify-between gap-6">
              <div>
                <p className="eyebrow">Education</p>
                <h3 className="mt-3 text-xl font-semibold tracking-tight">
                  {about.education.degree}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {about.education.school}
                </p>
              </div>
              <div className="flex items-center gap-4 border-t border-border pt-4 font-mono text-xs text-muted-foreground">
                <span>{about.education.year}</span>
                <span className="size-1 rounded-full bg-primary" />
                <span>{about.education.score}</span>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {about.stats.map((stat) => (
            <StatCounter key={stat.label} stat={stat} />
          ))}
        </div>
      </div>
    </section>
  )
}
