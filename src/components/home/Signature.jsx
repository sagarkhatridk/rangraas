import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import Img from '../common/Img'
import { Label } from '../common/Bits'
import { Mandala } from '../common/Ornaments'
import { categoryBySlug } from '../../data/gallery'

// Section 6 shows six styles; each card uses its own photo (no repeats).
const STYLES = [
  ['bridal', 'Traditional Bridal Mehndi', 'bridal-ring-detail'],
  ['rajasthani', 'Rajasthani Mehndi', 'raj-figure'],
  ['arabic', 'Arabic Mehndi', 'arabic-teal'],
  ['indo-arabic', 'Indo-Arabic Mehndi', 'indo-bold'],
  ['minimal', 'Minimal Mehndi', 'minimal-mandala'],
  ['festive', 'Festive Mehndi', 'festive-rounds'],
]

/** Section 6: six mehndi styles in arched cards, staggered like a gallery wall. */
export default function Signature() {
  return (
    <section className="relative bg-beige/45 py-28 md:py-40">
      <div className="container-x">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div>
            <Label>Our signature artistry</Label>
            <h2 data-reveal className="h-section mt-6 max-w-[16ch] text-forest">
              Six styles, <em className="text-vermilion">one devotion</em> to detail.
            </h2>
          </div>
          <p data-reveal className="max-w-sm text-lg leading-relaxed">
            From full bridal coverage to a single mandala, each style has its own rhythm, motifs and history.
          </p>
        </div>

        <ul className="mt-20 grid gap-x-8 gap-y-16 sm:grid-cols-2 lg:grid-cols-3">
          {STYLES.map(([slug, title, image], i) => {
            const c = categoryBySlug(slug)
            return (
              <li key={slug} className={i % 3 === 1 ? 'lg:translate-y-20' : ''}>
                <Link to={`/gallery/${slug}`} className="group block" data-cursor="Explore">
                  <div className="relative">
                    <div data-reveal="img" className="arch relative aspect-[4/5] overflow-hidden bg-forest">
                      <Img
                        slug={image}
                        sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 90vw"
                        className="transition-transform duration-[1.4s] ease-[var(--ease-silk)] group-hover:scale-[1.08]"
                      />
                      <div className="absolute inset-0 bg-forest/0 transition-colors duration-700 group-hover:bg-forest/45" />
                      <Mandala className="absolute left-1/2 top-1/2 h-[70%] w-[70%] -translate-x-1/2 -translate-y-1/2 rotate-0 scale-75 text-marigold opacity-0 transition-all duration-[1.2s] ease-[var(--ease-silk)] group-hover:rotate-45 group-hover:scale-100 group-hover:opacity-90" strokeWidth={0.5} />
                    </div>
                  </div>
                  <div data-reveal className="mt-6 flex items-start justify-between gap-4">
                    <div>
                      <p className="label text-terracotta-ink">
                        {String(i + 1).padStart(2, '0')} · <span className="deva normal-case tracking-normal">{c.hindi}</span>
                      </p>
                      <h3 className="mt-2 text-[1.9rem] leading-tight text-forest">{title}</h3>
                      <p className="mt-3 max-w-sm text-[15px] leading-relaxed">{c.short}</p>
                      <p className="label mt-4 text-vermilion">
                        <span className="link-u pb-1">View gallery</span>
                      </p>
                    </div>
                    <span className="mt-2 grid h-11 w-11 shrink-0 place-items-center rounded-full border border-brown/20 transition-all duration-500 group-hover:rotate-45 group-hover:border-vermilion group-hover:bg-vermilion group-hover:text-ivory">
                      <ArrowUpRight size={18} />
                    </span>
                  </div>
                </Link>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
