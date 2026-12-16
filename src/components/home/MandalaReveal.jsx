import { useLayoutEffect, useRef } from 'react'
import { gsap, reducedMotion } from '../../lib/gsap'
import Img from '../common/Img'
import { Mandala, MANDALA_RINGS } from '../common/Ornaments'

/**
 * Section 5.3: a mandala builds itself ring by ring as you scroll. Rings turn at different speeds and in
 * opposite directions, then the centre opens like an iris onto a mehndi photograph.
 */
export default function MandalaReveal() {
  const root = useRef(null)

  useLayoutEffect(() => {
    if (reducedMotion()) return
    const ctx = gsap.context(() => {
      const rings = gsap.utils.toArray('.mr-mandala [data-ring]')
      rings.forEach((r) => {
        const lines = r.querySelectorAll('[data-line]')
        const dots = r.querySelectorAll('[data-dots]')
        if (lines.length) gsap.set(lines, { attr: { 'stroke-dasharray': 1, 'stroke-dashoffset': 1 } })
        if (dots.length) gsap.set(dots, { opacity: 0 })
      })
      gsap.set('.mr-photo', { clipPath: 'circle(0% at 50% 50%)' })
      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: { trigger: root.current, start: 'top top', end: '+=260%', pin: true, scrub: 0.8 },
      })
      rings.forEach((r, i) => {
        const at = i * 0.1
        const lines = r.querySelectorAll('[data-line]')
        if (lines.length) tl.to(lines, { attr: { 'stroke-dashoffset': 0 }, duration: 0.6 }, at)
        const dots = r.querySelectorAll('[data-dots]')
        if (dots.length) tl.to(dots, { opacity: 1, duration: 0.3 }, at + 0.2)
        tl.to(r, { rotate: (i % 2 ? -1 : 1) * (30 + i * 9), svgOrigin: '0 0', duration: 2.4 }, 0)
      })
      tl.fromTo('.mr-mandala', { scale: 0.7 }, { scale: 1, duration: 1.6 }, 0)
        .fromTo('.mr-text-a', { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.4 }, 0.2)
        .to('.mr-text-a', { opacity: 0, y: -40, duration: 0.3 }, 1.3)
        .to('.mr-photo', { clipPath: 'circle(30% at 50% 50%)', duration: 0.5 }, 1.5)
        .to('.mr-mandala', { scale: 2.6, opacity: 0, duration: 0.8 }, 1.8)
        .to('.mr-photo', { clipPath: 'circle(75% at 50% 50%)', duration: 0.6 }, 1.9)
        .fromTo('.mr-photo img', { scale: 1.4 }, { scale: 1, duration: 1 }, 1.5)
        .fromTo('.mr-text-b', { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.4 }, 2.2)
        .to({}, { duration: 0.3 })
    }, root)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={root} className="relative h-[100svh] min-h-[600px] overflow-hidden bg-forest text-ivory" aria-label="A mandala, line by line">
      <div className="jaali pointer-events-none absolute inset-0 text-gold opacity-[0.04]" />
      <div className="absolute inset-0 grid place-items-center">
        <Mandala className="mr-mandala h-[min(92vw,86svh)] w-[min(92vw,86svh)] text-gold" strokeWidth={0.45} rings={MANDALA_RINGS} title="A mandala drawing itself" />
      </div>
      <div className="mr-photo absolute inset-0 motion-reduce:[clip-path:none]" data-cursor="Detail">
        <Img slug="trad-black" sizes="100vw" />
        <div className="absolute inset-0 bg-gradient-to-t from-forest/85 via-forest/10 to-transparent" />
      </div>
      <div className="mr-text-a pointer-events-none absolute inset-0 grid place-items-center text-center motion-reduce:hidden">
        <div className="grid aspect-square w-[min(64vw,340px)] place-items-center content-center rounded-full bg-forest/90 px-6 shadow-[0_0_60px_30px_rgba(23,41,31,.9)]">
          <p className="deva text-3xl text-marigold md:text-4xl">रेखा से रचना</p>
          <p className="mt-3 font-serif text-2xl italic text-ivory/85 md:text-3xl">From a single line, a whole world.</p>
        </div>
      </div>
      <div className="mr-text-b absolute inset-x-0 bottom-0 pb-14 md:pb-20">
        <div className="container-x">
          <p className="label text-gold">The detail</p>
          <h2 className="h-section mt-4 max-w-[18ch]">Hundreds of lines, drawn freehand, one hand at a time.</h2>
        </div>
      </div>
    </section>
  )
}
