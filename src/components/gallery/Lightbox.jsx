import { useEffect, useRef } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { imgUrl } from '../common/Img'
import { categoryBySlug } from '../../data/gallery'

/**
 * Full-screen viewer. Arrow keys, swipe and the side buttons move through `items`; Escape or the close
 * button returns focus to the photo that opened it.
 */
export default function Lightbox({ items, index, setIndex }) {
  const open = index !== null
  const closeRef = useRef(null)
  const opener = useRef(null)
  const dir = useRef(0)

  const go = (d) => {
    dir.current = d
    setIndex((i) => (i + d + items.length) % items.length)
  }
  const close = () => setIndex(null)

  useEffect(() => {
    if (!open) return
    opener.current = document.activeElement
    closeRef.current?.focus()
    document.documentElement.style.overflow = 'hidden'
    const key = (e) => {
      if (e.key === 'Escape') close()
      if (e.key === 'ArrowRight') go(1)
      if (e.key === 'ArrowLeft') go(-1)
      if (e.key === 'Tab') {
        // keep focus inside the dialog
        const f = [...document.querySelectorAll('#lightbox button')]
        const i = f.indexOf(document.activeElement)
        e.preventDefault()
        f[(i + (e.shiftKey ? -1 : 1) + f.length) % f.length]?.focus()
      }
    }
    window.addEventListener('keydown', key)
    return () => {
      window.removeEventListener('keydown', key)
      document.documentElement.style.overflow = ''
      opener.current?.focus?.()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open])

  const item = open ? items[index] : null
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          id="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label="Photo viewer"
          className="fixed inset-0 z-[85] flex flex-col bg-forest/97 text-ivory backdrop-blur"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35 }}
        >
          <div className="container-x flex items-center justify-between py-5">
            <p className="label text-gold">
              {categoryBySlug(item.category)?.name} · {index + 1} / {items.length}
            </p>
            <button ref={closeRef} type="button" onClick={close} className="grid h-11 w-11 place-items-center rounded-full border border-ivory/25 hover:bg-ivory/10" aria-label="Close viewer">
              <X size={20} />
            </button>
          </div>
          <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 pb-6 sm:px-20">
            <AnimatePresence initial={false} custom={dir.current} mode="popLayout">
              <motion.img
                key={item.slug}
                src={imgUrl(item.slug)}
                alt={item.alt}
                className="max-h-full max-w-full touch-pan-y select-none rounded-sm object-contain shadow-2xl"
                custom={dir.current}
                variants={{
                  enter: (d) => ({ opacity: 0, x: d * 80, scale: 0.97 }),
                  center: { opacity: 1, x: 0, scale: 1 },
                  exit: (d) => ({ opacity: 0, x: d * -80, scale: 0.97 }),
                }}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.6}
                onDragEnd={(_, info) => {
                  if (info.offset.x < -60) go(1)
                  else if (info.offset.x > 60) go(-1)
                }}
                draggable={false}
              />
            </AnimatePresence>
            <button type="button" onClick={() => go(-1)} className="absolute left-3 top-1/2 hidden h-12 w-12 -translate-y-1/2 place-items-center rounded-full border border-ivory/25 hover:bg-ivory/10 sm:grid" aria-label="Previous photo">
              <ChevronLeft size={22} />
            </button>
            <button type="button" onClick={() => go(1)} className="absolute right-3 top-1/2 hidden h-12 w-12 -translate-y-1/2 place-items-center rounded-full border border-ivory/25 hover:bg-ivory/10 sm:grid" aria-label="Next photo">
              <ChevronRight size={22} />
            </button>
          </div>
          <div className="container-x flex items-center justify-between gap-4 pb-6 text-sm text-ivory/70">
            <p className="max-w-2xl">{item.alt}</p>
            <div className="flex gap-2 sm:hidden">
              <button type="button" onClick={() => go(-1)} className="grid h-11 w-11 place-items-center rounded-full border border-ivory/25" aria-label="Previous photo">
                <ChevronLeft size={20} />
              </button>
              <button type="button" onClick={() => go(1)} className="grid h-11 w-11 place-items-center rounded-full border border-ivory/25" aria-label="Next photo">
                <ChevronRight size={20} />
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
