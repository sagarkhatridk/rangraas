import Page from '../components/layout/Page'
import Img from '../components/common/Img'
import { CtaBand, Label, PageHero } from '../components/common/Bits'
import { Divider, Toran } from '../components/common/Ornaments'
import Masonry from '../components/gallery/Masonry'
import { GALLERY } from '../data/gallery'

const DESIGNS = [
  ['bridal-red-dupatta', 'Classic red bridal', 'Dense coverage from fingertip to wrist, with a deep, even stain.'],
  ['bridal-initials', 'Personal & hidden', 'Initials, dates and symbols tucked into the pattern.'],
  ['bridal-shakha', 'Bengali shakha-pola brides', 'Bold, rounded motifs that sit beautifully with bangles.'],
]
const INSPO = [
  ['Your story', 'How you met, a favourite place, your families’ symbols.'],
  ['Your outfit', 'We match the density and motifs to your lehenga or saree.'],
  ['Your comfort', 'Coverage and timing planned around your wedding schedule.'],
]

export default function BridalMehndi() {
  const full = ['bridal-pink', 'feet-marigold', 'raj-arm', 'bridal-sequins', 'feet-mandala', 'bridal-red-saree', 'feet-anklet', 'bridal-lehenga'].map((s) =>
    GALLERY.find((g) => g.slug === s),
  )
  return (
    <Page title="Bridal Mehndi">
      <PageHero
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Bridal Mehndi' }]}
        label="Bridal mehndi"
        hindi="आपकी शादी, आपकी कहानी"
        title="Your wedding. Your story. Your mehndi."
        lead="Bridal mehndi is the most personal design you will ever wear. We plan it with you, from the first sketch to the last fingertip."
        image="bridal-open-palms"
      />

      <section className="relative overflow-hidden bg-ivory py-28 md:py-36">
        <Toran strands={30} className="pointer-events-none absolute inset-x-0 -top-1 h-24 w-full md:h-32" />
        <div className="container-x grid gap-16 pt-10 lg:grid-cols-2 lg:items-center">
          <div>
            <Label>The bridal mehndi</Label>
            <h2 data-reveal className="h-section mt-6 text-forest">
              The evening before, <em className="text-vermilion">the story begins.</em>
            </h2>
            <p data-reveal className="mt-8 max-w-lg text-lg leading-relaxed">
              Traditionally drawn the day before the wedding, bridal mehndi takes hours of quiet, careful work. Many families say the deeper the colour, the
              deeper the love. We simply make sure every line is worth waiting for.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div data-reveal="img" className="arch aspect-[3/4] overflow-hidden">
              <Img slug="bridal-bangles" sizes="(min-width: 1024px) 24vw, 45vw" />
            </div>
            <div data-reveal="img" className="mt-16 aspect-[3/4] overflow-hidden">
              <Img slug="feet-hands" sizes="(min-width: 1024px) 24vw, 45vw" />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-forest py-28 text-ivory md:py-36">
        <div className="container-x">
          <Label light>Traditional bridal designs</Label>
          <ul className="mt-12 grid gap-10 md:grid-cols-3">
            {DESIGNS.map(([img, t, s], i) => (
              <li key={img} className={i === 1 ? 'md:mt-20' : ''}>
                <div data-reveal="img" className="aspect-[3/4] overflow-hidden">
                  <Img slug={img} sizes="(min-width: 768px) 30vw, 90vw" />
                </div>
                <h3 data-reveal className="mt-6 text-3xl">
                  {t}
                </h3>
                <p data-reveal className="mt-2 text-ivory/70">
                  {s}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-ivory py-28 md:py-36">
        <div className="container-x">
          <Label>Full hand, arm &amp; feet</Label>
          <h2 data-reveal className="h-section mt-6 max-w-[16ch] text-forest">
            From fingertip <em className="text-vermilion">to elbow, and beyond.</em>
          </h2>
          <div className="mt-14">
            <Masonry items={full} />
          </div>
        </div>
      </section>

      <section className="grain relative overflow-hidden bg-mehndi py-28 text-ivory md:py-36">
        <div className="container-x grid gap-16 lg:grid-cols-[1.1fr_1fr] lg:items-center">
          <div data-reveal="img" className="aspect-[4/3] overflow-hidden" data-cursor="Detail">
            <Img slug="bridal-ring-detail" sizes="(min-width: 1024px) 50vw, 92vw" />
          </div>
          <div>
            <Label light>Intricate design details</Label>
            <h2 data-reveal className="h-section mt-6">Lines finer than a thread.</h2>
            <p data-reveal className="mt-6 max-w-md text-lg text-ivory/75">
              Nets, dots, shading and tiny repeating motifs fill every gap, so the design reads beautifully from across the room and up close in photographs.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-beige/45 py-28 md:py-36">
        <div className="container-x">
          <Label>Personalised design inspiration</Label>
          <h2 data-reveal className="h-section mt-6 max-w-[18ch] text-forest">
            Designed around <em className="text-vermilion">you.</em>
          </h2>
          <ol className="mt-14 grid gap-6 md:grid-cols-3">
            {INSPO.map(([t, s], i) => (
              <li key={t} data-reveal className="border-t border-brown/20 pt-8">
                <span className="font-serif text-6xl text-gold/60">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="mt-4 text-3xl text-forest">{t}</h3>
                <p className="mt-2">{s}</p>
              </li>
            ))}
          </ol>
          <Divider className="mt-20 text-gold" />
        </div>
      </section>

      <CtaBand title="Every bride deserves a story written in mehndi." text="Tell us about your wedding and we’ll begin planning your bridal design." />
    </Page>
  )
}
