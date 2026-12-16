import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import Masonry from '../gallery/Masonry'
import { Label } from '../common/Bits'
import { GALLERY } from '../../data/gallery'

const PICK = ['bridal-pink', 'raj-arm', 'trad-palms-white', 'festive-marigold', 'feet-yellow', 'arabic-wood', 'bridal-sequins', 'indo-shade']

/** Section 9: a curated masonry preview of the gallery, each photo opening the lightbox. */
export default function GalleryPreview() {
  const items = PICK.map((s) => GALLERY.find((g) => g.slug === s))
  return (
    <section className="bg-ivory py-28 md:py-40">
      <div className="container-x">
        <div className="mb-16 grid gap-6 text-center">
          <Label className="justify-center">The gallery</Label>
          <h2 data-reveal className="h-section mx-auto max-w-[14ch] text-forest">
            Stories written <em className="text-vermilion">in patterns.</em>
          </h2>
        </div>
        <Masonry items={items} columns="columns-2 lg:columns-4" />
        <div data-reveal className="mt-14 text-center">
          <Link to="/gallery" className="btn-dark">
            Explore Full Gallery <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  )
}
