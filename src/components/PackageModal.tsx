import { AnimatePresence, motion } from 'framer-motion'
import { Check, Mail, Minus, X } from 'lucide-react'
import { useEffect, useRef } from 'react'
import { portfolio } from '../data/portfolio'
import type { Package } from '../types'
import { WhatsAppIcon } from './ui/BrandIcons'
import { easeOut } from './ui/Reveal'

interface Props {
  pkg: Package | null
  onClose: () => void
}

export function PackageModal({ pkg, onClose }: Props) {
  const { contact, terms } = portfolio
  const panelRef = useRef<HTMLDivElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!pkg) return
    const opener = document.activeElement as HTMLElement | null
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'Tab' && panelRef.current) {
        const f = panelRef.current.querySelectorAll<HTMLElement>('a[href], button:not([disabled])')
        if (!f.length) return
        const first = f[0]
        const last = f[f.length - 1]
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault()
          last.focus()
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault()
          first.focus()
        }
      }
    }
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = prevOverflow
      opener?.focus()
    }
  }, [pkg, onClose])

  const keyTerms = pkg ? [terms[0].points[0], terms[1].points[0], terms[3].points[0]] : []

  const waLink = pkg
    ? contact.whatsappUrl.split('?')[0] +
      '?text=' +
      encodeURIComponent(`Hi Kamsi, I'm interested in the "${pkg.name}" package.`)
    : '#'
  const mailLink = pkg
    ? `mailto:${contact.email}?subject=${encodeURIComponent(`Collaboration enquiry — ${pkg.name}`)}`
    : '#'

  return (
    <AnimatePresence>
      {pkg && (
        <motion.div
          className="fixed inset-0 z-[70] flex items-end justify-center sm:items-center sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
        >
          <button
            type="button"
            aria-label="Close details"
            tabIndex={-1}
            onClick={onClose}
            className="absolute inset-0 cursor-default bg-ink/60"
          />
          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="pkg-modal-title"
            initial={{ y: 24, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 24, opacity: 0 }}
            transition={{ duration: 0.5, ease: easeOut }}
            className="relative max-h-[92svh] w-full max-w-2xl overflow-y-auto overscroll-contain rounded-t-2xl bg-porcelain p-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] shadow-xl sm:rounded-2xl md:p-12"
          >
            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="absolute top-5 right-5 grid size-11 place-items-center rounded-full border border-ink/15 transition-colors hover:bg-ink hover:text-porcelain"
            >
              <X size={18} aria-hidden />
            </button>

            <p className="eyebrow text-mute">Collaboration package</p>
            <h2 id="pkg-modal-title" className="mt-3 pr-12 font-serif text-[2rem] leading-[1.05] md:text-5xl">
              {pkg.name}
            </h2>
            <p className="mt-4 font-serif text-4xl text-rose">{pkg.price}</p>
            <p className="mt-6 text-lg leading-relaxed text-ink/80">{pkg.summary}</p>

            <div className="mt-8 grid gap-8 border-t border-ink/12 pt-8 md:grid-cols-2">
              <div>
                <h3 className="eyebrow text-mute">What's included</h3>
                <ul className="mt-4 space-y-3">
                  {pkg.includes.map((i) => (
                    <li key={i} className="flex gap-3 leading-snug">
                      <Check size={18} aria-hidden className="mt-0.5 shrink-0 text-rose" />
                      {i}
                    </li>
                  ))}
                  {pkg.excludes?.map((ex) => (
                    <li key={ex} className="flex gap-3 leading-snug text-mute">
                      <Minus size={18} aria-hidden className="mt-0.5 shrink-0" />
                      <span>Does not include {ex.charAt(0).toLowerCase() + ex.slice(1)}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="eyebrow text-mute">Good to know</h3>
                <ul className="mt-4 space-y-3 text-[0.95rem] leading-snug text-ink/75">
                  {keyTerms.map((t) => (
                    <li key={t} className="border-l-2 border-blush pl-3">
                      {t}
                    </li>
                  ))}
                </ul>
                <a
                  href="#terms"
                  onClick={onClose}
                  className="mt-4 inline-block text-sm text-rose underline underline-offset-4 hover:no-underline"
                >
                  Read all terms
                </a>
              </div>
            </div>

            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <a
                href={waLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 flex-1 items-center justify-center gap-2.5 rounded-full bg-ink px-6 text-sm font-medium text-porcelain transition-colors hover:bg-rose"
              >
                <WhatsAppIcon size={18} /> Book on WhatsApp
              </a>
              <a
                href={mailLink}
                className="inline-flex min-h-12 flex-1 items-center justify-center gap-2.5 rounded-full border border-ink/20 px-6 text-sm font-medium transition-colors hover:border-ink"
              >
                <Mail size={18} aria-hidden /> Ask by email
              </a>
            </div>
            <p className="mt-4 text-center text-xs text-mute">{contact.bookingNote}</p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
