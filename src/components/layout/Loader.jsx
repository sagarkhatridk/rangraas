import { useLayoutEffect, useRef } from 'react'
import { gsap, reducedMotion } from '../../lib/gsap'
import { Mandala } from '../common/Ornaments'

const KEY = 'rangraas-intro'

export const introSeen = () => {
  try {
    return sessionStorage.getItem(KEY) === '1'
  } catch {
    return true
  }
}

/**
 * The opening: deep green, the wordmark (already painted by the static boot screen in index.html, at the
 * same spot), a mandala draws itself around it, the tagline rises, then two carved panels part.
 * About 2.6 s, shown once per browser session. A click or key press skips it.
 */
export default function Loader({ onDone }) {
  const root = useRef(null)

  useLayoutEffect(() => {
    const finish = () => {
      try {
        sessionStorage.setItem(KEY, '1')
      } catch {
        /* storage blocked: show the intro again next time */
      }
      onDone()
    }
    if (reducedMotion()) {
      finish()
      return
    }
    const ctx = gsap.context(() => {
      const rings = gsap.utils.toArray('.ld-mandala [data-line]')
      // Tween the SVG attributes, not CSS: for CSS stroke values GSAP reads every path's computed style
      // (a forced style recalc each, about a second on a throttled phone). Attributes are read for free.
      gsap.set(rings, { attr: { 'stroke-dasharray': 1, 'stroke-dashoffset': 1 } })
      const tl = gsap.timeline({ onComplete: finish })
      tl.to(rings, { attr: { 'stroke-dashoffset': 0 }, duration: 1.3, ease: 'power2.inOut', stagger: { amount: 0.6, from: 'start' } })
        .fromTo('.ld-mandala', { rotate: -40, scale: 0.85 }, { rotate: 0, scale: 1, duration: 2, ease: 'power3.out' }, 0)
        .fromTo('.ld-tag', { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.7 }, 1.15)
        .to('.ld-center', { opacity: 0, scale: 1.06, duration: 0.5, ease: 'power2.in' }, 2.05)
        .to('.ld-left', { xPercent: -101, duration: 1, ease: 'power4.inOut' }, 2.15)
        .to('.ld-right', { xPercent: 101, duration: 1, ease: 'power4.inOut' }, 2.15)
      const skip = () => tl.time() < 2.05 && tl.seek(2.05)
      window.addEventListener('pointerdown', skip, { once: true })
      window.addEventListener('keydown', skip, { once: true })
    }, root)
    return () => ctx.revert()
  }, [onDone])

  return (
    <div ref={root} className="fixed inset-0 z-[90]" role="status" aria-label="Loading RANGRAAS">
      <div className="ld-left absolute inset-y-0 left-0 w-1/2 bg-forest" />
      <div className="ld-right absolute inset-y-0 right-0 w-1/2 bg-forest" />
      <div className="pointer-events-none absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-gold/30" />
      <div className="ld-center absolute inset-0 grid place-items-center text-center">
        <div className="relative grid place-items-center">
          <Mandala className="ld-mandala h-[min(78vw,460px)] w-[min(78vw,460px)] text-gold" strokeWidth={0.45} />
          <div className="absolute">
            <p className="ld-word flex justify-center overflow-hidden font-serif text-[clamp(2rem,7vw,3.6rem)] tracking-[0.28em] text-ivory">
              RANGRAAS
            </p>
            <p className="ld-tag deva mt-2 text-lg text-marigold">हर हाथ में एक कहानी</p>
          </div>
        </div>
      </div>
    </div>
  )
}
