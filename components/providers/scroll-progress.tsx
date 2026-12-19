"use client"

import { useRef } from "react"
import { useGSAP } from "@gsap/react"

import { gsap, registerGsap, ScrollTrigger } from "@/lib/gsap"

export function ScrollProgress() {
  const root = useRef<HTMLDivElement>(null)
  const bar = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      registerGsap()
      if (!bar.current) return

      const trigger = ScrollTrigger.create({
        start: 0,
        end: "max",
        onUpdate: (self) => {
          gsap.set(bar.current, { scaleX: self.progress })
        },
      })

      return () => trigger.kill()
    },
    { scope: root }
  )

  return (
    <div ref={root} className="pointer-events-none fixed inset-x-0 top-0 z-100 h-0.5">
      <div
        ref={bar}
        className="h-full w-full origin-left scale-x-0 bg-primary will-change-transform"
        aria-hidden="true"
      />
    </div>
  )
}
