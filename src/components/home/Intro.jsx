import { useLayoutEffect, useRef } from 'react'
import { gsap, reducedMotion } from '../../lib/gsap'
import Img from '../common/Img'
import { Label, MoreLink } from '../common/Bits'
import { ArchOutline, Paisley } from '../common/Ornaments'

/** Section 4: brand introduction on ivory, with an asymmetric photo pair and a paisley drawing itself. */
export default function Intro() {
  const root = useRef(null)
  useLayoutEffect(() => {
    if (reducedMotion()) return
    const ctx = gsap.context(() => {
      gsap.to('.intro-tall', { yPercent: -8, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom top', scrub: true } })
      gsap.to('.intro-small', { yPercent: 18, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom top', scrub: true } })
      const paths = gsap.utils.toArray('.intro-paisley path')
      gsap.set(paths, { strokeDasharray: 1, strokeDashoffset: 1 })
      gsap.to(paths, { strokeDashoffset: 0, ease: 'none', stagger: 0.1, scrollTrigger: { trigger: root.current, start: 'top 70%', end: 'center 40%', scrub: true } })
    }, root)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={root} className="relative overflow-hidden bg-ivory py-28 md:py-40">
      <div className="container-x grid items-center gap-16 lg:grid-cols-[1fr_1.05fr] lg:gap-24">
        <div className="relative order-2 lg:order-1">
          <div className="intro-tall relative ml-auto w-[78%] max-w-[460px] lg:ml-0">
            <div data-reveal="img" className="arch aspect-[4/5.6] overflow-hidden">
              <Img slug="bridal-yellow" sizes="(min-width: 1024px) 460px, 78vw" />
            </div>
            <ArchOutline className="pointer-events-none absolute -inset-3 h-[calc(100%+24px)] w-[calc(100%+24px)] text-gold" />
          </div>
          <div className="intro-small absolute -bottom-10 left-0 w-[44%] max-w-[240px] border-[6px] border-ivory shadow-[0_30px_60px_-20px_rgba(69,49,40,.45)] lg:-left-6">
            <div data-reveal="img" className="aspect-square overflow-hidden">
              <Img slug="apply-yellow" sizes="240px" />
            </div>
          </div>
          <Paisley className="intro-paisley pointer-events-none absolute -top-10 right-0 h-40 w-32 text-gold lg:-right-10" />
        </div>
        <div className="order-1 lg:order-2">
          <Label>The art of tradition</Label>
          <h2 data-reveal className="h-section mt-6 text-forest">
            More than patterns. <em className="text-vermilion">A timeless expression of love.</em>
          </h2>
          <p data-reveal className="mt-8 max-w-lg text-lg leading-relaxed">
            Mehndi is more than an art form. It is a celebration of traditions, relationships and beautiful moments. Every design carries a story,
            created with patience, creativity and care.
          </p>
          <div data-reveal className="mt-10 grid max-w-lg grid-cols-3 gap-6 border-t border-brown/15 pt-8">
            {[
              ['मेहंदी', 'Natural henna'],
              ['रेखा', 'Drawn by hand'],
              ['रंग', 'Deep, rich colour'],
            ].map(([h, e]) => (
              <div key={e}>
                <p className="deva text-2xl text-terracotta-ink">{h}</p>
                <p className="mt-1 text-sm">{e}</p>
              </div>
            ))}
          </div>
          <div data-reveal className="mt-10">
            <MoreLink to="/about">Discover our art</MoreLink>
          </div>
        </div>
      </div>
    </section>
  )
}
