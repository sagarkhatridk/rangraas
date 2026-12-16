import { motion } from 'framer-motion'
import { Mandala } from '../common/Ornaments'

const EASE = [0.76, 0, 0.24, 1]

/**
 * Wraps each route. On leave, a green jaali curtain rises over the page; on arrival it lifts away.
 * The wrapper itself is never transformed, so position: fixed and GSAP pins inside pages keep working.
 */
export default function PageTransition({ children }) {
  return (
    <motion.div initial="cover" animate="open" exit="close">
      {children}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[80] grid place-items-center overflow-hidden bg-forest"
        variants={{
          cover: { clipPath: 'inset(0% 0% 0% 0%)' },
          open: { clipPath: 'inset(0% 0% 100% 0%)', transition: { duration: 0.85, ease: EASE, delay: 0.1 } },
          close: { clipPath: ['inset(100% 0% 0% 0%)', 'inset(0% 0% 0% 0%)'], transition: { duration: 0.6, ease: EASE } },
        }}
      >
        <div className="jaali absolute inset-0 text-gold opacity-[0.07]" />
        <Mandala className="spin-slow h-40 w-40 text-gold opacity-80" strokeWidth={0.8} />
      </motion.div>
    </motion.div>
  )
}
