import { motion } from 'framer-motion'
import { portfolio } from '../data/portfolio'
import { fadeUp, inView, stagger } from './ui/motion'
import { ImageReveal, Reveal } from './ui/Reveal'
import { SectionHeading } from './ui/SectionHeading'

export function Approach() {
  const { approach, process, signatureStyle } = portfolio

  return (
    <section id="approach" aria-labelledby="approach-title" className="py-20 md:py-32">
      <div className="container-page grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-7">
          <SectionHeading id="approach-title" eyebrow="My approach" title={<>More than an <em>advert</em></>} />
          <Reveal className="mt-8 space-y-5">
            {approach.statement.map((s, i) => (
              <p
                key={i}
                className={
                  i === 0
                    ? 'font-serif text-[1.6rem] leading-snug text-balance md:text-3xl'
                    : 'max-w-xl text-[1.05rem] leading-relaxed text-ink/75 md:text-lg'
                }
              >
                {s}
              </p>
            ))}
          </Reveal>
        </div>

        <ImageReveal
          image={approach.image}
          sizes="(min-width: 1024px) 34vw, 90vw"
          className="aspect-[4/5] lg:col-span-5"
          imgClassName="object-[50%_30%]"
        />
      </div>

      <div className="container-page mt-20 md:mt-28">
        <Reveal>
          <h3 className="eyebrow text-rose">My creative process</h3>
        </Reveal>
        <motion.dl
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={inView}
          className="mt-6 grid border-t border-ink/15 md:grid-cols-3"
        >
          {process.map((p, i) => (
            <motion.div
              key={p.title}
              variants={fadeUp}
              className={`border-b border-ink/15 py-8 md:border-b-0 md:py-10 ${i > 0 ? 'md:border-l md:pl-8' : 'md:pr-8'}`}
            >
              <dt className="font-serif text-[1.9rem] leading-tight">{p.title}</dt>
              <dd className="mt-3 leading-relaxed text-ink/70">{p.body}</dd>
            </motion.div>
          ))}
        </motion.dl>

        <div className="mt-14">
          <Reveal>
            <h3 className="eyebrow text-rose">Signature style</h3>
          </Reveal>
          <motion.ul variants={stagger} initial="hidden" whileInView="show" viewport={inView} className="mt-5 flex flex-wrap gap-2">
            {signatureStyle.map((s) => (
              <motion.li
                key={s}
                variants={fadeUp}
                className="caps border border-ink/20 px-4 py-2.5 text-[0.68rem] transition-colors hover:border-ink hover:bg-ink hover:text-porcelain"
              >
                {s}
              </motion.li>
            ))}
          </motion.ul>
        </div>
      </div>
    </section>
  )
}
