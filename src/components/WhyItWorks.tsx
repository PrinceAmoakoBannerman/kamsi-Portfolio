import { portfolio } from '../data/portfolio'
import { Reveal } from './ui/Reveal'
import { SectionHeading } from './ui/SectionHeading'

export function WhyItWorks() {
  const { whyItWorks } = portfolio
  return (
    <section aria-labelledby="why-title" className="bg-ink py-24 text-porcelain md:py-32">
      <div className="container-page">
        <SectionHeading
          id="why-title"
          eyebrow="Why it works"
          tone="dark"
          title="Why brand collaborations work"
          className="max-w-3xl"
        />

        <Reveal>
          <ul className="mt-14 grid gap-10 md:mt-20 md:grid-cols-3 md:gap-12">
            {whyItWorks.map((w) => (
              <li key={w.title}>
                <h3 className="font-serif text-3xl leading-tight">{w.title}</h3>
                <p className="mt-3 leading-relaxed text-porcelain/70">{w.body}</p>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
