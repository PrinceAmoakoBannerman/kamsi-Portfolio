import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { portfolio } from '../data/portfolio'
import { easeOut } from './ui/motion'

export const SEEN_KEY = 'kamsi-intro-seen'

/** Opening screen: the name builds letter by letter, then the panel lifts away. */
export function Loader({ onReveal }: { onReveal: () => void }) {
  const { person, meta } = portfolio
  const reduce = useReducedMotion()
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    const root = document.documentElement
    root.style.overflow = 'hidden'

    const minTime = new Promise((r) => setTimeout(r, reduce ? 300 : 1900))
    const pageLoaded = new Promise<void>((r) => {
      if (document.readyState === 'complete') r()
      else window.addEventListener('load', () => r(), { once: true })
    })
    const cap = new Promise((r) => setTimeout(r, 4000))

    let cancelled = false
    Promise.race([Promise.all([minTime, pageLoaded]), cap]).then(() => {
      if (cancelled) return
      try {
        sessionStorage.setItem(SEEN_KEY, '1')
      } catch {
        /* private mode: just show it again next time */
      }
      setVisible(false)
      onReveal()
    })
    return () => {
      cancelled = true
    }
  }, [onReveal, reduce])

  return (
    <AnimatePresence onExitComplete={() => (document.documentElement.style.overflow = '')}>
      {visible && (
        <motion.div
          key="loader"
          role="status"
          aria-label="Loading"
          exit={{ y: '-100%' }}
          transition={{ duration: 0.95, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[100] grid place-items-center bg-ink text-porcelain"
        >
          <motion.div exit={{ opacity: 0, y: -30 }} transition={{ duration: 0.5 }} className="flex flex-col items-center">
            <p className="flex overflow-hidden pb-2 font-serif text-[4.5rem] leading-none italic sm:text-8xl" aria-hidden>
              {person.name.split('').map((ch, i) => (
                <motion.span
                  key={i}
                  initial={{ y: '110%' }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.9, ease: easeOut, delay: 0.15 + i * 0.08 }}
                  className="inline-block"
                >
                  {ch}
                </motion.span>
              ))}
            </p>

            <motion.span
              aria-hidden
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: reduce ? 0.3 : 1.5, ease: [0.65, 0, 0.35, 1], delay: 0.3 }}
              className="mt-4 h-px w-40 origin-left bg-blush"
            />

            <motion.p
              initial={{ opacity: 0, letterSpacing: '0.1em' }}
              animate={{ opacity: 1, letterSpacing: '0.38em' }}
              transition={{ duration: 1.2, ease: easeOut, delay: 0.7 }}
              className="mt-5 pl-[0.38em] text-[0.68rem] text-blush uppercase"
            >
              {meta.brand}
            </motion.p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
