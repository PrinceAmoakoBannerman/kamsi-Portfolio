import { motion } from 'framer-motion'
import { Download } from 'lucide-react'
import { portfolio } from '../data/portfolio'
import { ButtonLink } from './ui/Button'
import { socialIcon, socialLabel } from './ui/BrandIcons'
import { easeOut } from './ui/Reveal'

export function Hero() {
  const { person, meta, socials } = portfolio

  return (
    <section id="top" aria-labelledby="hero-title" className="bg-ink text-porcelain">
      <div className="container-page grid min-h-[100svh] grid-cols-1 gap-8 pt-20 pb-12 sm:gap-10 md:pt-28 lg:grid-cols-12 lg:items-center lg:gap-8">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, ease: easeOut }}
          className="order-2 lg:order-1 lg:col-span-7"
        >
          <p className="eyebrow text-blush">{person.title}</p>

          <h1 id="hero-title" className="mt-5">
            <span className="block font-serif text-[2.2rem] leading-none sm:text-6xl">Work with</span>
            <span className="-mt-1 block pb-2 font-script text-[5rem] leading-[1.1] text-blush sm:text-[8.5rem] lg:text-[10rem]">
              {person.name}
            </span>
          </h1>

          <p className="mt-3 max-w-lg text-lg leading-relaxed text-porcelain/80 sm:text-xl">
            {person.tagline} {person.niche}.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <ButtonLink variant="blush" href="#packages">
              View packages
            </ButtonLink>
            <ButtonLink
              variant="ghost-light"
              href={meta.cvUrl}
              download={meta.cvFileName}
              icon={<Download size={16} aria-hidden />}
            >
              Download media kit
            </ButtonLink>
          </div>

          <ul className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-1" aria-label="Social profiles">
            {socials.map((s) => {
              const Icon = socialIcon[s.platform]
              return (
                <li key={s.platform}>
                  <a
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${socialLabel[s.platform]} ${s.handle}`}
                    className="flex min-h-11 items-center gap-2 text-sm text-porcelain/70 transition-colors hover:text-blush"
                  >
                    <Icon size={18} />
                    <span>{s.handle}</span>
                  </a>
                </li>
              )
            })}
          </ul>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, ease: easeOut }}
          className="order-1 mx-auto w-[56%] max-w-[15rem] sm:w-[60%] sm:max-w-sm lg:order-2 lg:col-span-5 lg:w-full lg:max-w-none"
        >
          <img
            src={person.heroImage.src}
            srcSet={person.heroImage.srcSet}
            sizes="(min-width: 1024px) 40vw, 80vw"
            width={person.heroImage.width}
            height={person.heroImage.height}
            alt={person.heroImage.alt}
            fetchPriority="high"
            decoding="async"
            className="aspect-[4/5] w-full rounded-2xl object-cover object-[50%_20%] grayscale"
          />
        </motion.div>
      </div>
    </section>
  )
}
