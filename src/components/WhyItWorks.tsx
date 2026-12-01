import { motion } from 'framer-motion'
import { portfolio } from '../data/portfolio'
import { fadeUp, inView, stagger } from './ui/motion'
import { SectionHeading } from './ui/SectionHeading'

export function WhyItWorks() {
  const { whyItWorks } = portfolio
  return (
    <section aria-labelledby="why-title" className="bg-ink py-20 text-porcelain md:py-32">
      <div className="container-page">
        <SectionHeading
          id="why-title"
          eyebrow="Why it works"
          tone="dark"
          title={<>Real stories move <em className="text-blush">real people</em></>}
          className="max-w-3xl"
        />

        <motion.ul
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={inView}
          className="mt-12 grid gap-px bg-porcelain/15 md:mt-20 md:grid-cols-3"
        >
          {whyItWorks.map((w) => (
            <motion.li key={w.title} variants={fadeUp} className="bg-ink py-8 md:px-8 md:py-4 md:first:pl-0">
              <h3 className="font-serif text-[1.9rem] leading-tight">{w.title}</h3>
              <p className="mt-3 leading-relaxed text-porcelain/70">{w.body}</p>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  )
}
