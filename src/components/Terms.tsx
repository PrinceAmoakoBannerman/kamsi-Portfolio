import { Plus } from 'lucide-react'
import { useId, useState } from 'react'
import { portfolio } from '../data/portfolio'
import { Reveal } from './ui/Reveal'
import { SectionHeading } from './ui/SectionHeading'

export function Terms() {
  const { terms, termsNote } = portfolio
  const [open, setOpen] = useState<number | null>(0)
  const baseId = useId()

  return (
    <section id="terms" aria-labelledby="terms-title" className="py-24 md:py-32">
      <div className="container-page grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <SectionHeading id="terms-title" eyebrow="Policies" title="Terms & conditions" />
          <p className="mt-8 max-w-sm text-ink/70">{termsNote}</p>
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
                      className="flex w-full items-center justify-between gap-5 py-5 text-left"
                    >
                      <span className="font-serif text-2xl md:text-[1.6rem]">{t.title}</span>
                      <Plus
                        size={18}
                        aria-hidden
                        className={`shrink-0 transition-transform duration-200 ${isOpen ? 'rotate-45' : ''}`}
                      />
                    </button>
                  </h3>
                  <div id={panelId} role="region" aria-labelledby={btnId} hidden={!isOpen}>
                    <ul className="list-disc space-y-2 pb-6 pl-5 text-ink/75 marker:text-rose">
                      {t.points.map((p) => (
                        <li key={p}>{p}</li>
                      ))}
                    </ul>
                  </div>
                </li>
              )
            })}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
