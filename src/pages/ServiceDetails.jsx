import { Link, useParams } from 'react-router-dom'
import { ArrowRight, Check } from 'lucide-react'
import Page from '../components/layout/Page'
import Img from '../components/common/Img'
import { CtaBand, Label, PageHero } from '../components/common/Bits'
import Masonry from '../components/gallery/Masonry'
import { GALLERY } from '../data/gallery'
import { SERVICES, serviceBySlug } from '../data/services'
import NotFound from './NotFound'

export default function ServiceDetails() {
  const { slug } = useParams()
  const s = serviceBySlug(slug)
  if (!s) return <NotFound />
  const gallery = s.gallery.map((g) => GALLERY.find((x) => x.slug === g)).filter(Boolean)
  const related = SERVICES.filter((x) => x.slug !== s.slug).slice(0, 3)

  return (
    <Page title={s.title}>
      <PageHero crumbs={[{ label: 'Home', to: '/' }, { label: 'Services', to: '/services' }, { label: s.title }]} label="Service" hindi={s.hindi} title={s.title} lead={s.short} image={s.image}>
        <div data-reveal className="mt-10 flex flex-wrap items-center gap-5">
          <Link to={`/contact?service=${s.slug}`} className="btn-gold">
            Enquire for pricing <ArrowRight size={16} />
          </Link>
        </div>
      </PageHero>

      <section className="bg-ivory py-24 md:py-32">
        <div className="container-x grid gap-16 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <Label>About this service</Label>
            <p data-reveal className="mt-6 font-serif text-[clamp(1.6rem,2.8vw,2.4rem)] leading-snug text-forest">
              {s.description}
            </p>
          </div>
          <div className="rounded-sm bg-beige/45 p-8 md:p-10">
            <h2 className="label text-terracotta-ink">What is included</h2>
            <ul className="mt-6 space-y-4">
              {s.includes.map((x) => (
                <li key={x} data-reveal className="flex gap-3">
                  <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-forest text-marigold">
                    <Check size={14} />
                  </span>
                  {x}
                </li>
              ))}
            </ul>
            <p className="mt-8 border-t border-brown/15 pt-6 text-sm text-brown/85">Pricing: enquire for pricing. Rates depend on coverage, the number of people and the location.</p>
          </div>
        </div>
        <div className="container-x mt-24">
          <Label>Related work</Label>
          <div className="mt-10">
            <Masonry items={gallery} columns="columns-2 md:columns-4" />
          </div>
        </div>
      </section>

      <section className="bg-beige/45 py-24 md:py-32">
        <div className="container-x">
          <Label>Related services</Label>
          <ul className="mt-10 grid gap-8 md:grid-cols-3">
            {related.map((r) => (
              <li key={r.slug}>
                <Link to={`/services/${r.slug}`} className="group block" data-cursor="Discover">
                  <div data-reveal="img" className="aspect-[4/3] overflow-hidden">
                    <Img slug={r.image} sizes="(min-width: 768px) 30vw, 90vw" className="transition-transform duration-[1.2s] group-hover:scale-105" />
                  </div>
                  <h3 className="mt-5 text-3xl text-forest group-hover:text-vermilion">{r.title}</h3>
                  <p className="mt-1 text-[15px]">{r.short}</p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <CtaBand />
    </Page>
  )
}
