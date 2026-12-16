import { Link } from 'react-router-dom'
import { CONTACT_PLACEHOLDER, NAV, SOCIAL } from '../../data/navigation'
import { CATEGORIES } from '../../data/gallery'
import { Divider, Mandala } from '../common/Ornaments'
import { Wordmark } from '../navigation/Header'

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-forest text-ivory/80">
      <div className="h-3 w-full bg-[repeating-linear-gradient(90deg,#B89555_0_12px,transparent_12px_18px,#E8A832_18px_24px,transparent_24px_30px)] opacity-70" aria-hidden="true" />
      <Mandala className="pointer-events-none absolute -right-48 -top-48 h-[560px] w-[560px] text-gold opacity-[0.07]" />
      <div className="container-x relative pt-20 pb-10">
        <div className="grid gap-14 lg:grid-cols-[1.3fr_1fr_1fr_1fr]">
          <div>
            <Wordmark />
            <p className="mt-5 max-w-xs font-serif text-2xl italic leading-snug text-ivory">“Har haath mein ek kahaani.”</p>
            <p className="mt-2 text-sm text-ivory/60">Every hand tells a story.</p>
            <p className="mt-6 max-w-sm text-sm leading-relaxed">
              Indian mehndi artistry for brides, families and every celebration, rooted in tradition and drawn with care.
            </p>
          </div>
          <div>
            <h2 className="label mb-5 text-gold">Explore</h2>
            <ul className="space-y-2.5 text-[15px]">
              {[...NAV, { label: 'Our Process', to: '/our-process' }].map((n) => (
                <li key={n.to}>
                  <Link to={n.to} className="link-u hover:text-ivory">
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="label mb-5 text-gold">Mehndi styles</h2>
            <ul className="space-y-2.5 text-[15px]">
              {CATEGORIES.map((c) => (
                <li key={c.slug}>
                  <Link to={`/gallery/${c.slug}`} className="link-u hover:text-ivory">
                    {c.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="label mb-5 text-gold">Visit &amp; follow</h2>
            <ul className="space-y-2.5 text-[15px] text-ivory/60">
              {Object.values(CONTACT_PLACEHOLDER).map((v) => (
                <li key={v}>{v}</li>
              ))}
            </ul>
            <ul className="mt-6 flex flex-wrap gap-2">
              {SOCIAL.map((s) => (
                <li key={s}>
                  <span className="inline-block rounded-full border border-ivory/20 px-3.5 py-1.5 text-xs text-ivory/60" title={`${s}: account to be added`}>
                    {s}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <Divider className="mt-16 text-gold" />
        <div className="mt-8 flex flex-col gap-3 text-xs text-ivory/65 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} RANGRAAS. A concept website for a fictional brand.</p>
          <p>
            Photos are placeholders from Pexels and Unsplash · Designed and built by{' '}
            <a href="https://www.actoelevate.com" className="link-u text-ivory/70 hover:text-ivory" target="_blank" rel="noopener noreferrer">
              ActoElevate
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}
