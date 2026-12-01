import { AnimatePresence, motion } from 'framer-motion'
import { Plus } from 'lucide-react'
import { useId, useState } from 'react'
import { portfolio } from '../data/portfolio'
import { easeOut } from './ui/motion'
import { Reveal } from './ui/Reveal'
import { SectionHeading } from './ui/SectionHeading'

export function Terms() {
  const { terms, termsNote } = portfolio
  const [open, setOpen] = useState<number | null>(0)
  const baseId = useId()

  return (
    <section id="terms" aria-labelledby="terms-title" className="py-20 md:py-32">
      <div className="container-page grid gap-10 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <SectionHeading id="terms-title" eyebrow="Policies" title="Terms & conditions" />
          <Reveal>
            <p className="mt-6 max-w-sm text-ink/70">{termsNote}</p>
          </Reveal>
        </div>

        <Reveal className="lg:col-span-7">
          <ul className="border-t border-ink/15">
            {terms.map((t, i) => {
              const isOpen = open === i
              const panelId = `${baseId}-panel-${i}`
              const btnId = `${baseId}-btn-${i}`
              return (
                <li key={t.title} className="border-b border-ink/15">
                  <h3>
                    <button
                      id={btnId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpen(isOpen ? null : i)}
                      className="caps flex min-h-15 w-full items-center justify-between gap-5 py-4 text-left text-[0.78rem]"
                    >
                      {t.title}
                      <Plus
                        size={18}
                        strokeWidth={1.5}
                        aria-hidden
                        className={`shrink-0 transition-transform duration-300 ${isOpen ? 'rotate-45 text-rose' : ''}`}
                      />
                    </button>
                  </h3>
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
                        className="overflow-hidden"
                      >
                        <ul className="list-disc space-y-2 pb-6 pl-5 leading-relaxed text-ink/70 marker:text-rose">
                          {t.points.map((p) => (
                            <li key={p}>{p}</li>
                          ))}
                        </ul>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
              )
            })}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
