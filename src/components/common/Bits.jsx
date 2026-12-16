import { Link } from 'react-router-dom'
import { ArrowRight, ChevronRight } from 'lucide-react'
import Img from './Img'
import { ArchOutline, Divider, Mandala, Toran } from './Ornaments'

/** Small uppercase label with gold diamonds. */
export function Label({ children, className = '', light = false }) {
  return (
    <p data-reveal className={`label flex items-center gap-3 ${light ? 'text-gold' : 'text-terracotta-ink'} ${className}`}>
      <span className="h-1.5 w-1.5 rotate-45 bg-current" aria-hidden="true" />
      {children}
    </p>
  )
}

export function Breadcrumb({ items }) {
  return (
    <nav aria-label="Breadcrumb" className="text-[13px] text-ivory/70">
      <ol className="flex flex-wrap items-center gap-1.5">
        {items.map((it, i) => (
          <li key={it.label} className="flex items-center gap-1.5">
            {i > 0 && <ChevronRight size={13} className="opacity-50" aria-hidden="true" />}
            {it.to ? (
              <Link to={it.to} className="link-u hover:text-ivory">
                {it.label}
              </Link>
            ) : (
              <span aria-current="page" className="text-marigold">
                {it.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  )
}

/**
 * Inner-page opening: dark green band, a big serif title on the left and a photo in a Mughal arch on the right,
 * with a slowly turning mandala behind it.
 */
export function PageHero({ label, title, hindi, lead, image, crumbs, children }) {
  return (
    <section className="grain relative overflow-hidden bg-forest pt-40 pb-20 text-ivory md:pt-48 md:pb-28">
      <div className="jaali pointer-events-none absolute inset-0 text-gold opacity-[0.045]" />
      <Mandala className="spin-slow pointer-events-none absolute -left-56 top-10 h-[640px] w-[640px] text-gold opacity-[0.08]" />
      <div className="container-x relative grid items-end gap-12 lg:grid-cols-[1.25fr_1fr]">
        <div>
          {crumbs && <Breadcrumb items={crumbs} />}
          {label && <Label light className="mt-6">{label}</Label>}
          {hindi && (
            <p data-reveal className="deva mt-5 text-2xl text-marigold">
              {hindi}
            </p>
          )}
          <h1 data-reveal className="display mt-4 max-w-[14ch]">
            {title}
          </h1>
          {lead && (
            <p data-reveal className="mt-8 max-w-xl text-lg leading-relaxed text-ivory/75">
              {lead}
            </p>
          )}
          {children}
        </div>
        {image && (
          <div className="relative mx-auto w-full max-w-[440px]">
            <div data-reveal="img" className="arch aspect-[5/7] overflow-hidden">
              <Img slug={image} sizes="(min-width: 1024px) 440px, 90vw" eager />
            </div>
            <ArchOutline className="pointer-events-none absolute -inset-3 h-[calc(100%+24px)] w-[calc(100%+24px)] text-gold/60" />
          </div>
        )}
      </div>
    </section>
  )
}

/** The closing booking band used on most pages. */
export function CtaBand({
  title = "Let's create something beautiful for your celebration.",
  text = "Share your special occasion with us and let's begin planning your mehndi experience.",
}) {
  return (
    <section className="relative overflow-hidden bg-mehndi py-28 text-center text-ivory md:py-36">
      <Toran strands={26} className="pointer-events-none absolute inset-x-0 -top-1 mx-auto h-28 w-full max-w-none md:h-36" />
      <Mandala className="spin-slow pointer-events-none absolute left-1/2 top-1/2 h-[900px] w-[900px] -translate-x-1/2 -translate-y-1/2 text-gold opacity-[0.07]" />
      <div className="container-x relative">
        <p data-reveal className="deva text-xl text-marigold">
          आइए, कुछ सुंदर रचें
        </p>
        <h2 data-reveal className="h-section mx-auto mt-5 max-w-[18ch]">
          {title}
        </h2>
        <p data-reveal className="mx-auto mt-6 max-w-xl text-lg text-ivory/75">
          {text}
        </p>
        <div data-reveal className="mt-10">
          <Link to="/contact" className="btn-gold">
            Book Your Appointment <ArrowRight size={16} />
          </Link>
        </div>
        <Divider className="mx-auto mt-16 max-w-md text-gold" />
      </div>
    </section>
  )
}

export function MoreLink({ to, children, light = false }) {
  return (
    <Link to={to} className={`group inline-flex items-center gap-3 label ${light ? 'text-marigold' : 'text-vermilion'}`}>
      <span className="link-u pb-1">{children}</span>
      <ArrowRight size={15} className="transition-transform duration-300 group-hover:translate-x-1" />
    </Link>
  )
}
