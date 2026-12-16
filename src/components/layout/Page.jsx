import { useLayoutEffect, useRef } from 'react'
import { gsap, ScrollTrigger, reducedMotion } from '../../lib/gsap'
import Footer from './Footer'

/**
 * Reveals the [data-reveal] elements inside `ref` as they scroll in: text rises, images unveil from below.
 * Page runs it for the whole route; sections mounted later (the staged home sections) run it for themselves.
 */
export function useReveals(ref, deps = []) {
  useLayoutEffect(() => {
    if (reducedMotion() || !ref.current) return
    const ctx = gsap.context(() => {
      const items = gsap.utils.toArray('[data-reveal]', ref.current)
      if (!items.length) return
      ScrollTrigger.batch(items, {
        start: 'top 88%',
        once: true,
        onEnter: (batch) => {
          const text = batch.filter((el) => el.dataset.reveal !== 'img')
          const imgs = batch.filter((el) => el.dataset.reveal === 'img')
          if (text.length) gsap.to(text, { opacity: 1, y: 0, duration: 1.1, stagger: 0.08 })
          imgs.forEach((el, i) => {
            // explicit four-value insets: the computed start value is shortened by the browser and won't tween
            gsap.fromTo(
              el,
              { clipPath: 'inset(100% 0% 0% 0%)' },
              { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.4, ease: 'power4.out', delay: i * 0.1 },
            )
            const img = el.querySelector('img')
            if (img) gsap.fromTo(img, { scale: 1.18 }, { scale: 1, duration: 1.8, ease: 'power3.out', delay: i * 0.1 })
          })
        },
      })
    }, ref)
    return () => ctx.revert()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps)
}

/**
 * Every route renders inside <Page>. It resets the scroll, sets the document title and runs the scroll reveals.
 */
export default function Page({ title, children, footer = true }) {
  const ref = useRef(null)

  useLayoutEffect(() => {
    document.title = title ? `${title} | RANGRAAS` : 'RANGRAAS | Indian Mehndi Artistry (concept)'
    window.scrollTo(0, 0)
  }, [title])

  useReveals(ref, [title])

  // Web fonts load without blocking the first paint, so text can change height once they arrive:
  // re-measure the scroll triggers then. (ScrollTrigger already re-measures on window load by itself.)
  useLayoutEffect(() => {
    if (reducedMotion()) return
    let live = true
    document.fonts?.ready.then(() => live && ScrollTrigger.refresh())
    return () => {
      live = false
    }
  }, [title])

  return (
    <div ref={ref}>
      <main id="main">{children}</main>
      {footer && <Footer />}
    </div>
  )
}
