import { Suspense, lazy, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { gsap, ScrollTrigger, isDesktop, reducedMotion } from '../../lib/gsap'
import Img from '../common/Img'
import { Toran } from '../common/Ornaments'

const HaveliScene = lazy(() => import('../three/HaveliScene'))

const webgl = () => {
  try {
    const c = document.createElement('canvas')
    return !!(c.getContext('webgl2') || c.getContext('webgl'))
  } catch {
    return false
  }
}

const LINES = ['An art that', 'lives in every', 'story.']

/**
 * Section 3: the 3D haveli entrance. The section pins for one extra screen while the camera walks
 * through the first arch; the text lifts away and the scene fades into the ivory section below.
 * Reduced motion and devices without WebGL keep the photo version underneath.
 */
export default function Hero({ ready }) {
  const root = useRef(null)
  const progress = useRef(0)
  const pointer = useRef({ x: 0, y: 0 })
  const [use3D, setUse3D] = useState(false)
  const [lite, setLite] = useState(false)
  const [active, setActive] = useState(true)
  const [sceneReady, setSceneReady] = useState(false)

  // Build the 3D scene on the visitor's first input (pointer, touch, wheel, key or scroll), not on load:
  // the photo hero shows meanwhile, and the page stays light for people who never interact.
  useEffect(() => {
    if (!ready || reducedMotion() || !webgl()) return
    setLite(!isDesktop())
    const evts = ['pointermove', 'pointerdown', 'touchstart', 'wheel', 'keydown', 'scroll']
    const start = () => {
      evts.forEach((e) => window.removeEventListener(e, start))
      setUse3D(true)
    }
    evts.forEach((e) => window.addEventListener(e, start, { passive: true, once: true }))
    return () => evts.forEach((e) => window.removeEventListener(e, start))
  }, [ready])

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setActive(e.isIntersecting), { rootMargin: '100px' })
    io.observe(root.current)
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    if (!isDesktop()) return
    const el = root.current
    const move = (e) => {
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1
      pointer.current.y = -((e.clientY / window.innerHeight) * 2 - 1)
    }
    el.addEventListener('pointermove', move, { passive: true })
    return () => el.removeEventListener('pointermove', move)
  }, [])

  // intro: words rise once the loader has opened
  useLayoutEffect(() => {
    if (reducedMotion()) return
    const ctx = gsap.context(() => {
      if (!ready) {
        // hidden behind the loader until it opens
        gsap.set('.hero-in', { opacity: 0 })
        gsap.set('.hero-line > span', { yPercent: 105 })
        return
      }
      gsap
        .timeline({ delay: 0.15 })
        .fromTo('.hero-line > span', { yPercent: 105 }, { yPercent: 0, duration: 1.3, stagger: 0.12, ease: 'power4.out' })
        .fromTo('.hero-in', { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 1, stagger: 0.1 }, 0.55)
    }, root)
    return () => ctx.revert()
  }, [ready])

  // scroll: pin, dolly, fade to ivory
  useLayoutEffect(() => {
    if (reducedMotion()) return
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: root.current,
          start: 'top top',
          end: '+=100%',
          pin: true,
          scrub: 0.6,
          onUpdate: (st) => (progress.current = st.progress),
        },
      })
      tl.to('.hero-copy', { y: -120, opacity: 0, ease: 'none', duration: 0.5 }, 0)
        .to('.hero-cue', { opacity: 0, duration: 0.15 }, 0)
        .to('.hero-photo', { scale: 1.25, ease: 'none', duration: 1 }, 0)
        .to('.hero-toran', { yPercent: -60, opacity: 0, ease: 'none', duration: 0.7 }, 0)
        .to('.hero-fade', { opacity: 1, ease: 'power1.in', duration: 0.3 }, 0.7)
    }, root)
    return () => ctx.revert()
  }, [])

  useEffect(() => {
    if (sceneReady) ScrollTrigger.refresh()
  }, [sceneReady])

  return (
    <section ref={root} className="relative h-[100svh] min-h-[600px] overflow-hidden bg-forest text-ivory" aria-label="Welcome to RANGRAAS">
      {/* photo version: shown first, and kept for reduced motion or no WebGL */}
      <div className="absolute inset-0">
        <Img slug="arch-courtyard" sizes="100vw" eager className="hero-photo origin-[50%_45%] opacity-55" alt="" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_40%,transparent_10%,rgba(23,41,31,.85)_70%)]" />
      </div>

      {use3D && (
        <div className={`absolute inset-0 transition-opacity duration-[1600ms] ${sceneReady ? 'opacity-100' : 'opacity-0'}`} aria-hidden="true">
          <Suspense fallback={null}>
            <HaveliScene progress={progress} pointer={pointer} active={active} lite={lite} onReady={() => setSceneReady(true)} />
          </Suspense>
        </div>
      )}

      {!sceneReady && <Toran strands={28} className="hero-toran pointer-events-none absolute inset-x-0 top-24 h-28 w-full md:top-28 md:h-36" />}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-forest via-forest/60 to-transparent" />

      <div className="hero-copy container-x relative flex h-full flex-col justify-end pb-24 md:pb-20">
        <p className="hero-in deva text-xl text-marigold md:text-2xl">हर हाथ में एक कहानी</p>
        <h1 className="mt-3 font-serif font-medium uppercase leading-[0.92] tracking-[0.01em] text-[clamp(2.7rem,8.4vw,7.6rem)]">
          {LINES.map((l, i) => (
            <span key={l} className="hero-line block overflow-hidden pb-[0.06em]">
              <span className={`block ${i === 2 ? 'italic text-marigold normal-case' : ''}`}>{i === 2 ? 'Story.' : l}</span>
            </span>
          ))}
        </h1>
        <div className="mt-8 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <p className="hero-in max-w-md text-base leading-relaxed text-ivory/80 md:text-lg">
            Celebrating the timeless beauty of Indian mehndi through intricate artistry, tradition and unforgettable moments.
          </p>
          <div className="hero-in flex flex-wrap gap-3">
            <Link to="/about" className="btn-gold">
              Discover Our Art <ArrowRight size={16} />
            </Link>
            <Link to="/gallery" className="btn-line text-ivory">
              Explore Our Gallery
            </Link>
          </div>
        </div>
      </div>

      <div className="hero-cue hero-in pointer-events-none absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 md:flex" aria-hidden="true">
        <span className="label text-[10px] text-ivory/60">Scroll to enter</span>
        <span className="relative h-10 w-6 rounded-full border border-ivory/40">
          <span className="absolute left-1/2 top-2 h-2 w-1 -translate-x-1/2 rounded-full bg-marigold" style={{ animation: 'scroll-dot 1.8s ease-in-out infinite' }} />
        </span>
      </div>

      <div className="hero-fade pointer-events-none absolute inset-0 bg-ivory opacity-0" />
    </section>
  )
}
