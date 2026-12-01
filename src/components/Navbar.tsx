import { AnimatePresence, motion } from 'framer-motion'
import { ChevronRight, Mail, Menu, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { portfolio } from '../data/portfolio'
import { useActiveSection } from '../hooks/useActiveSection'
import { WhatsAppIcon, socialIcon, socialLabel } from './ui/BrandIcons'
import { easeOut } from './ui/motion'

function Logo({ onClick }: { onClick?: () => void }) {
  const { person } = portfolio
  return (
    <a
      href="#top"
      onClick={onClick}
      aria-label={`${person.name}, back to top`}
      className="font-serif text-[1.85rem] leading-none font-semibold tracking-[0.02em]"
    >
      {person.name}
    </a>
  )
}

export function Navbar() {
  const { nav, contact, socials } = portfolio
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const active = useActiveSection(nav.map((n) => n.id))
  const toggleRef = useRef<HTMLButtonElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()
    const toggle = toggleRef.current

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
      if (e.key === 'Tab' && panelRef.current) {
        const f = panelRef.current.querySelectorAll<HTMLElement>('a[href], button')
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
      document.body.style.overflow = prev
      window.removeEventListener('keydown', onKey)
      toggle?.focus()
    }
  }, [open])

  const close = () => setOpen(false)

  return (
    <>
      <a
        href="#main"
        className="sr-only bg-ink px-4 py-2 text-porcelain focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[90]"
      >
        Skip to content
      </a>

      <div className="caps bg-ink px-4 py-2.5 text-center text-[0.66rem] text-porcelain">
        <span className="hidden sm:inline">Now booking brand collaborations · </span>
        <span className="sm:hidden">Now booking · </span>
        <a href={contact.whatsappUrl} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-blush">
          Book on WhatsApp
        </a>
      </div>

      <header
        className={`sticky top-0 z-50 border-b bg-porcelain/95 backdrop-blur transition-[border-color,box-shadow] duration-300 ${
          scrolled ? 'border-ink/10 shadow-[0_6px_24px_-18px_rgba(22,18,15,0.5)]' : 'border-transparent'
        }`}
      >
        <nav aria-label="Primary" className="container-page grid h-16 grid-cols-[1fr_auto_1fr] items-center md:h-[4.5rem]">
          <div className="flex items-center">
            <button
              ref={toggleRef}
              type="button"
              onClick={() => setOpen(true)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label="Open menu"
              className="-ml-2.5 grid size-11 place-items-center md:hidden"
            >
              <Menu size={22} strokeWidth={1.5} />
            </button>
            <ul className="hidden items-center gap-7 md:flex">
              {nav.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    aria-current={active === item.id ? 'true' : undefined}
                    className="caps group relative py-2 text-[0.72rem]"
                  >
                    {item.label}
                    <span
                      className={`absolute inset-x-0 -bottom-0.5 h-px origin-left bg-ink transition-transform duration-300 ${
                        active === item.id ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                      }`}
                    />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <Logo />

          <div className="flex items-center justify-end">
            <a
              href={contact.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Book on WhatsApp"
              className="-mr-2.5 grid size-11 place-items-center md:hidden"
            >
              <WhatsAppIcon size={21} />
            </a>
            <a
              href={contact.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="caps hidden bg-ink px-5 py-3 text-[0.7rem] text-porcelain transition-colors hover:bg-rose md:inline-block"
            >
              Book a collab
            </a>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {open && (
          <div className="fixed inset-0 z-[80] md:hidden">
            <motion.button
              type="button"
              aria-label="Close menu"
              tabIndex={-1}
              onClick={close}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35 }}
              className="absolute inset-0 cursor-default bg-ink/45"
            />
            <motion.div
              ref={panelRef}
              id="mobile-menu"
              role="dialog"
              aria-modal="true"
              aria-label="Menu"
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ duration: 0.5, ease: easeOut }}
              className="absolute inset-y-0 left-0 flex w-[88%] max-w-[24rem] flex-col overflow-y-auto bg-white pb-[max(1.5rem,env(safe-area-inset-bottom))] text-ink shadow-2xl"
            >
              <div className="grid h-16 shrink-0 grid-cols-[1fr_auto_1fr] items-center border-b border-ink/10 px-4">
                <button
                  ref={closeRef}
                  type="button"
                  onClick={close}
                  aria-label="Close menu"
                  className="-ml-1.5 grid size-11 place-items-center"
                >
                  <X size={22} strokeWidth={1.5} />
                </button>
                <Logo onClick={close} />
                <span />
              </div>

              <ul>
                {[...nav, { id: 'book', label: 'Book a collab' }].map((item, i) => {
                  const isBook = item.id === 'book'
                  return (
                    <motion.li
                      key={item.id}
                      initial={{ opacity: 0, x: -14 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.15 + i * 0.05, duration: 0.45, ease: easeOut }}
                      className="border-b border-ink/10"
                    >
                      <a
                        href={isBook ? contact.whatsappUrl : `#${item.id}`}
                        {...(isBook ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                        onClick={close}
                        className={`caps flex items-center justify-between px-6 py-[1.15rem] text-[0.82rem] active:bg-shell ${
                          isBook ? 'text-rose' : ''
                        }`}
                      >
                        {item.label}
                        <ChevronRight size={17} strokeWidth={1.4} className={isBook ? '' : 'text-mute'} aria-hidden />
                      </a>
                    </motion.li>
                  )
                })}
              </ul>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="mt-auto px-6 pt-10"
              >
                <a href={`mailto:${contact.email}`} className="flex items-center gap-3 py-2 text-sm text-ink/75">
                  <Mail size={17} strokeWidth={1.5} aria-hidden /> {contact.email}
                </a>
                <ul className="mt-3 flex gap-2">
                  {socials.map((s) => {
                    const Icon = socialIcon[s.platform]
                    return (
                      <li key={s.platform}>
                        <a
                          href={s.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${socialLabel[s.platform]} ${s.handle}`}
                          className="grid size-11 place-items-center border border-ink/15"
                        >
                          <Icon size={18} />
                        </a>
                      </li>
                    )
                  })}
                </ul>
              </motion.div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  )
}
