import { useEffect, useRef, useState } from 'react'
import Page, { useReveals } from '../components/layout/Page'
import { CtaBand } from '../components/common/Bits'
import Hero from '../components/home/Hero'
import Intro from '../components/home/Intro'
import StorySequence from '../components/home/StorySequence'
import Signature from '../components/home/Signature'
import MandalaReveal from '../components/home/MandalaReveal'
import BridalStory from '../components/home/BridalStory'
import ProcessScroll from '../components/home/ProcessScroll'
import GalleryPreview from '../components/home/GalleryPreview'
import Philosophy from '../components/home/Philosophy'
import Testimonials from '../components/home/Testimonials'
import { useIntroDone } from '../App'

// Below the first screen, in page order. They mount one per task after the first paint (see Staged).
const LATER = [StorySequence, Signature, MandalaReveal, BridalStory, ProcessScroll, GalleryPreview, Philosophy, Testimonials, CtaBand]

/** One deferred section, with its own scroll reveals (Page's reveal pass ran before it existed). */
function Section({ Comp }) {
  const ref = useRef(null)
  useReveals(ref)
  return (
    <div ref={ref}>
      <Comp />
    </div>
  )
}

/**
 * Mounting the whole home page at once (hundreds of SVG nodes, five scroll pins) was a single
 * ~1.2 s task on a mid-range phone, and nothing painted until it finished. Here the hero paints first,
 * then each later section mounts in its own short task, top to bottom, so the pins are created in page order.
 */
function Staged() {
  const [n, setN] = useState(0)
  useEffect(() => {
    if (n >= LATER.length) return
    const id = setTimeout(() => setN((v) => v + 1), n === 0 ? 60 : 16)
    return () => clearTimeout(id)
  }, [n])
  return (
    <>
      {LATER.slice(0, n).map((Comp, i) => (
        <Section key={i} Comp={Comp} />
      ))}
      {/* keeps the footer off the first screen while the sections are still arriving */}
      {n < LATER.length && <div className="h-[100svh] bg-ivory" aria-hidden="true" />}
    </>
  )
}

export default function Home() {
  const ready = useIntroDone()
  return (
    <Page>
      <Hero ready={ready} />
      <Intro />
      <Staged />
    </Page>
  )
}
