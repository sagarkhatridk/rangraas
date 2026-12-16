import { createContext, useCallback, useContext, useState } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import Header from './components/navigation/Header'
import Loader, { introSeen } from './components/layout/Loader'
import PageTransition from './components/layout/PageTransition'
import ArtCursor from './components/common/ArtCursor'
import Home from './pages/Home'
import About from './pages/About'
import Gallery from './pages/Gallery'
import GalleryCategory from './pages/GalleryCategory'
import BridalMehndi from './pages/BridalMehndi'
import Services from './pages/Services'
import ServiceDetails from './pages/ServiceDetails'
import OurProcess from './pages/OurProcess'
import Contact from './pages/Contact'
import NotFound from './pages/NotFound'

const IntroContext = createContext(true)
export const useIntroDone = () => useContext(IntroContext)

export default function App() {
  const location = useLocation()
  // The intro plays only on a first visit that lands on the home page.
  const [intro, setIntro] = useState(() => location.pathname === '/' && !introSeen())
  const done = useCallback(() => setIntro(false), [])

  return (
    <IntroContext.Provider value={!intro}>
      <a href="#main" className="skip-link btn-dark">
        Skip to content
      </a>
      {intro && <Loader onDone={done} />}
      <Header />
      <ArtCursor />
      {/* initial={false}: the curtain plays between pages, not on arrival (the static boot screen covers that) */}
      <AnimatePresence mode="wait" initial={false}>
        <PageTransition key={location.pathname}>
          <Routes location={location}>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/gallery/:category" element={<GalleryCategory />} />
            <Route path="/bridal-mehndi" element={<BridalMehndi />} />
            <Route path="/services" element={<Services />} />
            <Route path="/services/:slug" element={<ServiceDetails />} />
            <Route path="/our-process" element={<OurProcess />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </PageTransition>
      </AnimatePresence>
    </IntroContext.Provider>
  )
}
