"use client"

import { useRef } from "react"
import { useGSAP } from "@gsap/react"

import { gsap, registerGsap } from "@/lib/gsap"

type MagneticLinkProps = React.ComponentProps<"a"> & {
  children: React.ReactNode
}

export function MagneticLink({ children, className, ...props }: MagneticLinkProps) {
  const ref = useRef<HTMLAnchorElement>(null)

  useGSAP(
    (_, contextSafe) => {
      registerGsap()
      if (!contextSafe) return
      const safe = contextSafe
      const link = ref.current
      if (!link) return

      const mm = gsap.matchMedia()

      mm.add(
        "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
        () => {
          const xTo = gsap.quickTo(link, "x", { duration: 0.35, ease: "power3" })
          const yTo = gsap.quickTo(link, "y", { duration: 0.35, ease: "power3" })

          const onMove = safe((event: PointerEvent) => {
            const rect = link.getBoundingClientRect()
            xTo((event.clientX - rect.left - rect.width / 2) * 0.25)
            yTo((event.clientY - rect.top - rect.height / 2) * 0.35)
          })

          const onLeave = safe(() => {
            xTo(0)
            yTo(0)
          })

          link.addEventListener("pointermove", onMove)
          link.addEventListener("pointerleave", onLeave)

          return () => {
            link.removeEventListener("pointermove", onMove)
            link.removeEventListener("pointerleave", onLeave)
            gsap.set(link, { x: 0, y: 0 })
          }
        }
      )

      return () => mm.revert()
    },
    { scope: ref }
  )

  return (
    <a ref={ref} data-magnetic className={className} {...props}>
      {children}
    </a>
  )
}
