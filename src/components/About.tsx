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
          {/* bow-pattern panel from the media kit, offset behind the arch */}
          <motion.div
            aria-hidden
            initial={{ opacity: 0, x: 24, y: -24 }}
            whileInView={{ opacity: 1, x: 0, y: 0 }}
            viewport={inView}
            transition={{ duration: 1.2, ease: easeOut, delay: 0.2 }}
            className="absolute -top-6 -right-8 bottom-16 left-10 bg-[url('/images/ribbon-400.webp')] bg-cover bg-center"
          />
          <Photo
            image={about.image}
            sizes="(min-width: 1024px) 30vw, 78vw"
            shape="arch"
            className="aspect-[3/4] ring-[6px] ring-porcelain"
            imgClassName="object-top"
          />
          <figcaption className="caps mt-5 flex items-center gap-3 text-[0.62rem] text-mute">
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
