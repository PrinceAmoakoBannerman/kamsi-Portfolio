import { portfolio } from '../data/portfolio'
import { Reveal } from './ui/Reveal'
import { SectionHeading } from './ui/SectionHeading'

export function Interests() {
  const { interests } = portfolio
  return (
    <section aria-labelledby="interests-title" className="bg-shell py-24 md:py-32">
      <div className="container-page grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <SectionHeading id="interests-title" eyebrow="Creative interests" title="What I create content around" />
        </div>

        <Reveal className="lg:col-span-7">
          <ul>
            {interests.map((it) => (
              <li key={it.label} className="border-b border-ink/12 py-5 font-serif text-2xl leading-tight first:border-t md:py-6 md:text-[2rem]">
                {it.label}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
