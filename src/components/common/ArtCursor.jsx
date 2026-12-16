import { useEffect, useRef, useState } from 'react'
import { gsap, isDesktop, reducedMotion } from '../../lib/gsap'

/**
 * A gold ring with a label that follows the pointer, only inside elements marked data-cursor="Label".
 * Desktop with a mouse only; everywhere else the normal cursor stays.
 */
export default function ArtCursor() {
  const ref = useRef(null)
  const [label, setLabel] = useState('')
  const [on, setOn] = useState(false)

  useEffect(() => {
    if (!isDesktop() || reducedMotion()) return
    document.documentElement.classList.add('has-art-cursor')
    const el = ref.current
    const xTo = gsap.quickTo(el, 'x', { duration: 0.35, ease: 'power3' })
    const yTo = gsap.quickTo(el, 'y', { duration: 0.35, ease: 'power3' })
    const move = (e) => {
      xTo(e.clientX)
      yTo(e.clientY)
      const t = e.target.closest?.('[data-cursor]')
      setOn(!!t)
      if (t) setLabel(t.getAttribute('data-cursor'))
    }
    window.addEventListener('pointermove', move, { passive: true })
    return () => {
      window.removeEventListener('pointermove', move)
      document.documentElement.classList.remove('has-art-cursor')
    }
  }, [])

  return (
    <div ref={ref} className="pointer-events-none fixed left-0 top-0 z-[70] hidden lg:block" aria-hidden="true">
      <div
        className={`grid h-24 w-24 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-gold bg-forest/70 text-center backdrop-blur-sm transition-[opacity,transform] duration-300 ${
          on ? 'scale-100 opacity-100' : 'scale-50 opacity-0'
        }`}
      >
        <span className="label text-[10px] text-ivory">{label}</span>
      </div>
    </div>
  )
}
