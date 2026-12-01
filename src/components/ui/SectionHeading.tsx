import type { ReactNode } from 'react'
import { Reveal } from './Reveal'

interface Props {
  eyebrow: string
  title: ReactNode
  id?: string
  tone?: 'light' | 'dark'
  className?: string
}

export function SectionHeading({ eyebrow, title, id, tone = 'light', className = '' }: Props) {
  const muted = tone === 'dark' ? 'text-mute-dark' : 'text-mute'
  return (
    <Reveal className={className}>
      <p className={`eyebrow ${muted}`}>{eyebrow}</p>
      <h2 id={id} className="mt-4 font-serif text-[2.6rem] leading-[1] text-balance sm:text-6xl lg:text-7xl">
        {title}
      </h2>
    </Reveal>
  )
}
