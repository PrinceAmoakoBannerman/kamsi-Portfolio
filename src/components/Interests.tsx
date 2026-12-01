import { motion } from 'framer-motion'
import { portfolio } from '../data/portfolio'
import { fadeUp, inView, stagger } from './ui/motion'
import { SectionHeading } from './ui/SectionHeading'

export function Interests() {
  const { interests } = portfolio
  return (
    <section aria-labelledby="interests-title" className="bg-shell py-20 md:py-32">
      <div className="container-page grid gap-10 lg:grid-cols-12 lg:gap-16">
        <SectionHeading
          id="interests-title"
          eyebrow="Creative interests"
          title={<>The worlds I <em>create</em> in</>}
          className="lg:col-span-5"
        />

        <motion.ul variants={stagger} initial="hidden" whileInView="show" viewport={inView} className="lg:col-span-7">
          {interests.map((it) => (
            <motion.li
              key={it.label}
              variants={fadeUp}
              className="group flex items-center justify-between gap-4 border-b border-ink/15 py-5 first:border-t md:py-6"
            >
              <span className="font-serif text-[1.65rem] leading-tight transition-transform duration-500 group-hover:translate-x-2 md:text-[2.1rem]">
                {it.label}
              </span>
              <span aria-hidden className="h-px w-6 shrink-0 bg-ink/40 transition-all duration-500 group-hover:w-12 group-hover:bg-rose" />
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  )
}
