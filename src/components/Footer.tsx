import { AnimatePresence, motion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import { useId, useState, type ReactNode } from 'react'
import { portfolio } from '../data/portfolio'
import { socialIcon, socialLabel } from './ui/BrandIcons'
import { easeOut } from './ui/motion'

const year = new Date().getFullYear()

const linkClass = 'inline-block py-2 text-[0.95rem] text-ink/70 transition-colors hover:text-rose'

export function Footer() {
  const { person, meta, nav, socials, contact } = portfolio
  const [open, setOpen] = useState<number | null>(null)
  const baseId = useId()
  const telHref = `tel:+${contact.whatsappUrl.match(/wa\.me\/(\d+)/)?.[1] ?? ''}`

  const groups: { title: string; content: ReactNode }[] = [
    {
      title: 'Explore',
      content: (
        <ul>
          {nav.map((n) => (
            <li key={n.id}>
              <a href={`#${n.id}`} className={linkClass}>
                {n.label}
              </a>
            </li>
          ))}
        </ul>
      ),
    },
    {
      title: 'Get in touch',
      content: (
        <ul>
          <li>
            <a href={contact.whatsappUrl} target="_blank" rel="noopener noreferrer" className={linkClass}>
              WhatsApp · {contact.phoneDisplay}
            </a>
          </li>
          <li>
            <a href={`mailto:${contact.email}`} className={linkClass}>
              {contact.email}
            </a>
          </li>
          <li>
            <a href={telHref} className={linkClass}>
              Call · {contact.phoneDisplay}
            </a>
          </li>
          <li>
            <a href={meta.cvUrl} download={meta.cvFileName} className={linkClass}>
              Download media kit
            </a>
          </li>
        </ul>
      ),
    },
  ]

  return (
    <footer className="bg-porcelain text-ink">
      <div className="container-page max-w-3xl pt-10 md:pt-16">
        <ul>
          {groups.map((g, i) => {
            const isOpen = open === i
            const btnId = `${baseId}-btn-${i}`
            const panelId = `${baseId}-panel-${i}`
            return (
              <li key={g.title} className="border-b border-[#e3d9c9]">
                <h2>
                  <button
                    id={btnId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="relative flex min-h-[5.5rem] w-full items-center justify-center px-10 text-[0.95rem] font-normal tracking-[0.32em] uppercase md:text-base"
                  >
                    <span className="pl-[0.32em]">{g.title}</span>
                    <ChevronDown
                      size={22}
                      strokeWidth={1.6}
                      aria-hidden
                      className={`absolute right-1 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}
                    />
                  </button>
                </h2>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={panelId}
                      role="region"
                      aria-labelledby={btnId}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.4, ease: easeOut }}
                      className="overflow-hidden text-center"
                    >
                      <div className="pb-7">{g.content}</div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            )
          })}
        </ul>

        <div className="border-b border-[#e3d9c9] py-9 text-center">
          <h2 className="pl-[0.32em] text-[0.95rem] font-normal tracking-[0.32em] uppercase md:text-base">Follow me</h2>
          <ul className="mt-6 flex justify-center gap-3">
            {socials.map((s) => {
              const Icon = socialIcon[s.platform]
              return (
                <li key={s.platform}>
                  <a
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${socialLabel[s.platform]} ${s.handle}`}
                    className="grid size-12 place-items-center rounded-full border border-ink/20 transition-colors hover:border-ink hover:bg-ink hover:text-porcelain"
                  >
                    <Icon size={19} />
                  </a>
                </li>
              )
            })}
          </ul>
        </div>

        <div className="flex flex-col items-center gap-3 pt-12 pb-[max(2.5rem,env(safe-area-inset-bottom))] text-center">
          <a href="#top" className="font-serif text-4xl font-semibold">
            {person.name}
          </a>
          <p className="text-[0.65rem] tracking-[0.24em] text-mute uppercase">
            © {year} {person.name} · {meta.brand}
          </p>
        </div>
      </div>
    </footer>
  )
}
