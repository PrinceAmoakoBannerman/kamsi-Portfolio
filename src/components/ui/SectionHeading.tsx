import { motion } from 'framer-motion'
import type { ReactNode } from 'react'
import { easeOut, inView } from './motion'

interface Props {
  eyebrow: string
  title: ReactNode
  id?: string
  tone?: 'light' | 'dark'
  className?: string
}

export function SectionHeading({ eyebrow, title, id, tone = 'light', className = '' }: Props) {
  const accent = tone === 'dark' ? 'text-blush' : 'text-rose'
  return (
    <motion.div initial="hidden" whileInView="show" viewport={inView} className={className}>
      <motion.p
        variants={{ hidden: { opacity: 0 }, show: { opacity: 1, transition: { duration: 0.8 } } }}
        className={`eyebrow ${accent}`}
      >
        {eyebrow}
      </motion.p>
      <div className="overflow-hidden pb-1">
        <motion.h2
          id={id}
          variants={{ hidden: { y: '105%' }, show: { y: 0, transition: { duration: 0.9, ease: easeOut, delay: 0.05 } } }}
          className="mt-4 font-serif text-[2.75rem] leading-[1.02] text-balance sm:text-6xl lg:text-7xl"
        >
          {title}
        </motion.h2>
      </div>
    </motion.div>
  )
}
