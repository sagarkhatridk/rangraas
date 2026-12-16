// One place to register GSAP plugins. Import gsap and ScrollTrigger from here, never from 'gsap' directly.
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)
gsap.defaults({ ease: 'power3.out', duration: 1 })

export { gsap, ScrollTrigger }

export const reducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

// Fine pointer + wide screen: the full experience. Touch and small screens get lighter versions.
export const isDesktop = () =>
  typeof window !== 'undefined' && window.matchMedia('(min-width: 1024px) and (pointer: fine)').matches
