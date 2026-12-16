import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { NAV } from '../../data/navigation'
import { Mandala } from '../common/Ornaments'

export function Wordmark({ light = true, small = false }) {
  return (
    <span className={`flex items-baseline gap-2.5 ${light ? 'text-ivory' : 'text-forest'}`}>
      <span className={`font-serif font-medium tracking-[0.22em] ${small ? 'text-xl' : 'text-[22px] sm:text-2xl'}`}>RANGRAAS</span>
      <span className="deva text-[15px] text-gold">रंगरास</span>
    </span>
  )
}

export default function Header() {
  const { pathname } = useLocation()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 60)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  useEffect(() => setOpen(false), [pathname])
  useEffect(() => {
    document.documentElement.style.overflow = open ? 'hidden' : ''
    const esc = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', esc)
    return () => window.removeEventListener('keydown', esc)
  }, [open])

  const solid = scrolled && !open
  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div
        className={`overflow-hidden bg-forest text-center text-gold transition-[height] duration-500 ${scrolled ? 'h-0' : 'h-8'}`}
        aria-hidden={scrolled}
      >
        <p className="label flex h-8 items-center justify-center gap-3 text-[10px] sm:text-[11px]">
          <span aria-hidden="true">✦</span> Celebrating the beauty of Indian mehndi <span aria-hidden="true">✦</span>
        </p>
      </div>
      <div
        className={`transition-[background,box-shadow,padding] duration-500 ${
          solid ? 'bg-ivory/92 py-3 shadow-[0_1px_0_rgba(69,49,40,.12)] backdrop-blur-md' : 'bg-transparent py-5'
        }`}
      >
        <nav className="container-x flex items-center justify-between gap-6" aria-label="Main">
          <Link to="/" aria-label="RANGRAAS home" className="relative z-10">
            <Wordmark light={!solid} small={solid} />
          </Link>
          <ul className="hidden items-center gap-7 xl:flex">
            {NAV.map((n) => (
              <li key={n.to}>
                <NavLink
                  to={n.to}
                  end={n.to === '/'}
                  className={({ isActive }) =>
                    `link-u whitespace-nowrap pb-1 text-[13px] tracking-[0.06em] transition-colors ${solid ? 'text-brown hover:text-forest' : 'text-ivory/85 hover:text-ivory'} ${
                      isActive ? (solid ? '!text-vermilion' : '!text-marigold') : ''
                    }`
                  }
                >
                  {n.label}
                </NavLink>
              </li>
            ))}
          </ul>
          <div className="flex items-center gap-3">
            <Link to="/contact" className={`hidden whitespace-nowrap sm:inline-flex ${solid ? 'btn-dark !py-2.5' : 'btn-gold !py-2.5'}`}>
              Book Your Appointment
            </Link>
            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              className={`relative z-10 grid h-11 w-11 place-items-center rounded-full border xl:hidden ${
                solid ? 'border-brown/25 text-forest' : 'border-ivory/30 text-ivory'
              }`}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? 'Close menu' : 'Open menu'}
            >
              {open ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </nav>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className="fixed inset-0 -z-0 flex flex-col overflow-hidden bg-forest text-ivory xl:hidden"
            initial={{ clipPath: 'circle(0% at 92% 6%)' }}
            animate={{ clipPath: 'circle(150% at 92% 6%)' }}
            exit={{ clipPath: 'circle(0% at 92% 6%)' }}
            transition={{ duration: 0.7, ease: [0.65, 0, 0.35, 1] }}
          >
            <div className="jaali pointer-events-none absolute inset-0 text-gold opacity-[0.06]" />
            <Mandala className="spin-slow pointer-events-none absolute -bottom-40 -right-40 h-[520px] w-[520px] text-gold opacity-20" />
            <ul className="container-x relative mt-32 flex flex-col gap-2">
              {[...NAV, { label: 'Our Process', to: '/our-process' }].map((n, i) => (
                <motion.li
                  key={n.to}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.25 + i * 0.06, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                >
                  <NavLink
                    to={n.to}
                    end={n.to === '/'}
                    className={({ isActive }) => `block py-1.5 font-serif text-[2.4rem] leading-tight ${isActive ? 'text-marigold' : ''}`}
                  >
                    {n.label}
                  </NavLink>
                </motion.li>
              ))}
            </ul>
            <motion.div
              className="container-x relative mt-auto pb-10"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7 }}
            >
              <Link to="/contact" className="btn-gold w-full">
                Book Your Appointment
              </Link>
              <p className="deva mt-6 text-center text-gold">हर हाथ में एक कहानी</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
