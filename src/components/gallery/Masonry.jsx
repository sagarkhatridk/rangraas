import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Img from '../common/Img'
import Lightbox from './Lightbox'
import { categoryBySlug } from '../../data/gallery'

/**
 * CSS-column masonry. Each photo opens the lightbox. With `animate`, items fade and slide when the list
 * changes (used by the filter); otherwise they use the page's scroll reveal.
 */
export default function Masonry({ items, columns = 'columns-2 md:columns-3 xl:columns-4', animate = false }) {
  const [index, setIndex] = useState(null)
  return (
    <>
      <div className={`${columns} gap-3 md:gap-5`}>
        <AnimatePresence mode="popLayout" initial={false}>
          {items.map((item, i) => {
            const Tag = animate ? motion.figure : 'figure'
            const motionProps = animate
              ? {
                  layout: true,
                  initial: { opacity: 0, y: 30 },
                  animate: { opacity: 1, y: 0 },
                  exit: { opacity: 0, scale: 0.95 },
                  transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
                }
              : { 'data-reveal': 'img' }
            return (
              <Tag key={item.slug} className="mb-3 break-inside-avoid md:mb-5" {...motionProps}>
                <button
                  type="button"
                  onClick={() => setIndex(i)}
                  data-cursor="View"
                  className="group relative block w-full overflow-hidden rounded-[2px] bg-beige"
                  aria-label={`Open photo: ${item.alt}`}
                >
                  <Img
                    slug={item.slug}
                    sizes="(min-width: 1280px) 25vw, (min-width: 768px) 33vw, 50vw"
                    className="transition-transform duration-[1.2s] ease-[var(--ease-silk)] group-hover:scale-[1.06]"
                    style={{ aspectRatio: `${item.w} / ${item.h}` }}
                  />
                  <span className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-forest/85 via-forest/10 to-transparent p-4 text-left opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100">
                    <span className="label text-[10px] text-marigold">{categoryBySlug(item.category)?.name}</span>
                    <span className="mt-1 font-serif text-lg leading-snug text-ivory">{item.alt}</span>
                  </span>
                </button>
              </Tag>
            )
          })}
        </AnimatePresence>
      </div>
      <Lightbox items={items} index={index} setIndex={setIndex} />
    </>
  )
}
