"use client"

import { useRef } from "react"
import { useGSAP } from "@gsap/react"
import { ArrowUpRight } from "lucide-react"

import { SectionHeading } from "@/components/sections/section-heading"
import { Card, CardContent } from "@/components/ui/card"
import { experiences } from "@/data/portfolio"
import { gsap, registerGsap } from "@/lib/gsap"

export function Experience() {
  const root = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      registerGsap()

      const mm = gsap.matchMedia()

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const lineTween = gsap.fromTo(
          ".timeline-line-fill",
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: {
              trigger: root.current,
              start: "top 70%",
              end: "bottom 75%",
              scrub: true,
            },
          }
        )

        const itemTween = gsap.from(".timeline-item", {
          y: 32,
          autoAlpha: 0,
          duration: 0.7,
          stagger: 0.14,
          ease: "power3.out",
          scrollTrigger: {
            trigger: root.current,
            start: "top 72%",
            once: true,
          },
        })

        return () => {
          lineTween.scrollTrigger?.kill()
          lineTween.kill()
          itemTween.scrollTrigger?.kill()
          itemTween.kill()
        }
      })

      return () => mm.revert()
    },
    { scope: root }
  )

  return (
    <section ref={root} id="experience" className="section-pad scroll-mt-24">
      <div className="page-shell">
        <SectionHeading
          eyebrow="04 / Experience"
          title="Where the work happened."
          description="Team-based product work and focused research, with an emphasis on interfaces that match real responsibilities."
        />

        <div className="relative mt-10 pl-10 md:pl-14">
          <div className="absolute bottom-0 left-[7px] top-2 w-px bg-border md:left-[11px]" aria-hidden="true">
            <div className="timeline-line-fill h-full w-full origin-top scale-y-100 bg-primary" />
          </div>

          <ol className="flex flex-col gap-5">
            {experiences.map((experience) => (
              <li key={`${experience.company}-${experience.period}`} className="timeline-item relative">
                <span
                  className="absolute -left-[38px] top-7 grid size-4 place-items-center rounded-full border-2 border-primary bg-background md:-left-[54px] md:size-5"
                  aria-hidden="true"
                >
                  <span className="size-1.5 rounded-full bg-primary" />
                </span>

                <Card className="surface-raised rounded-xl">
                  <CardContent className="flex flex-col gap-6 py-7">
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div>
                        <p className="eyebrow">{experience.company}</p>
                        <h3 className="mt-2 text-xl font-semibold tracking-tight md:text-2xl">
                          {experience.role}
                        </h3>
                      </div>
                      <span className="inline-flex items-center gap-2 rounded-full border border-border px-3 py-1 font-mono text-xs text-muted-foreground">
                        {experience.period}
                        <ArrowUpRight className="size-3.5" aria-hidden="true" />
                      </span>
                    </div>

                    <p className="text-base leading-relaxed text-foreground/90">
                      {experience.description}
                    </p>

                    <ul className="grid gap-3 border-t border-border pt-5 md:grid-cols-3">
                      {experience.highlights.map((highlight) => (
                        <li
                          key={highlight}
                          className="flex gap-3 text-sm leading-relaxed text-muted-foreground"
                        >
                          <span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" aria-hidden="true" />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
