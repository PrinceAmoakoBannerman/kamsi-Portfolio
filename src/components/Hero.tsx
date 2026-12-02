import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { portfolio } from '../data/portfolio'
import { easeOut } from './ui/motion'

function Line({ children, delay, ready, className = '' }: { children: React.ReactNode; delay: number; ready: boolean; className?: string }) {
  return (
    <span className="block overflow-hidden pb-[0.08em]">
      <motion.span
        initial={{ y: '110%' }}
        animate={ready ? { y: 0 } : { y: '110%' }}
        transition={{ duration: 1.1, ease: easeOut, delay }}
        className={`block ${className}`}
      >
        {children}
      </motion.span>
    </span>
  )
}

const fade = (delay: number, ready: boolean) => ({
  initial: { opacity: 0, y: 14 },
  animate: ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 },
  transition: { duration: 0.9, ease: easeOut, delay },
})

export function Hero({ ready }: { ready: boolean }) {
  const { person } = portfolio

  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="relative isolate grid min-h-[calc(100svh-6.25rem)] overflow-hidden bg-ink lg:min-h-[calc(100svh-6.75rem)] lg:grid-cols-2 lg:bg-porcelain"
    >
      {/* Photo: full-bleed on phones, right half on desktop */}
      <div className="absolute inset-0 -z-10 overflow-hidden lg:relative lg:order-2 lg:z-0">
        <motion.img
          initial={{ scale: 1.14, opacity: 0.4 }}
          animate={ready ? { scale: 1, opacity: 1 } : { scale: 1.14, opacity: 0.4 }}
          transition={{ duration: 2.2, ease: easeOut }}
          src={person.heroImage.src}
          srcSet={person.heroImage.srcSet}
          sizes="(min-width: 1024px) 50vw, 100vw"
          width={person.heroImage.width}
          height={person.heroImage.height}
          alt={person.heroImage.alt}
          fetchPriority="high"
          decoding="async"
          className="h-full w-full object-cover object-[50%_15%] grayscale"
        />
        <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink via-ink/35 via-45% to-transparent lg:hidden" />
        <motion.div
          aria-hidden
          initial={{ opacity: 0 }}
          animate={{ opacity: ready ? 1 : 0 }}
          transition={{ duration: 1.2, delay: 0.9 }}
          className="absolute inset-3 border border-porcelain/30 lg:inset-6"
        />
      </div>

      <div className="container-page flex flex-col justify-end pt-24 pb-12 text-porcelain lg:order-1 lg:mr-0 lg:max-w-[39rem] lg:justify-center lg:py-20 lg:text-ink">
        <h1 id="hero-title" className="font-serif leading-[0.9]">
          <Line ready={ready} delay={0.3} className="text-[3.4rem] sm:text-7xl lg:text-[6.5rem]">
            Work with
          </Line>
          <Line ready={ready} delay={0.45} className="text-[4.8rem] italic sm:text-8xl lg:text-[8.5rem]">
            {person.name}
          </Line>
        </h1>

        <motion.p {...fade(0.8, ready)} className="caps mt-5 flex items-center gap-3 text-[0.7rem] text-blush lg:text-rose">
          <span aria-hidden className="h-px w-8 bg-current" />
          {person.title}
        </motion.p>

        <motion.a
          {...fade(1, ready)}
          href="#packages"
          className="caps group mt-9 inline-flex min-h-13 w-fit items-center gap-4 bg-porcelain px-7 text-[0.75rem] text-ink transition-colors hover:bg-blush lg:bg-ink lg:text-porcelain lg:hover:bg-rose"
        >
          View packages
          <ArrowRight size={16} aria-hidden className="transition-transform duration-300 group-hover:translate-x-1" />
        </motion.a>
      </div>
    </section>
  )
}
