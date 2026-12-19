import { useGSAP } from "@gsap/react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

let registered = false

/** Register GSAP plugins exactly once, only in the browser. */
export function registerGsap() {
  if (registered || typeof window === "undefined") return
  gsap.registerPlugin(useGSAP, ScrollTrigger)
  registered = true
}

export { gsap, ScrollTrigger }
