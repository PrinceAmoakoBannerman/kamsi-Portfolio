import { portfolio } from '../data/portfolio'
import { Reveal } from './ui/Reveal'

export function Testimonial() {
  const { testimonial: t } = portfolio
  return (
    <section aria-labelledby="feedback-title" className="bg-blush-soft py-20 md:py-32">
      <div className="container-page">
        <Reveal className="mx-auto max-w-3xl text-center">
          <h2 id="feedback-title" className="eyebrow text-rose">
            Client feedback
          </h2>
          <figure className="mt-8">
            <blockquote className="font-serif text-[2rem] leading-[1.2] text-balance italic md:text-5xl">“{t.quote}”</blockquote>
            <figcaption className="mt-10 flex items-center justify-center gap-4">
              <img
                src={t.image.src}
                width={t.image.width}
                height={t.image.height}
                alt={t.image.alt}
                loading="lazy"
                decoding="async"
                className="size-14 rounded-full object-cover"
              />
              <span className="text-left">
                <span className="caps block text-[0.75rem]">{t.author}</span>
                <span className="block text-sm text-ink/65">{t.role}</span>
              </span>
            </figcaption>
          </figure>
        </Reveal>
      </div>
    </section>
  )
}
