import { Link, useParams } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import Page from '../components/layout/Page'
import Img from '../components/common/Img'
import { CtaBand, Label, PageHero } from '../components/common/Bits'
import Masonry from '../components/gallery/Masonry'
import { CATEGORIES, categoryBySlug, imagesIn } from '../data/gallery'
import NotFound from './NotFound'

export default function GalleryCategory() {
  const { category } = useParams()
  const c = categoryBySlug(category)
  if (!c) return <NotFound />
  const items = imagesIn(c.slug)
  const related = CATEGORIES.filter((x) => x.slug !== c.slug).slice(0, 3)

  return (
    <Page title={`${c.name} Mehndi`}>
      <PageHero
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Gallery', to: '/gallery' }, { label: c.name }]}
        label={`${items.length} designs`}
        hindi={c.hindi}
        title={c.title}
        lead={c.short}
        image={c.hero}
      />
      <section className="bg-ivory py-24 md:py-32">
        <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:items-start">
          <Label>About this style</Label>
          <p data-reveal className="font-serif text-[clamp(1.6rem,3vw,2.5rem)] leading-snug text-forest">
            {c.intro}
          </p>
        </div>
        <div className="container-x mt-20">
          <Masonry items={items} columns="columns-2 md:columns-3" />
        </div>
      </section>

      <section className="bg-beige/45 py-24 md:py-32">
        <div className="container-x">
          <Label>Related styles</Label>
          <ul className="mt-10 grid gap-8 md:grid-cols-3">
            {related.map((r) => (
              <li key={r.slug}>
                <Link to={`/gallery/${r.slug}`} className="group block" data-cursor="Explore">
                  <div data-reveal="img" className="arch aspect-[4/5] overflow-hidden">
                    <Img slug={r.cover} sizes="(min-width: 768px) 30vw, 90vw" className="transition-transform duration-[1.2s] group-hover:scale-105" />
                  </div>
                  <p className="mt-5 flex items-center justify-between font-serif text-3xl text-forest">
                    {r.name}
                    <ArrowUpRight className="transition-transform duration-500 group-hover:rotate-45" />
                  </p>
                  <p className="deva text-terracotta-ink">{r.hindi}</p>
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
