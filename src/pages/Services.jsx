import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import Page from '../components/layout/Page'
import Img from '../components/common/Img'
import { CtaBand, PageHero } from '../components/common/Bits'
import { SERVICES } from '../data/services'

export default function Services() {
  return (
    <Page title="Services">
      <PageHero
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Services' }]}
        label="Services"
        hindi="सेवाएँ"
        title="Mehndi for every celebration."
        lead="From the bride’s full hands and feet to quick designs for a hundred guests. Every service is priced on enquiry, once we know your occasion."
        image="apply-red"
      />
      <section className="bg-ivory py-20 md:py-28">
        <ul className="container-x divide-y divide-brown/15 border-y border-brown/15">
          {SERVICES.map((s, i) => (
            <li key={s.slug}>
              <Link
                to={`/services/${s.slug}`}
                className="group grid items-center gap-6 py-8 md:grid-cols-[80px_1fr_1.2fr_220px_48px] md:gap-10 md:py-10"
                data-cursor="Discover"
              >
                <span className="label text-terracotta-ink">{String(i + 1).padStart(2, '0')}</span>
                <div>
                  <h2 className="text-[clamp(2rem,3.4vw,3rem)] leading-tight text-forest transition-colors group-hover:text-vermilion">{s.title}</h2>
                  <p className="deva mt-1 text-terracotta-ink">{s.hindi}</p>
                </div>
                <div>
                  <p className="max-w-md text-[15px] leading-relaxed">{s.short}</p>
                  <p className="label mt-4 text-[10px] text-brown/60">Enquire for pricing</p>
                </div>
                <div className="arch aspect-[4/3] overflow-hidden md:aspect-[4/5]">
                  <Img slug={s.image} sizes="(min-width: 768px) 220px, 90vw" className="transition-transform duration-[1.2s] ease-[var(--ease-silk)] group-hover:scale-110" />
                </div>
                <span className="hidden h-12 w-12 place-items-center rounded-full border border-brown/20 transition-all duration-500 group-hover:rotate-45 group-hover:border-vermilion group-hover:bg-vermilion group-hover:text-ivory md:grid">
                  <ArrowUpRight size={18} />
                </span>
                <span className="label text-vermilion md:hidden">Learn more →</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
      <CtaBand />
    </Page>
  )
}
