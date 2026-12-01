import { portfolio } from '../data/portfolio'
import { ImageReveal, Reveal } from './ui/Reveal'
import { SectionHeading } from './ui/SectionHeading'

export function About() {
  const { about } = portfolio
  return (
    <section id="about" aria-labelledby="about-title" className="py-20 md:py-32">
      <div className="container-page grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
        <ImageReveal
          image={about.image}
          sizes="(min-width: 1024px) 34vw, 90vw"
          className="aspect-[4/5] lg:col-span-5"
          imgClassName="object-top"
        />

        <div className="lg:col-span-7">
          <SectionHeading id="about-title" eyebrow="About me" title={<>Hello, I'm <em>Kamsi.</em></>} />
          <Reveal className="mt-8 max-w-xl space-y-5 text-[1.05rem] leading-relaxed text-ink/75 md:text-lg">
            {about.paragraphs.map((p, i) => (
              <p key={i} className={i === 0 ? 'font-serif text-[1.6rem] leading-snug text-ink md:text-3xl' : undefined}>
                {p}
              </p>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  )
}
