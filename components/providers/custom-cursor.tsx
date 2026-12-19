"use client"

import { useRef } from "react"
import { useGSAP } from "@gsap/react"

import { gsap, registerGsap } from "@/lib/gsap"

export function CustomCursor() {
  const root = useRef<HTMLDivElement>(null)

  useGSAP(
    (_, contextSafe) => {
      registerGsap()
      if (!contextSafe) return
      const safe = contextSafe

      const mm = gsap.matchMedia()

      mm.add(
        "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
        () => {
          const dot = root.current
          if (!dot) return

          gsap.set(dot, { autoAlpha: 0, xPercent: -50, yPercent: -50 })

          const xTo = gsap.quickTo(dot, "x", { duration: 0.35, ease: "power3" })
          const yTo = gsap.quickTo(dot, "y", { duration: 0.35, ease: "power3" })

          const onMove = safe((event: PointerEvent) => {
            xTo(event.clientX)
            yTo(event.clientY)
            gsap.to(dot, { autoAlpha: 1, scale: 1, duration: 0.2, overwrite: "auto" })
          })

          const onOver = safe((event: PointerEvent) => {
            const target = event.target
            const interactive =
              target instanceof Element &&
              target.closest("a, button, input, textarea, [data-magnetic]")
            gsap.to(dot, {
              scale: interactive ? 2.4 : 1,
              duration: 0.2,
              overwrite: "auto",
            })
          })

          const onLeave = safe(() => {
            gsap.to(dot, { autoAlpha: 0, duration: 0.2 })
          })

          window.addEventListener("pointermove", onMove)
          document.addEventListener("pointerover", onOver)
          document.documentElement.addEventListener("pointerleave", onLeave)

          return () => {
            window.removeEventListener("pointermove", onMove)
            document.removeEventListener("pointerover", onOver)
            document.documentElement.removeEventListener("pointerleave", onLeave)
            gsap.set(dot, { autoAlpha: 0 })
          }
        }
      )

      return () => mm.revert()
    },
    { scope: root }
  )

  return (
    <div
      ref={root}
      className="pointer-events-none fixed left-0 top-0 z-[110] hidden size-3 rounded-full border border-primary bg-primary/10 mix-blend-difference md:block"
      aria-hidden="true"
    />
  )
}
