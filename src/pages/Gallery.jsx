import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { LayoutGroup, motion } from 'framer-motion'
import Page from '../components/layout/Page'
import { CtaBand, PageHero } from '../components/common/Bits'
import Masonry from '../components/gallery/Masonry'
import { CATEGORIES, GALLERY } from '../data/gallery'

/** The full gallery: filter by style, masonry layout, full-screen lightbox. */
export default function Gallery() {
  const [cat, setCat] = useState('all')
  const items = useMemo(() => (cat === 'all' ? GALLERY : GALLERY.filter((g) => g.category === cat)), [cat])
  const filters = [{ slug: 'all', name: 'All' }, ...CATEGORIES]

  return (
    <Page title="Mehndi Gallery">
      <PageHero
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Gallery' }]}
        label="Mehndi gallery"
        hindi="चित्रशाला"
        title="Stories written in patterns."
        lead="Bridal, traditional, Rajasthani, Arabic, Indo-Arabic, minimal and festive mehndi. Choose a style, then open any photo to see it in full."
        image="bridal-palms-gold"
      />
      <section className="bg-ivory py-16 md:py-24">
        <div className="container-x">
          <div className="sticky top-[68px] z-20 -mx-5 mb-10 bg-ivory/90 px-5 py-4 backdrop-blur-md sm:mx-0 sm:px-0">
            <LayoutGroup>
              <div role="group" aria-label="Filter by style" className="flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none]">
                {filters.map((f) => {
                  const on = cat === f.slug
                  const count = f.slug === 'all' ? GALLERY.length : GALLERY.filter((g) => g.category === f.slug).length
                  return (
                    <button
                      key={f.slug}
                      type="button"
                      onClick={() => setCat(f.slug)}
                      aria-pressed={on}
                      className={`relative shrink-0 rounded-full px-5 py-2.5 text-sm transition-colors ${on ? 'text-ivory' : 'text-brown hover:text-forest'}`}
                    >
                      {on && <motion.span layoutId="chip" className="absolute inset-0 rounded-full bg-forest" transition={{ type: 'spring', stiffness: 380, damping: 32 }} />}
                      <span className="relative">
                        {f.name} <span className="opacity-80">{count}</span>
                      </span>
                    </button>
                  )
                })}
              </div>
            </LayoutGroup>
          </div>
          <p className="sr-only" aria-live="polite">
            Showing {items.length} photos
          </p>
          <Masonry key={cat} items={items} animate />
          {cat !== 'all' && (
            <p className="mt-12 text-center">
              <Link to={`/gallery/${cat}`} className="btn-dark">
                More about {CATEGORIES.find((c) => c.slug === cat).name} mehndi
              </Link>
            </p>
          )}
        </div>
      </section>
      <CtaBand />
    </Page>
  )
}
