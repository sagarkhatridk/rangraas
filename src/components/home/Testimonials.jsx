import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { Label } from '../common/Bits'
import { Paisley } from '../common/Ornaments'
import { TESTIMONIALS } from '../../data/testimonials'

/** Section 11: testimonial slider. The quotes are labelled as samples: RANGRAAS is fictional and has no clients. */
export default function Testimonials() {
  const [i, setI] = useState(0)
  const [dir, setDir] = useState(1)
  const go = (d) => {
    setDir(d)
    setI((v) => (v + d + TESTIMONIALS.length) % TESTIMONIALS.length)
  }
  const t = TESTIMONIALS[i]
  return (
    <section className="relative overflow-hidden bg-beige/45 py-28 md:py-36" aria-roledescription="carousel" aria-label="Sample testimonials">
      <Paisley className="pointer-events-none absolute -left-10 top-10 h-72 w-56 text-gold/40" />
      <Paisley className="pointer-events-none absolute -right-10 bottom-0 h-72 w-56 rotate-180 text-gold/40" />
      <div className="container-x relative text-center">
        <Label className="justify-center">Kind words</Label>
        <h2 data-reveal className="h-section mx-auto mt-6 max-w-[16ch] text-forest">
          Beautiful words, <em className="text-vermilion">beautiful memories.</em>
        </h2>
        <p data-reveal className="mx-auto mt-5 inline-block rounded-full border border-terracotta/40 px-4 py-1.5 text-xs text-terracotta-ink">
          Sample testimonials for this concept site. These are not real client reviews.
        </p>

        <div className="relative mx-auto mt-14 min-h-[220px] max-w-3xl md:min-h-[200px]" aria-live="polite">
          <AnimatePresence mode="wait" custom={dir}>
            <motion.figure
              key={i}
              custom={dir}
              initial={{ opacity: 0, x: dir * 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: dir * -50 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              onDragEnd={(_, info) => Math.abs(info.offset.x) > 60 && go(info.offset.x < 0 ? 1 : -1)}
              className="cursor-grab active:cursor-grabbing"
            >
              <blockquote className="font-serif text-[clamp(1.6rem,3.4vw,2.6rem)] italic leading-snug text-forest">“{t.quote}”</blockquote>
              <figcaption className="label mt-8 text-terracotta-ink">
                {t.who} · {t.occasion}
              </figcaption>
            </motion.figure>
          </AnimatePresence>
        </div>

        <div className="mt-10 flex items-center justify-center gap-5">
          <button type="button" onClick={() => go(-1)} className="grid h-12 w-12 place-items-center rounded-full border border-brown/25 hover:bg-forest hover:text-ivory" aria-label="Previous testimonial">
            <ChevronLeft size={20} />
          </button>
          <div className="flex gap-2">
            {TESTIMONIALS.map((_, k) => (
              <button
                key={k}
                type="button"
                onClick={() => {
                  setDir(k > i ? 1 : -1)
                  setI(k)
                }}
                className="grid h-6 w-6 place-items-center"
                aria-label={`Show testimonial ${k + 1}`}
                aria-current={k === i}
              >
                <span className={`block h-1.5 rounded-full transition-all duration-500 ${k === i ? 'w-6 bg-vermilion' : 'w-1.5 bg-brown/30'}`} />
              </button>
            ))}
          </div>
          <button type="button" onClick={() => go(1)} className="grid h-12 w-12 place-items-center rounded-full border border-brown/25 hover:bg-forest hover:text-ivory" aria-label="Next testimonial">
            <ChevronRight size={20} />
          </button>
        </div>
      </div>
    </section>
  )
}
