import { portfolio } from '../data/portfolio'
import { Reveal } from './ui/Reveal'
import { SectionHeading } from './ui/SectionHeading'

export function About() {
  const { about } = portfolio
  return (
    <section id="about" aria-labelledby="about-title" className="py-20 md:py-32">
      <div className="container-page grid gap-14 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-7">
          <SectionHeading id="about-title" eyebrow="About" title="Hello, I'm Kamsi." />
          <Reveal className="mt-10 max-w-xl space-y-6 text-lg leading-relaxed text-ink/80 md:text-xl">
            {about.paragraphs.map((p, i) => (
              <p key={i} className={i === 0 ? 'text-ink' : undefined}>
                {p}
              </p>
            ))}
          </Reveal>
        </div>

        <Reveal className="lg:col-span-5 lg:pt-6">
          <img
            src={about.image.src}
            srcSet={about.image.srcSet}
            sizes="(min-width: 1024px) 28vw, 80vw"
            width={about.image.width}
            height={about.image.height}
            alt={about.image.alt}
            loading="lazy"
            decoding="async"
            className="mx-auto aspect-[4/5] w-full max-w-[20rem] sm:max-w-sm rounded-2xl object-cover object-top lg:ml-auto"
          />
        </Reveal>
      </div>

      <div className="container-page mt-16 md:mt-24">
        <dl className="grid grid-cols-2 gap-y-10 border-t border-ink/15 pt-10 lg:grid-cols-4">
          {about.stats.map((s) => (
            <div key={s.label} className="flex flex-col-reverse gap-2">
              <dt className="text-sm text-mute">{s.label}</dt>
              <dd className="font-serif text-[2.75rem] leading-none sm:text-5xl md:text-6xl">{s.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
