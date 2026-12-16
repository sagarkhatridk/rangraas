import { useLayoutEffect, useRef, useState } from 'react'
import { gsap, isDesktop, reducedMotion } from '../../lib/gsap'
import Img from '../common/Img'
import { Label, MoreLink } from '../common/Bits'
import { Lotus } from '../common/Ornaments'

const STAGES = [
  ['01', 'Inspiration', 'Every beautiful design begins with an idea.', 'प्रेरणा', 'apply-purple'],
  ['02', 'The Art', 'Every line, curve and detail is carefully created.', 'कला', 'apply-pillow'],
  ['03', 'The Celebration', 'A design that becomes part of a memory.', 'उत्सव', 'decor-ritual'],
]

// A henna vine built at real pixel size for a track `w` wide: a wave of period P with a pair of leaves on
// every crest and trough, ending on a dot ("to the last dot").
const P = 300
const A = 14
const MID = 40
function vine(w) {
  const end = Math.max(P, Math.floor((w - 40) / (P / 2)) * (P / 2))
  let d = `M0 ${MID}`
  const leaves = []
  for (let x = 0, up = true; x < end; x += P / 2, up = !up) {
    const y = up ? MID - A * 1.35 : MID + A * 1.35
    d += ` C${x + P / 6} ${y} ${x + P / 3} ${y} ${x + P / 2} ${MID}`
    const lx = x + P / 4
    const ly = up ? MID - A : MID + A
    leaves.push({ x: lx, y: ly, r: up ? -35 : 215 }, { x: lx + 22, y: ly + (up ? 3 : -3), r: up ? 40 : 140 })
  }
  return { d, leaves, end }
}

/**
 * Section 8: the mehndi process. On desktop the panels slide sideways while the section is pinned, and a
 * henna vine under them draws itself as you go: it moves with the panels, so its tip crosses the screen
 * from left to right and leaves open as it passes. On phones the panels simply stack and there is no vine.
 */
export default function ProcessScroll() {
  const root = useRef(null)
  const track = useRef(null)
  const [w, setW] = useState(0)

  // measure the track so the vine is drawn at its real size (no stretched SVG)
  useLayoutEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)')
    const measure = () => setW(mq.matches ? track.current.scrollWidth : 0)
    measure()
    window.addEventListener('resize', measure)
    return () => window.removeEventListener('resize', measure)
  }, [])

  useLayoutEffect(() => {
    if (reducedMotion() || !isDesktop() || !w) return
    const ctx = gsap.context(() => {
      const el = track.current
      const dist = () => el.scrollWidth - window.innerWidth
      const { end } = vine(w)
      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: { trigger: root.current, start: 'top top', end: () => `+=${dist()}`, pin: true, scrub: 0.7, invalidateOnRefresh: true },
      })
      tl.to(el, { x: () => -dist(), duration: 1 }, 0)
      // SVG attributes, not CSS, so GSAP never has to read computed styles
      const stem = root.current.querySelector('.pr-stem')
      gsap.set(stem, { attr: { 'stroke-dasharray': 1, 'stroke-dashoffset': 1 } })
      tl.to(stem, { attr: { 'stroke-dashoffset': 0 }, duration: 1 }, 0)
      gsap.utils.toArray('.pr-leaf', root.current).forEach((leaf) => {
        const x = +leaf.dataset.x
        // tween the transform attribute itself: scale(0) to scale(1) about the leaf's base, no CSS transforms
        tl.fromTo(leaf, { attr: { transform: 'scale(0)' } }, { attr: { transform: 'scale(1)' }, duration: 0.05, ease: 'back.out(2)' }, Math.min(0.95, x / end))
      })
      tl.fromTo('.pr-dot', { attr: { transform: 'scale(0)' } }, { attr: { transform: 'scale(1)' }, duration: 0.03, ease: 'back.out(3)' }, 0.97)
      gsap.utils.toArray('.pr-img', root.current).forEach((img) => {
        tl.fromTo(img, { scale: 1.25 }, { scale: 1, duration: 0.5 }, 0)
      })
    }, root)
    return () => ctx.revert()
  }, [w])

  const v = w ? vine(w) : null

  return (
    <section ref={root} className="relative overflow-hidden bg-ivory py-24 lg:flex lg:h-[100svh] lg:items-center lg:py-0">
      <div ref={track} className="pr-track relative flex flex-col gap-20 px-5 sm:px-8 lg:flex-row lg:items-center lg:gap-[clamp(4rem,6vw,7rem)] lg:pl-[8vw] lg:pr-[12vw]">
        <div className="shrink-0 lg:w-[min(34vw,560px)]">
          <Label>The mehndi process</Label>
          <h2 data-reveal className="h-section mt-6 text-forest">
            From the first idea <em className="text-vermilion">to the last dot.</em>
          </h2>
          <p data-reveal className="mt-6 max-w-md text-lg">Three moments shape every design we create.</p>
          <div data-reveal className="mt-8">
            <MoreLink to="/our-process">See the full process</MoreLink>
          </div>
        </div>
        {STAGES.map(([n, t, s, h, img]) => (
          <article key={n} className="grid shrink-0 gap-6 sm:grid-cols-[1fr_1fr] sm:items-end lg:w-[56vw] lg:grid-cols-[1.1fr_1fr] lg:gap-10">
            <div data-reveal="img" className="arch aspect-[4/5] overflow-hidden lg:h-[64svh] lg:aspect-auto">
              <Img slug={img} sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 90vw" className="pr-img" />
            </div>
            <div className="pb-4">
              <p data-reveal className="font-serif text-[6rem] leading-none text-gold/50 lg:text-[9rem]">
                {n}
              </p>
              <p data-reveal className="deva mt-2 text-2xl text-terracotta-ink">
                {h}
              </p>
              <h3 data-reveal className="mt-2 text-4xl text-forest lg:text-5xl">
                {t}
              </h3>
              <p data-reveal className="mt-4 max-w-xs text-lg">
                “{s}”
              </p>
              <Lotus className="mt-8 h-6 w-11 text-gold" />
            </div>
          </article>
        ))}
        {v && (
          <svg
            className="pointer-events-none absolute left-0 top-full mt-[3svh] hidden text-gold lg:block"
            width={v.end + 12}
            height={MID * 2}
            viewBox={`0 0 ${v.end + 12} ${MID * 2}`}
            fill="none"
            aria-hidden="true"
          >
            <path className="pr-stem" d={v.d} stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" pathLength="1" />
            {v.leaves.map((l, i) => (
              // position on the outer group, scale the inner one around its own 0,0 (the leaf's base)
              <g key={i} transform={`translate(${l.x} ${l.y})`}>
                <g className="pr-leaf" data-x={l.x}>
                  <path d="M0 0 Q6 -9 0 -19 Q-6 -9 0 0Z M0 -2 L0 -15" transform={`rotate(${l.r})`} stroke="currentColor" strokeWidth="1.1" fill="var(--color-ivory)" />
                </g>
              </g>
            ))}
            <g transform={`translate(${v.end} ${MID})`}>
              <circle className="pr-dot" r="4.5" fill="var(--color-vermilion)" />
            </g>
          </svg>
        )}
      </div>
    </section>
  )
}
