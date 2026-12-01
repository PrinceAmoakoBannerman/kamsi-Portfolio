import { motion } from 'framer-motion'
import { ArrowDown } from 'lucide-react'
import { portfolio } from '../data/portfolio'
import { ButtonLink } from './ui/Button'
import { socialIcon, socialLabel } from './ui/BrandIcons'
import { easeOut } from './ui/motion'

function Line({ children, delay, className = '' }: { children: React.ReactNode; delay: number; className?: string }) {
  return (
    <span className="block overflow-hidden pb-[0.08em]">
      <motion.span
        initial={{ y: '110%' }}
        animate={{ y: 0 }}
        transition={{ duration: 1, ease: easeOut, delay }}
        className={`block ${className}`}
      >
        {children}
      </motion.span>
    </span>
  )
}

const fade = (delay: number) => ({
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, ease: easeOut, delay },
})

export function Hero() {
  const { person, socials } = portfolio

  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="relative isolate grid min-h-[calc(100svh-6.25rem)] overflow-hidden bg-ink lg:min-h-[calc(100svh-6.75rem)] lg:grid-cols-2 lg:bg-porcelain"
    >
      {/* Photo: full-bleed behind the text on phones, right column on desktop */}
      <div className="absolute inset-0 -z-10 overflow-hidden lg:relative lg:order-2 lg:z-0">
        <motion.img
          initial={{ scale: 1.14, opacity: 0.4 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 2.2, ease: easeOut }}
          src={person.heroImage.src}
          srcSet={person.heroImage.srcSet}
          sizes="(min-width: 1024px) 50vw, 100vw"
          width={person.heroImage.width}
          height={person.heroImage.height}
          alt={person.heroImage.alt}
          fetchPriority="high"
          decoding="async"
          className="h-full w-full object-cover object-[50%_18%]"
        />
        <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink via-ink/45 to-ink/5 lg:hidden" />
      </div>

      <div className="container-page flex flex-col justify-end pt-24 pb-10 text-porcelain lg:order-1 lg:mr-0 lg:max-w-[39rem] lg:justify-center lg:py-20 lg:text-ink">
        <motion.p {...fade(0.2)} className="eyebrow text-blush lg:text-rose">
          {person.title}
        </motion.p>

        <h1 id="hero-title" className="mt-4 font-serif leading-[0.92]">
          <Line delay={0.3} className="text-[3.6rem] sm:text-7xl lg:text-[6.5rem]">
            Work with
          </Line>
          <Line delay={0.42} className="text-[4.6rem] italic sm:text-8xl lg:text-[8.5rem]">
            {person.name}
          </Line>
        </h1>

        <motion.p {...fade(0.75)} className="mt-5 max-w-md text-[1.05rem] leading-relaxed text-porcelain/85 lg:text-lg lg:text-ink/75">
          {person.tagline} {person.niche}.
        </motion.p>

        <motion.div {...fade(0.9)} className="mt-8 grid gap-3 sm:flex">
          <ButtonLink variant="light" href="#packages" className="lg:bg-ink lg:text-porcelain lg:hover:bg-rose">
            View packages
          </ButtonLink>
          <ButtonLink
            variant="ghost-light"
            href="#contact"
            className="lg:border-ink lg:text-ink lg:hover:bg-ink lg:hover:text-porcelain"
          >
            Work with me
          </ButtonLink>
        </motion.div>

        <motion.ul {...fade(1.05)} className="mt-7 flex items-center gap-1" aria-label="Social profiles">
          {socials.map((s) => {
            const Icon = socialIcon[s.platform]
            return (
              <li key={s.platform}>
                <a
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${socialLabel[s.platform]} ${s.handle}`}
                  className="grid size-11 place-items-center text-porcelain/80 transition-colors hover:text-blush lg:text-ink/70 lg:hover:text-rose"
                >
                  <Icon size={19} />
                </a>
              </li>
            )
          })}
        </motion.ul>
      </div>

      <motion.a
        href="#about"
        aria-label="Scroll to about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 6, 0] }}
        transition={{ opacity: { delay: 1.4 }, y: { delay: 1.4, duration: 2, repeat: Infinity, ease: 'easeInOut' } }}
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 lg:left-1/4 lg:grid lg:size-11 lg:place-items-center"
      >
        <ArrowDown size={18} strokeWidth={1.5} />
      </motion.a>
    </section>
  )
}
