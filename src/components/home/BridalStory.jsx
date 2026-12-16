import { useLayoutEffect, useRef } from 'react'
import { gsap, reducedMotion } from '../../lib/gsap'
import Img from '../common/Img'
import { Label, MoreLink } from '../common/Bits'

const DETAILS = [
  ['bridal-ring', 'Close-up details', 'Fingertip patterns, rings of fine dots and lines thinner than a thread.'],
  ['raj-palm', 'Peacock & paisley', 'The motifs of good fortune, love and new beginnings.'],
  ['raj-arm', 'Full hand & arm', 'One continuous composition from the fingertips to the elbow.'],
]

/**
 * Section 7: the bridal story. A photo framed in an arch widens to full screen as you scroll (a cinematic
 * "iris out"), then three detail studies follow.
 */
export default function BridalStory() {
  const root = useRef(null)

  useLayoutEffect(() => {
    if (reducedMotion()) return
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.bs-frame',
        { clipPath: 'inset(14% 22% 14% 22% round 999px 999px 0 0)' },
        {
          clipPath: 'inset(0% 0% 0% 0% round 0px 0px 0 0)',
          ease: 'none',
          scrollTrigger: { trigger: '.bs-stage', start: 'top top', end: '+=100%', scrub: 0.6, pin: true },
        },
      )
      gsap.fromTo('.bs-frame img', { scale: 1.25 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: '.bs-stage', start: 'top top', end: '+=100%', scrub: 0.6 } })
      gsap.fromTo('.bs-title > span', { yPercent: 100 }, { yPercent: 0, stagger: 0.1, ease: 'none', scrollTrigger: { trigger: '.bs-stage', start: 'top top', end: '+=70%', scrub: 0.6 } })
    }, root)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={root} className="bg-forest text-ivory">
      <div className="bs-stage relative h-[100svh] min-h-[600px] overflow-hidden">
        <div className="bs-frame absolute inset-0 overflow-hidden" data-cursor="Bridal">
          <Img slug="bridal-jewels" sizes="100vw" />
          <div className="absolute inset-0 bg-gradient-to-t from-forest via-forest/20 to-forest/30" />
        </div>
        <div className="container-x relative flex h-full flex-col justify-end pb-16 md:pb-24">
          <p className="deva text-2xl text-marigold">दुल्हन की मेहंदी</p>
          <h2 className="bs-title mt-4 font-serif font-medium leading-[0.98] text-[clamp(2.4rem,6.4vw,6rem)]">
            {['Every bride deserves', 'a story written', 'in mehndi.'].map((l) => (
              <span key={l} className="block overflow-hidden">
                <span className="block">{l}</span>
              </span>
            ))}
          </h2>
        </div>
      </div>

      <div className="container-x py-24 md:py-32">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <Label light>Bridal compositions</Label>
          <MoreLink to="/bridal-mehndi" light>
            Discover bridal mehndi
          </MoreLink>
        </div>
        <ul className="mt-12 grid gap-10 md:grid-cols-3 md:gap-6">
          {DETAILS.map(([slug, t, s], i) => (
            <li key={slug} className={i === 1 ? 'md:mt-24' : ''}>
              <div data-reveal="img" className="aspect-[3/4] overflow-hidden">
                <Img slug={slug} sizes="(min-width: 768px) 32vw, 92vw" />
              </div>
              <h3 data-reveal className="mt-6 text-3xl">
                {t}
              </h3>
              <p data-reveal className="mt-2 max-w-xs text-ivory/70">
                {s}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
