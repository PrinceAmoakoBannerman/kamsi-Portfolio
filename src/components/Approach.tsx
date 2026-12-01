import { portfolio } from '../data/portfolio'
import { Reveal } from './ui/Reveal'
import { SectionHeading } from './ui/SectionHeading'

export function Approach() {
  const { approach, process, signatureStyle } = portfolio

  return (
    <section id="approach" aria-labelledby="approach-title" className="py-20 md:py-32">
      <div className="container-page grid gap-14 lg:grid-cols-12 lg:gap-12">
        <Reveal className="order-2 lg:order-1 lg:col-span-4">
          <img
            src={approach.image.src}
            srcSet={approach.image.srcSet}
            sizes="(min-width: 1024px) 26vw, 80vw"
            width={approach.image.width}
            height={approach.image.height}
            alt={approach.image.alt}
            loading="lazy"
            decoding="async"
            className="mx-auto aspect-[4/5] w-full max-w-[20rem] sm:max-w-sm rounded-2xl object-cover object-[50%_30%]"
          />
        </Reveal>

        <div className="order-1 lg:order-2 lg:col-span-8">
          <SectionHeading id="approach-title" eyebrow="My approach" title="How I work with brands" />
          <Reveal className="mt-10 space-y-6">
            {approach.statement.map((s, i) => (
              <p
                key={i}
                className={
                  i === 0
                    ? 'font-serif text-[1.75rem] leading-[1.2] text-balance md:text-4xl'
                    : 'max-w-xl text-lg leading-relaxed text-ink/75 md:text-xl'
                }
              >
                {s}
              </p>
            ))}
          </Reveal>
        </div>
      </div>

      <div className="container-page mt-20 grid gap-12 md:mt-28 lg:grid-cols-12">
        <Reveal className="lg:col-span-8">
          <h3 className="eyebrow text-mute">My creative process</h3>
          <dl className="mt-6 grid gap-8 md:grid-cols-3">
            {process.map((p) => (
              <div key={p.title}>
                <dt className="font-serif text-2xl md:text-3xl">{p.title}</dt>
                <dd className="mt-2 leading-relaxed text-ink/75">{p.body}</dd>
              </div>
            ))}
          </dl>
        </Reveal>

        <Reveal className="lg:col-span-4">
          <h3 className="eyebrow text-mute">Signature style</h3>
          <ul className="mt-6 flex flex-wrap gap-2">
            {signatureStyle.map((s) => (
              <li key={s} className="rounded-full border border-ink/20 px-4 py-2 text-sm">
                {s}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
