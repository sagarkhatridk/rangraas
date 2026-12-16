import { useEffect, useLayoutEffect, useRef } from 'react'
import { gsap, isDesktop, reducedMotion } from '../../lib/gsap'
import { Label } from '../common/Bits'
import { Mandala, Paisley } from '../common/Ornaments'

/** Section 10: the artist's philosophy on deep green. The mandala tilts toward the pointer and turns with scroll. */
export default function Philosophy() {
  const root = useRef(null)
  const art = useRef(null)

  useLayoutEffect(() => {
    if (reducedMotion()) return
    const ctx = gsap.context(() => {
      gsap.to('.ph-spin', { rotate: 120, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom top', scrub: true } })
      gsap.to('.ph-spin-rev', { rotate: -90, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom top', scrub: true } })
    }, root)
    return () => ctx.revert()
  }, [])

  useEffect(() => {
    if (!isDesktop() || reducedMotion()) return
    const el = root.current
    const rx = gsap.quickTo(art.current, 'rotationX', { duration: 0.8, ease: 'power3' })
    const ry = gsap.quickTo(art.current, 'rotationY', { duration: 0.8, ease: 'power3' })
    const move = (e) => {
      const r = el.getBoundingClientRect()
      ry(((e.clientX - r.left) / r.width - 0.5) * 18)
      rx(-((e.clientY - r.top) / r.height - 0.5) * 18)
    }
    el.addEventListener('pointermove', move)
    return () => el.removeEventListener('pointermove', move)
  }, [])

  return (
    <section ref={root} className="grain relative overflow-hidden bg-forest py-28 text-ivory md:py-40">
      <div className="container-x grid items-center gap-16 lg:grid-cols-2">
        <div className="relative order-2 mx-auto aspect-square w-full max-w-[560px] lg:order-1" style={{ perspective: '900px' }} data-cursor="Move">
          <div ref={art} className="relative h-full w-full" style={{ transformStyle: 'preserve-3d' }}>
            <Mandala className="ph-spin absolute inset-0 h-full w-full text-gold" strokeWidth={0.5} />
            <Mandala className="ph-spin-rev absolute inset-[18%] h-[64%] w-[64%] text-marigold" strokeWidth={0.7} rings={[['petal', 12, 30, 70], ['circle', 1, 74, 74], ['dots', 36, 82, 82], ['leaf', 24, 86, 100]]} />
            <div className="absolute inset-[36%] grid place-items-center rounded-full bg-mehndi" style={{ transform: 'translateZ(40px)' }}>
              <span className="deva text-[clamp(2rem,5vw,3.2rem)] text-marigold">र</span>
            </div>
            {[0, 120, 240].map((r) => (
              <div key={r} className="absolute inset-0" style={{ transform: `rotate(${r}deg)` }}>
                <Paisley className="absolute left-1/2 top-[-4%] h-[18%] w-[13%] -translate-x-1/2 text-terracotta-ink" />
              </div>
            ))}
          </div>
        </div>
        <div className="order-1 lg:order-2">
          <Label light>The artist’s philosophy</Label>
          <h2 data-reveal className="h-section mt-6">
            Rooted in tradition. <em className="text-marigold">Created with passion.</em>
          </h2>
          <p data-reveal className="mt-8 max-w-lg font-serif text-2xl italic leading-snug text-ivory/85 md:text-3xl">
            “Every design deserves attention, every detail deserves care and every celebration deserves something special.”
          </p>
          <p data-reveal className="deva mt-8 text-xl text-gold">
            परंपरा में जड़ें, जुनून से रचना
          </p>
        </div>
      </div>
    </section>
  )
}
