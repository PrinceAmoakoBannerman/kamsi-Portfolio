import { motion } from 'framer-motion'
import { ArrowRight, Check, Minus } from 'lucide-react'
import { useState } from 'react'
import { portfolio } from '../data/portfolio'
import type { Package } from '../types'
import { PackageModal } from './PackageModal'
import { fadeUp, inView, stagger } from './ui/motion'
import { Reveal } from './ui/Reveal'
import { SectionHeading } from './ui/SectionHeading'

export function Packages() {
  const { packages } = portfolio
  const [selected, setSelected] = useState<Package | null>(null)

  return (
    <section id="packages" aria-labelledby="packages-title" className="py-20 md:py-32">
      <div className="container-page">
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <SectionHeading id="packages-title" eyebrow="Rates & packages" title={<>Ways to <em>work together</em></>} className="max-w-2xl" />
          <Reveal>
            <p className="max-w-xs text-ink/70 md:pb-3">
              Rates in Ghana cedis. Bookings are confirmed upon receipt of a 50% advance payment.
            </p>
          </Reveal>
        </div>

        <motion.ul
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={inView}
          className="mt-12 grid gap-4 md:mt-16 lg:grid-cols-3 lg:gap-5"
        >
          {packages.map((p) => {
            const dark = p.featured
            return (
              <motion.li key={p.id} variants={fadeUp} className="h-full">
                <article
                  className={`group flex h-full flex-col p-7 transition-[transform,box-shadow] duration-500 hover:-translate-y-1.5 hover:shadow-[0_24px_50px_-30px_rgba(22,18,15,0.55)] md:p-9 ${
                    dark ? 'bg-ink text-porcelain' : 'border border-ink/15 bg-white'
                  }`}
                  aria-labelledby={`pkg-${p.id}`}
                >
                  <h3 id={`pkg-${p.id}`} className="caps text-[0.75rem]">
                    {p.name}
                  </h3>
                  <p className={`mt-4 font-serif text-[3.2rem] leading-none ${dark ? 'text-blush' : 'text-rose'}`}>{p.price}</p>
                  <p className={`mt-4 text-[0.95rem] leading-relaxed ${dark ? 'text-porcelain/70' : 'text-ink/65'}`}>{p.summary}</p>

                  <ul className={`mt-6 space-y-3 border-t pt-6 ${dark ? 'border-porcelain/15' : 'border-ink/10'}`}>
                    {p.includes.map((inc) => (
                      <li key={inc} className="flex gap-3 text-[0.95rem] leading-snug">
                        <Check size={17} aria-hidden className={`mt-0.5 shrink-0 ${dark ? 'text-blush' : 'text-rose'}`} />
                        {inc}
                      </li>
                    ))}
                    {p.excludes?.map((ex) => (
                      <li key={ex} className={`flex gap-3 text-[0.95rem] leading-snug ${dark ? 'text-porcelain/50' : 'text-mute'}`}>
                        <Minus size={17} aria-hidden className="mt-0.5 shrink-0" />
                        <span>
                          <span className="sr-only">Not included: </span>
                          {ex}
                        </span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-auto pt-9">
                    <button
                      type="button"
                      onClick={() => setSelected(p)}
                      aria-haspopup="dialog"
                      className={`caps flex min-h-13 w-full items-center justify-between px-6 text-[0.72rem] transition-colors duration-300 ${
                        dark ? 'bg-porcelain text-ink hover:bg-blush' : 'bg-ink text-porcelain hover:bg-rose'
                      }`}
                    >
                      View details
                      <ArrowRight size={16} aria-hidden className="transition-transform duration-300 group-hover:translate-x-1" />
                    </button>
                  </div>
                </article>
              </motion.li>
            )
          })}
        </motion.ul>
      </div>

      <PackageModal pkg={selected} onClose={() => setSelected(null)} />
    </section>
  )
}
