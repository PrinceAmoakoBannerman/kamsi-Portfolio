import { Menu, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { portfolio } from '../data/portfolio'
import { useActiveSection } from '../hooks/useActiveSection'

export function Navbar() {
  const { nav, contact, person } = portfolio
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const active = useActiveSection(nav.map((n) => n.id))
  const toggleRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false)
        toggleRef.current?.focus()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prev
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  const onDark = !scrolled && !open

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled && !open ? 'bg-porcelain text-ink border-b border-ink/10' : ''
      } ${onDark ? 'text-porcelain' : 'text-ink'}`}
    >
      <a
        href="#main"
        className="sr-only rounded-full bg-ink px-4 py-2 text-porcelain focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-[60]"
      >
        Skip to content
      </a>
      <nav aria-label="Primary" className="container-page flex h-16 items-center justify-between md:h-20">
        <a href="#top" className="relative z-[55] flex items-baseline gap-1.5" aria-label={`${person.name} — back to top`}>
          <span className="font-script text-[2rem] leading-none">{person.name}</span>
          <span className={`eyebrow hidden text-[0.6rem] sm:inline ${onDark ? 'text-mute-dark' : 'text-mute'}`}>
            Work with Si
          </span>
        </a>

        <ul className="hidden items-center gap-1 md:flex">
          {nav.map((item) => {
            const isActive = active === item.id
            return (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  aria-current={isActive ? 'true' : undefined}
                  className={`px-3 py-2 text-sm transition-opacity hover:opacity-100 ${
                    isActive ? 'underline decoration-blush decoration-2 underline-offset-8' : 'opacity-75'
                  }`}
                >
                  {item.label}
                </a>
              </li>
            )
          })}
        </ul>

        <a
          href={contact.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={`hidden items-center gap-1.5 rounded-full px-5 py-2.5 text-sm font-medium transition-colors md:inline-flex ${
            onDark ? 'bg-porcelain text-ink hover:bg-blush' : 'bg-ink text-porcelain hover:bg-rose'
          }`}
        >
          Book a collab
        </a>

        <button
          ref={toggleRef}
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          className="relative z-[55] -mr-2 grid size-11 place-items-center rounded-full md:hidden"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {open && (
        <div id="mobile-menu" className="fixed inset-0 z-50 flex flex-col bg-porcelain px-6 pt-24 pb-[max(2.5rem,env(safe-area-inset-bottom))] text-ink md:hidden">
          <ul className="flex flex-col">
            {nav.map((item) => (
              <li key={item.id} className="border-b border-ink/10">
                <a href={`#${item.id}`} onClick={() => setOpen(false)} className="block py-4 font-serif text-4xl">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href={contact.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-auto inline-flex min-h-12 items-center justify-center rounded-full bg-ink text-porcelain"
          >
            Book on WhatsApp
          </a>
        </div>
      )}
    </header>
  )
}
