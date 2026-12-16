import { useLayoutEffect, useRef } from 'react'
import { gsap, isDesktop, reducedMotion } from '../../lib/gsap'
import Img from '../common/Img'
import { DoorLeaf, Mandala, Paisley } from '../common/Ornaments'
import { MoreLink } from '../common/Bits'

const CAPTIONS = [
  ['01', 'A carved doorway', 'Every celebration begins at the threshold.'],
  ['02', 'Into the courtyard', 'Marigolds, music, family: the mehndi evening opens.'],
  ['03', 'Patterns emerge', 'Line by line, the cone draws paisleys, lotuses and vines.'],
  ['04', 'A bride’s hands', 'Hours of patience become a single, unforgettable image.'],
  ['05', 'Stories written in patterns', 'Every hand we decorate joins the story.'],
]
const GRID = ['bridal-rings', 'raj-figure', 'arabic-trail', 'festive-ribbons', 'trad-full', 'feet-marigold']

/**
 * Section 5: one pinned scene told in five steps, scrubbed by scroll.
 * Doors open → courtyard → patterns draw → bridal photo → the photo settles into a portfolio grid.
 */
export default function StorySequence() {
  const root = useRef(null)

  useLayoutEffect(() => {
    if (reducedMotion()) return
    const ctx = gsap.context(() => {
      // stroked parts only (mandala rings and paisleys), drawn by SVG attribute so GSAP never reads computed styles
      const draw = gsap.utils.toArray('.st-pattern [data-line], .st-pattern [pathLength]').filter((el, i, a) => a.indexOf(el) === i)
      gsap.set(draw, { attr: { 'stroke-dasharray': 1, 'stroke-dashoffset': 1 } })
      gsap.set('.st-cap', { opacity: 0, y: 20 })
      gsap.set('.st-cap-0', { opacity: 1, y: 0 })
      gsap.set('.st-court', { scale: 1.35 })
      gsap.set('.st-bride', { clipPath: 'circle(0% at 50% 50%)' })
      gsap.set('.st-cell', { opacity: 0, y: 40 })

      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: { trigger: root.current, start: 'top top', end: () => `+=${window.innerHeight * (isDesktop() ? 4.2 : 3.4)}`, pin: true, scrub: 0.8, anticipatePin: 1 },
      })
      const cap = (i, at) => {
        tl.to(`.st-cap-${i - 1}`, { opacity: 0, y: -20, duration: 0.15 }, at)
        tl.to(`.st-cap-${i}`, { opacity: 1, y: 0, duration: 0.2 }, at + 0.1)
        tl.to('.st-progress', { scaleX: (i + 1) / 5, duration: 0.3 }, at)
      }
      // 1 → 2: doors swing open onto the courtyard
      tl.to('.st-door-l', { rotateY: -105, duration: 1 }, 0.1)
        .to('.st-door-r', { rotateY: 105, duration: 1 }, 0.1)
        .to('.st-frame', { scale: 1.8, opacity: 0, duration: 0.8 }, 0.7)
        .to('.st-court', { scale: 1, duration: 1.3 }, 0.1)
      cap(1, 0.5)
      // 2 → 3: the courtyard dims and a mehndi pattern draws over it
      tl.to('.st-dim', { opacity: 0.82, duration: 0.6 }, 1.4)
        .to(draw, { attr: { 'stroke-dashoffset': 0 }, duration: 1.2, stagger: { amount: 0.6 } }, 1.5)
        .to('.st-pattern', { rotate: 25, duration: 1.8 }, 1.5)
      cap(2, 1.6)
      // 3 → 4: the bridal photograph opens from the centre of the mandala
      tl.to('.st-bride', { clipPath: 'circle(75% at 50% 50%)', duration: 1 }, 2.7)
        .to('.st-pattern', { scale: 1.6, opacity: 0, duration: 0.8 }, 2.8)
        .fromTo('.st-bride img', { scale: 1.3 }, { scale: 1, duration: 1.4 }, 2.7)
        .set('.st-courtyard', { autoAlpha: 0 }, 3.75)
      cap(3, 2.9)
      // 4 → 5: the photograph shrinks into the portfolio grid
      tl.to('.st-bride', { clipPath: 'circle(75% at 50% 50%)', duration: 0.2 }, 3.8)
        .to('.st-bride-wrap', { opacity: 0, scale: 0.4, duration: 0.8, ease: 'power2.in' }, 4)
        .to('.st-cell', { opacity: 1, y: 0, duration: 0.6, stagger: 0.07 }, 4.2)
      cap(4, 4.2)
      tl.to({}, { duration: 0.4 })
    }, root)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={root} className="relative h-[100svh] min-h-[620px] overflow-hidden bg-forest text-ivory" aria-label="The story of a mehndi celebration">
      {/* 05: portfolio grid (bottom layer) */}
      <div className="absolute inset-0 grid place-items-center bg-ivory px-5">
        <div className="grid w-full max-w-5xl grid-cols-3 gap-2 md:gap-4">
          {GRID.map((g, i) => (
            <div key={g} className={`st-cell overflow-hidden ${i % 2 ? 'mt-6 md:mt-12' : ''}`}>
              <div className="aspect-[3/4]">
                <Img slug={g} sizes="(min-width: 768px) 30vw, 33vw" />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 04: bridal photograph */}
      <div className="st-bride-wrap absolute inset-0 motion-reduce:hidden" style={{ zIndex: 2 }}>
        <div className="st-bride absolute inset-0">
          <Img slug="bridal-gold" sizes="100vw" />
          <div className="absolute inset-0 bg-gradient-to-t from-forest/80 via-transparent to-forest/30" />
        </div>
      </div>

      {/* 02–03: courtyard + pattern */}
      <div className="st-courtyard pointer-events-none absolute inset-0 [clip-path:inset(0)] motion-reduce:hidden" style={{ zIndex: 1 }}>
        <div className="st-court absolute inset-0">
          <Img slug="arch-yellow" sizes="100vw" />
        </div>
        <div className="st-dim absolute inset-0 bg-forest opacity-25" />
        <div className="absolute inset-0 grid place-items-center">
          <div className="st-pattern relative h-[min(80vw,620px)] w-[min(80vw,620px)] text-marigold">
            <Mandala className="absolute inset-0 h-full w-full" strokeWidth={0.5} />
            {[0, 90, 180, 270].map((r) => (
              <div key={r} className="absolute inset-0" style={{ transform: `rotate(${r}deg)` }}>
                <Paisley className="absolute left-1/2 top-[-6%] h-[22%] w-[17%] -translate-x-1/2 text-gold" strokeWidth={0.9} />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 01: carved doors */}
      <div className="st-frame absolute inset-0 grid place-items-center motion-reduce:hidden" style={{ zIndex: 3, perspective: '1400px' }}>
        <div className="absolute inset-0 bg-forest [mask:radial-gradient(ellipse_at_50%_55%,transparent_0_28%,#000_29%)]" />
        <div className="jaali pointer-events-none absolute inset-0 text-gold opacity-[0.06]" />
        <div className="relative flex h-[min(72svh,640px)] w-[min(78vw,500px)]">
          <div className="st-door-l h-full w-1/2 origin-left [backface-visibility:hidden]" style={{ transformStyle: 'preserve-3d' }}>
            <DoorLeaf className="h-full w-full" />
          </div>
          <div className="st-door-r h-full w-1/2 origin-right [backface-visibility:hidden]" style={{ transformStyle: 'preserve-3d' }}>
            <DoorLeaf className="h-full w-full" mirror />
          </div>
          <div className="pointer-events-none absolute -inset-4 rounded-t-[50%] border-[3px] border-gold/70" />
        </div>
      </div>

      {/* captions */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 bg-gradient-to-t from-forest/90 to-transparent pt-24 pb-10 md:pb-14">
        <div className="container-x">
          <p className="label mb-3 text-gold">An ancient art. A beautiful expression.</p>
          <div className="relative h-28 md:h-32">
            {CAPTIONS.map(([n, t, s], i) => (
              <div key={n} className={`st-cap st-cap-${i} absolute inset-x-0 top-0 ${i > 0 ? 'opacity-0' : ''} ${i < 4 ? 'motion-reduce:hidden' : 'motion-reduce:!opacity-100'}`}>
                <p className="flex items-baseline gap-4 font-serif text-[clamp(1.9rem,4.4vw,3.6rem)] leading-none">
                  <span className="label text-marigold">{n}</span>
                  {t}
                </p>
                <p className="mt-3 max-w-md text-ivory/75">{s}</p>
                {i === 4 && (
                  <div className="pointer-events-auto mt-4">
                    <MoreLink to="/gallery" light>
                      Explore the portfolio
                    </MoreLink>
                  </div>
                )}
              </div>
            ))}
          </div>
          <div className="mt-4 h-px w-full max-w-xs bg-ivory/20">
            <div className="st-progress h-full origin-left scale-x-[0.2] bg-marigold" />
          </div>
        </div>
      </div>
    </section>
  )
}
