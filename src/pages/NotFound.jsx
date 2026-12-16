import { Link } from 'react-router-dom'
import Page from '../components/layout/Page'
import { Mandala } from '../components/common/Ornaments'

export default function NotFound() {
  return (
    <Page title="Page not found">
      <section className="relative grid min-h-[100svh] place-items-center overflow-hidden bg-forest px-5 text-center text-ivory">
        <Mandala className="spin-slow pointer-events-none absolute h-[min(120vw,900px)] w-[min(120vw,900px)] text-gold opacity-10" />
        <div className="relative">
          <p className="deva text-2xl text-marigold">रास्ता खो गया</p>
          <h1 className="display mt-4">This path has no pattern.</h1>
          <p className="mx-auto mt-6 max-w-md text-ivory/75">The page you were looking for isn’t here. Let’s take you back to the courtyard.</p>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <Link to="/" className="btn-gold">
              Back to home
            </Link>
            <Link to="/gallery" className="btn-line">
              Explore the gallery
            </Link>
          </div>
        </div>
      </section>
    </Page>
  )
}
