import { useLayoutEffect, useRef } from 'react'
import Page from '../components/layout/Page'
import Img from '../components/common/Img'
import { CtaBand, PageHero } from '../components/common/Bits'
import { Mandala } from '../components/common/Ornaments'
import { gsap, isDesktop, reducedMotion } from '../lib/gsap'

const STEPS = [
  ['Share Your Occasion', 'अवसर', 'Tell us the date, the place and the celebration: a wedding, a festival, a family function.', 'decor-entrance'],
  ['Discuss Your Design', 'रूपरेखा', 'We talk through styles, coverage and the motifs that matter to you, with reference photos.', 'trad-palms-white'],
  ['Plan Your Appointment', 'योजना', 'We plan timings around your schedule, the number of people and how long the paste needs to rest.', 'decor-thali'],
  ['Create Your Mehndi', 'रचना', 'Fresh paste, a fine cone and hours of steady work, one line after another.', 'apply-foot'],
  ['Celebrate Your Moment', 'उत्सव', 'The colour deepens overnight, just in time for your celebration.', 'festive-ritual'],
]

/**
 * Our Process: a henna vine runs down the page and draws itself as you scroll; each step's photo sits in
 * an arch, and a small mandala in the margin turns with the page.
 */
export default function OurProcess() {
  const root = useRef(null)

  useLayoutEffect(() => {
    if (reducedMotion()) return
    const ctx = gsap.context(() => {
      const path = root.current.querySelector('.op-vine path')
      gsap.set(path, { strokeDasharray: 1, strokeDashoffset: 1 })
      gsap.to(path, { strokeDashoffset: 0, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top 60%', end: 'bottom 70%', scrub: true } })
      gsap.utils.toArray('.op-step').forEach((step) => {
        gsap.fromTo(step.querySelector('.op-dot'), { scale: 0 }, { scale: 1, ease: 'back.out(3)', duration: 0.6, scrollTrigger: { trigger: step, start: 'top 65%' } })
        if (isDesktop()) {
          gsap.fromTo(step.querySelector('.op-frame'), { y: 60 }, { y: -60, ease: 'none', scrollTrigger: { trigger: step, start: 'top bottom', end: 'bottom top', scrub: true } })
        }
      })
      gsap.to('.op-mandala', { rotate: 360, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom bottom', scrub: true } })
    }, root)
    return () => ctx.revert()
  }, [])

  return (
    <Page title="Our Process">
      <PageHero
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Our Process' }]}
        label="Our process"
        hindi="पाँच कदम"
        title="Five steps to your mehndi."
        lead="A calm, simple journey from your first message to the moment the colour comes through."
        image="apply-table"
      />
      <section ref={root} className="relative overflow-hidden bg-ivory py-24 md:py-36">
        <Mandala className="op-mandala pointer-events-none absolute -right-48 top-40 hidden h-[420px] w-[420px] text-gold opacity-25 lg:block" />
        <div className="container-x relative">
          <svg className="op-vine pointer-events-none absolute left-[27px] top-0 h-full w-10 text-gold md:left-1/2 md:-translate-x-1/2" viewBox="0 0 40 1000" preserveAspectRatio="none" fill="none" aria-hidden="true">
            <path d="M20 0 C35 60 5 120 20 180 S35 300 20 360 S5 480 20 540 S35 660 20 720 S5 840 20 900 S30 970 20 1000" stroke="currentColor" strokeWidth="1.6" pathLength="1" vectorEffect="non-scaling-stroke" />
          </svg>
          <ol className="relative space-y-24 md:space-y-40">
            {STEPS.map(([t, h, s, img], i) => (
              <li key={t} className="op-step relative grid gap-8 pl-16 md:grid-cols-2 md:gap-24 md:pl-0">
                <span className="op-dot absolute left-[18px] top-2 grid h-[38px] w-[38px] place-items-center rounded-full bg-forest font-serif text-lg text-marigold ring-8 ring-ivory md:left-1/2 md:-translate-x-1/2">
                  {i + 1}
                </span>
                <div className={`md:text-right ${i % 2 ? 'md:order-2 md:text-left' : ''}`}>
                  <p data-reveal className="deva text-2xl text-terracotta-ink">
                    {h}
                  </p>
                  <h2 data-reveal className="mt-2 text-[clamp(2.2rem,4vw,3.6rem)] leading-tight text-forest">
                    {t}
                  </h2>
                  <p data-reveal className={`mt-4 max-w-md text-lg ${i % 2 ? '' : 'md:ml-auto'}`}>
                    {s}
                  </p>
                </div>
                <div className={`op-frame ${i % 2 ? 'md:order-1 md:justify-self-end' : ''}`}>
                  <div data-reveal="img" className="arch aspect-[4/5] w-full max-w-[420px] overflow-hidden">
                    <Img slug={img} sizes="(min-width: 768px) 420px, 80vw" />
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <CtaBand title="Ready for step one?" text="Share your occasion and we’ll take it from there." />
    </Page>
  )
}
