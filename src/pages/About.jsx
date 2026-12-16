import Page from '../components/layout/Page'
import Img from '../components/common/Img'
import { CtaBand, Label, MoreLink, PageHero } from '../components/common/Bits'
import { Divider, Lotus, Mandala, Paisley } from '../components/common/Ornaments'
import Masonry from '../components/gallery/Masonry'
import { GALLERY } from '../data/gallery'

const INSPIRATIONS = [
  ['arch-jharokha', 'Jharokhas & jaali', 'The carved balconies and stone screens of Rajasthan’s havelis inspire our borders, nets and arches.'],
  ['decor-garlands', 'Marigolds & torans', 'Garlands, strings of flowers and doorway torans become vines and dotted trails across the hand.'],
  ['decor-lamp', 'Brass & diyas', 'The glow of brass lamps and festive thalis shapes our mandalas and the rhythm of fine dots.'],
]
const DETAILS = [
  ['Paisley', 'The mango-shaped keri: fertility, abundance and luck.'],
  ['Lotus', 'Purity and new beginnings, rising from still water.'],
  ['Peacock', 'Beauty, love and the monsoon’s joy.'],
  ['Mandala', 'The circle of life, balanced around a single centre.'],
]

/** About the artist: the identity stays a placeholder (no invented name, biography or history). */
export default function About() {
  const gallery = ['trad-green-silk', 'raj-orange', 'bridal-handhold', 'minimal-palm', 'indo-bangles', 'trad-dark'].map((s) => GALLERY.find((g) => g.slug === s))
  return (
    <Page title="About the Artist">
      <PageHero
        crumbs={[{ label: 'Home', to: '/' }, { label: 'About' }]}
        label="About the artist"
        hindi="पीढ़ियों से चली आ रही कला"
        title="An art passed through generations."
        lead="Mehndi has been drawn on hands across India for centuries: at weddings, festivals and the quiet moments in between. RANGRAAS carries that tradition forward, one design at a time."
        image="trad-carpet"
      />

      <section className="bg-ivory py-28 md:py-36">
        <div className="container-x grid gap-16 lg:grid-cols-[1fr_1.1fr] lg:items-center">
          <div>
            <Label>The art of mehndi</Label>
            <h2 data-reveal className="h-section mt-6 text-forest">
              A paste of leaves, <em className="text-vermilion">a lifetime of meaning.</em>
            </h2>
          </div>
          <div className="space-y-6 text-lg leading-relaxed">
            <p data-reveal>
              Mehndi is made from the dried leaves of the henna plant, ground and mixed into a paste, then drawn onto the skin with a fine cone. As it dries,
              it leaves a stain that deepens from orange to a rich, warm brown over the next day.
            </p>
            <p data-reveal>
              In Indian homes, mehndi marks the moments that matter: a wedding, a festival, the arrival of a child. The evening of mehndi is music,
              family and laughter, with the bride at its centre.
            </p>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-forest py-28 text-ivory md:py-36">
        <Mandala className="spin-slow pointer-events-none absolute -right-40 top-1/2 h-[700px] w-[700px] -translate-y-1/2 text-gold opacity-10" />
        <div className="container-x relative max-w-4xl text-center">
          <Label light className="justify-center">
            Artistic philosophy
          </Label>
          <p data-reveal className="mt-8 font-serif text-[clamp(1.8rem,3.8vw,3.2rem)] italic leading-snug">
            “We don’t rush a single line. The patience is part of the gift: hours of quiet work that become a memory for a lifetime.”
          </p>
          <Divider className="mx-auto mt-12 max-w-sm text-gold" />
          <p data-reveal className="mt-8 text-sm text-ivory/60">
            The artist’s name, story and portrait will appear here once the real brand details are confirmed.
          </p>
        </div>
      </section>

      <section className="bg-ivory py-28 md:py-36">
        <div className="container-x">
          <Label>Inspired by Indian traditions</Label>
          <h2 data-reveal className="h-section mt-6 max-w-[18ch] text-forest">
            Patterns borrowed from <em className="text-vermilion">palaces and festivals.</em>
          </h2>
          <ul className="mt-16 grid gap-10 md:grid-cols-3">
            {INSPIRATIONS.map(([img, t, s]) => (
              <li key={t}>
                <div data-reveal="img" className="arch aspect-[4/5] overflow-hidden">
                  <Img slug={img} sizes="(min-width: 768px) 30vw, 90vw" />
                </div>
                <h3 data-reveal className="mt-6 text-3xl text-forest">
                  {t}
                </h3>
                <p data-reveal className="mt-2 max-w-xs">
                  {s}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-beige/45 py-28 md:py-36">
        <div className="container-x grid gap-16 lg:grid-cols-[1fr_1.2fr]">
          <div className="relative">
            <Label>The importance of detail</Label>
            <h2 data-reveal className="h-section mt-6 text-forest">
              Every motif <em className="text-vermilion">means something.</em>
            </h2>
            <Paisley className="mt-12 hidden h-48 w-36 text-gold lg:block" />
          </div>
          <dl className="grid gap-px overflow-hidden rounded-sm bg-brown/15 sm:grid-cols-2">
            {DETAILS.map(([t, s]) => (
              <div key={t} data-reveal className="bg-ivory p-8 md:p-10">
                <Lotus className="h-6 w-11 text-gold" />
                <dt className="mt-6 font-serif text-3xl text-forest">{t}</dt>
                <dd className="mt-2">{s}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="bg-ivory py-28 md:py-36">
        <div className="container-x">
          <div className="mb-14 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <Label>Artistic gallery</Label>
              <h2 data-reveal className="h-section mt-6 text-forest">
                A few favourite <em className="text-vermilion">hands.</em>
              </h2>
            </div>
            <MoreLink to="/services">Explore our services</MoreLink>
          </div>
          <Masonry items={gallery} columns="columns-2 md:columns-3" />
        </div>
      </section>

      <CtaBand title="Let’s write your story in mehndi." />
    </Page>
  )
}
