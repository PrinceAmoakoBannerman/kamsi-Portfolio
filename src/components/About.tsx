import { motion } from 'framer-motion'
import { portfolio } from '../data/portfolio'
import { easeOut, inView } from './ui/motion'
import { Photo } from './ui/Photo'
import { Reveal } from './ui/Reveal'
import { SectionHeading } from './ui/SectionHeading'

export function About() {
  const { about, person } = portfolio
  return (
    <section id="about" aria-labelledby="about-title" className="overflow-hidden py-20 md:py-32">
      <div className="container-page grid items-center gap-14 lg:grid-cols-12 lg:gap-16">
        <figure className="relative mx-auto w-[78%] max-w-[22rem] lg:col-span-5 lg:w-full">
          <div className="relative">
            {/* soft blush arch behind, hairline arch offset the other way */}
            <motion.span
              aria-hidden
              initial={{ opacity: 0, x: -16, y: 16 }}
              whileInView={{ opacity: 1, x: 0, y: 0 }}
              viewport={inView}
              transition={{ duration: 1.2, ease: easeOut, delay: 0.15 }}
              className="absolute inset-0 translate-x-5 translate-y-5 rounded-t-full bg-blush-soft"
            />
            <motion.span
              aria-hidden
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={inView}
              transition={{ duration: 1.4, ease: easeOut, delay: 0.35 }}
              className="absolute -top-4 -right-4 -bottom-4 -left-4 rounded-t-full border border-rose/35"
            />
            <Photo
              image={about.image}
              sizes="(min-width: 1024px) 30vw, 78vw"
              shape="arch"
              className="relative aspect-[3/4]"
              imgClassName="object-top"
            />
            <motion.svg
              viewBox="0 0 100 100"
              aria-hidden
              initial={{ opacity: 0, scale: 0.6 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={inView}
              transition={{ duration: 0.9, ease: easeOut, delay: 0.6 }}
              className="absolute -right-9 bottom-10 size-24 rounded-full bg-porcelain text-rose shadow-[0_14px_30px_-16px_rgba(22,18,15,0.45)] md:size-28"
            >
              <g className="origin-center animate-[spin_22s_linear_infinite] motion-reduce:animate-none">
                <path id="about-seal" fill="none" d="M50,50 m-35,0 a35,35 0 1,1 70,0 a35,35 0 1,1 -70,0" />
                <text fill="currentColor" style={{ fontSize: '7.6px', textTransform: 'uppercase', fontWeight: 500 }}>
                  <textPath href="#about-seal" textLength="216" lengthAdjust="spacing">
                    Content creator · Brand collaborator ·
                  </textPath>
                </text>
              </g>
              <text x="50" y="57" textAnchor="middle" fill="currentColor" className="font-serif italic" style={{ fontSize: '22px' }}>
                Si
              </text>
            </motion.svg>
          </div>
          <figcaption className="caps mt-10 flex items-center gap-3 text-[0.62rem] text-mute">
            <span aria-hidden className="h-px w-6 bg-current" />
            {person.name}, {person.title}
          </figcaption>
        </figure>

        <div className="lg:col-span-7">
          <SectionHeading id="about-title" eyebrow="About me" title={<>Hello, I'm <em>Kamsi.</em></>} />
          <Reveal className="mt-8 max-w-xl space-y-5 text-[1.05rem] leading-relaxed text-ink/75 md:text-lg">
            {about.paragraphs.map((p, i) => (
              <p key={i} className={i === 0 ? 'font-serif text-[1.6rem] leading-snug text-ink md:text-3xl' : undefined}>
                {p}
              </p>
            ))}
            <p className="font-serif text-xl text-rose italic md:text-2xl">{person.tagline}</p>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
