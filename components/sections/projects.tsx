"use client"

import { useRef } from "react"
import { useGSAP } from "@gsap/react"
import Image from "next/image"
import { ArrowUpRight, ExternalLink, Layers3 } from "lucide-react"
import { SiGithub } from "react-icons/si"

import { buttonVariants } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { SectionHeading } from "@/components/sections/section-heading"
import { projects, type Project } from "@/data/portfolio"
import { gsap, registerGsap } from "@/lib/gsap"

function ProjectLinks({ project }: { project: Project }) {
  return (
    <div className="flex flex-wrap gap-3">
      {project.github ? (
        <a
          href={project.github}
          target="_blank"
          rel="noopener noreferrer"
          className={`${buttonVariants({ variant: "outline", size: "sm" })} rounded-full`}
        >
          <SiGithub aria-hidden="true" />
          Source
        </a>
      ) : null}
      {project.live ? (
        <a
          href={project.live}
          target="_blank"
          rel="noopener noreferrer"
          className={`${buttonVariants({ variant: "default", size: "sm" })} rounded-full`}
        >
          <ExternalLink aria-hidden="true" />
          Live demo
        </a>
      ) : null}
    </div>
  )
}

function FeaturedProject({ project, index }: { project: Project; index: number }) {
  return (
    <article className="featured-project surface-raised w-full shrink-0 overflow-hidden rounded-2xl border border-border shadow-sm lg:w-[min(920px,78vw)]">
      <div className="grid h-full md:grid-cols-[1.05fr_0.95fr]">
        <div className="relative min-h-64 overflow-hidden bg-muted md:min-h-full">
          <Image
            src={project.image}
            alt={project.imageAlt}
            width={1200}
            height={760}
            sizes="(max-width: 768px) 100vw, 60vw"
            priority={index === 0}
            className="h-full w-full object-cover object-left-top"
          />
        </div>

        <Card className="h-full rounded-none border-0 bg-transparent py-6 shadow-none ring-0">
          <CardHeader className="gap-3 px-6 md:px-8">
            <div className="flex items-center justify-between gap-4">
              <p className="eyebrow">
                {String(index + 1).padStart(2, "0")} / Featured
              </p>
              <Layers3 className="size-5 text-muted-foreground" aria-hidden="true" />
            </div>
            <CardTitle className="text-2xl tracking-tight md:text-3xl">
              <h3>{project.title}</h3>
            </CardTitle>
            <CardDescription className="text-sm font-medium uppercase tracking-[0.12em]">
              {project.category}
            </CardDescription>
          </CardHeader>

          <CardContent className="flex flex-1 flex-col gap-4 px-6 md:px-8">
            <p className="text-base leading-relaxed text-foreground/90">
              {project.description}
            </p>
            <p className="text-sm leading-relaxed text-muted-foreground">
              {project.detail}
            </p>

            <ul className="flex flex-wrap gap-2" aria-label="Technologies used">
              {project.tech.map((item) => (
                <li key={item}>
                  <Badge variant="secondary" className="rounded-full px-3 py-1">
                    {item}
                  </Badge>
                </li>
              ))}
            </ul>

            <div className="mt-auto pt-2">
              <ProjectLinks project={project} />
            </div>
          </CardContent>
        </Card>
      </div>
    </article>
  )
}

function CompactProject({ project }: { project: Project }) {
  return (
    <Card className="surface-raised flex h-full flex-col overflow-hidden rounded-xl">
      <div className="relative aspect-[16/10] overflow-hidden bg-muted">
        <Image
          src={project.image}
          alt={project.imageAlt}
          width={1200}
          height={760}
          sizes="(max-width: 768px) 100vw, 33vw"
          className="h-full w-full object-cover object-left-top transition-transform duration-500 hover:scale-[1.03]"
        />
      </div>

      <CardHeader className="px-6 pt-5">
        <div className="flex items-start justify-between gap-3">
          <CardTitle className="text-lg tracking-tight">
            <h3>{project.title}</h3>
          </CardTitle>
          {project.todo ? (
            <Badge variant="outline" className="shrink-0 rounded-full">
              Details pending
            </Badge>
          ) : null}
        </div>
        <CardDescription>{project.category}</CardDescription>
      </CardHeader>

      <CardContent className="flex flex-1 flex-col gap-4 px-6 pb-6">
        <p className="text-sm leading-relaxed text-muted-foreground">
          {project.description}
        </p>
        <p className="text-xs leading-relaxed text-muted-foreground/80">
          {project.detail}
        </p>

        <ul className="flex flex-wrap gap-2" aria-label="Technologies used">
          {project.tech.map((item) => (
            <li key={item}>
              <Badge variant="secondary" className="rounded-full">
                {item}
              </Badge>
            </li>
          ))}
        </ul>

        <div className="mt-auto pt-2">
          <ProjectLinks project={project} />
        </div>
      </CardContent>
    </Card>
  )
}

export function Projects() {
  const root = useRef<HTMLDivElement>(null)
  const pinRef = useRef<HTMLDivElement>(null)
  const viewportRef = useRef<HTMLDivElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)

  const featured = projects.filter((project) => project.featured)
  const rest = projects.filter((project) => !project.featured)

  useGSAP(
    () => {
      registerGsap()

      const mm = gsap.matchMedia()

      mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
        const pin = pinRef.current
        const viewport = viewportRef.current
        const track = trackRef.current
        if (!pin || !viewport || !track) return

        const getDistance = () => Math.max(0, track.scrollWidth - viewport.clientWidth)
        if (getDistance() < 40) return

        const tween = gsap.to(track, {
          x: () => -getDistance(),
          ease: "none",
          scrollTrigger: {
            trigger: pin,
            start: "top 80%",
            end: "bottom 20%",
            scrub: 1,
            invalidateOnRefresh: true,
          },
        })

        return () => {
          tween.scrollTrigger?.kill()
          tween.kill()
          gsap.set(track, { clearProps: "transform" })
        }
      })

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const reveal = gsap.from(".project-reveal", {
          y: 28,
          autoAlpha: 0,
          duration: 0.7,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".project-grid-compact",
            start: "top 82%",
            once: true,
          },
        })

        return () => {
          reveal.scrollTrigger?.kill()
          reveal.kill()
        }
      })

      return () => mm.revert()
    },
    { scope: root }
  )

  return (
    <div ref={root} id="projects" className="scroll-mt-20">
      <section ref={pinRef} className="section-pad pt-8 md:pt-10" aria-labelledby="projects-heading">
        <div className="page-shell">
          <SectionHeading
            eyebrow="03 / Projects"
            title="Work that had to hold up."
            description="Two full-stack systems built end to end, followed by prototypes and concepts worth keeping on the record."
          />
          <div id="projects-heading" className="sr-only">
            Featured projects
          </div>
        </div>

        <div ref={viewportRef} className="mt-8 overflow-x-auto overflow-y-hidden lg:overflow-hidden">
          <div
            ref={trackRef}
            className="flex w-max gap-5 px-4 pb-2 md:px-[max(2rem,calc((100vw-1180px)/2))] lg:gap-6"
          >
            {featured.map((project, index) => (
              <FeaturedProject key={project.id} project={project} index={index} />
            ))}
          </div>
        </div>

        <div className="page-shell mt-4 hidden items-center gap-2 font-mono text-xs text-muted-foreground lg:flex">
          <span>Scroll to move through featured work</span>
          <ArrowUpRight className="size-3.5" aria-hidden="true" />
        </div>
      </section>

      <section className="section-pad border-t border-border pt-10 md:pt-12" aria-labelledby="more-projects">
        <div className="page-shell">
          <div className="project-reveal flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="eyebrow">More work</p>
              <h2 id="more-projects" className="mt-2 text-2xl font-semibold tracking-tight md:text-3xl">
                Prototypes &amp; explorations
              </h2>
            </div>
            <p className="font-mono text-xs text-muted-foreground">
              {String(rest.length).padStart(2, "0")} additional builds
            </p>
          </div>

          <div className="project-grid-compact mt-6 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {rest.map((project) => (
              <div key={project.id} className="project-reveal h-full">
                <CompactProject project={project} />
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
