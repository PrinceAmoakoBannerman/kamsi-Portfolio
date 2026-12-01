import { Check, Minus } from 'lucide-react'
import { useState } from 'react'
import { portfolio } from '../data/portfolio'
import type { Package } from '../types'
import { PackageModal } from './PackageModal'
import { Reveal } from './ui/Reveal'
import { SectionHeading } from './ui/SectionHeading'

export function Packages() {
  const { packages } = portfolio
  const [selected, setSelected] = useState<Package | null>(null)

  return (
    <section id="packages" aria-labelledby="packages-title" className="py-20 md:py-32">
      <div className="container-page">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading id="packages-title" eyebrow="Rates" title="Collaboration packages" className="max-w-2xl" />
          <p className="max-w-xs text-ink/70 md:pb-3">
            Rates in Ghana cedis. Bookings are confirmed upon receipt of a 50% advance payment.
          </p>
        </div>

        <Reveal>
          <ul className="mt-14 grid gap-5 md:mt-16 lg:grid-cols-3">
            {packages.map((p) => {
              const dark = p.featured
              return (
                <li key={p.id} className="h-full">
                  <article
                    className={`flex h-full flex-col rounded-2xl p-7 md:p-9 ${
                      dark ? 'bg-ink text-porcelain' : 'border border-ink/15 bg-white/60'
                    }`}
                    aria-labelledby={`pkg-${p.id}`}
                  >
                    <h3 id={`pkg-${p.id}`} className="font-serif text-[1.9rem] leading-[1.1] text-balance">
                      {p.name}
                    </h3>

                    <p className={`mt-5 font-serif text-5xl ${dark ? 'text-blush' : 'text-rose'}`}>{p.price}</p>

                    <ul className="mt-8 space-y-3">
                      {p.includes.map((inc) => (
                        <li key={inc} className="flex gap-3 text-[0.95rem] leading-snug">
                          <Check size={18} aria-hidden className={`mt-0.5 shrink-0 ${dark ? 'text-blush' : 'text-rose'}`} />
                          {inc}
                        </li>
                      ))}
                      {p.excludes?.map((ex) => (
                        <li key={ex} className={`flex gap-3 text-[0.95rem] leading-snug ${dark ? 'text-porcelain/55' : 'text-mute'}`}>
                          <Minus size={18} aria-hidden className="mt-0.5 shrink-0" />
                          <span>
                            <span className="sr-only">Not included: </span>
                            {ex}
                          </span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-auto pt-10">
                      <button
                        type="button"
                        onClick={() => setSelected(p)}
                        aria-haspopup="dialog"
                        className={`min-h-12 w-full rounded-full px-6 text-sm font-medium transition-colors ${
                          dark
                            ? 'bg-porcelain text-ink hover:bg-blush'
                            : 'border border-ink/25 hover:bg-ink hover:text-porcelain'
                        }`}
                      >
                        View details
                      </button>
                    </div>
                  </article>
                </li>
              )
            })}
          </ul>
        </Reveal>
      </div>

      <PackageModal pkg={selected} onClose={() => setSelected(null)} />
    </section>
  )
}
