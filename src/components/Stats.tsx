import { animate, motion, useInView, useReducedMotion } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import { portfolio } from '../data/portfolio'
import { fadeUp, inView, stagger } from './ui/motion'

function CountUp({ value }: { value: string }) {
  const match = value.match(/^(\d+)(.*)$/)
  const target = match ? Number(match[1]) : 0
  const suffix = match ? match[2] : ''
  const numeric = !!match
  const ref = useRef<HTMLSpanElement>(null)
  const seen = useInView(ref, { once: true, margin: '-10% 0px' })
  const reduce = useReducedMotion()
  const [n, setN] = useState(0)

  useEffect(() => {
    if (!seen || !numeric || reduce) return
    const controls = animate(0, target, { duration: 1.8, ease: [0.22, 1, 0.36, 1], onUpdate: (v) => setN(Math.round(v)) })
    return () => controls.stop()
  }, [seen, reduce, target, numeric])

  if (!numeric) return <span>{value}</span>
  return (
    <span ref={ref} aria-label={value}>
      <span aria-hidden>
        {reduce ? target : n}
        {suffix}
      </span>
    </span>
  )
}

export function Stats() {
  const { about } = portfolio
  return (
    <section aria-label="Audience numbers" className="border-b border-ink/10 bg-porcelain">
      <motion.dl
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={inView}
        className="container-page grid grid-cols-2 lg:grid-cols-4"
      >
        {about.stats.map((s, i) => (
          <motion.div
            key={s.label}
            variants={fadeUp}
            className={`flex flex-col-reverse items-center gap-1.5 py-9 text-center md:py-12 ${
              i % 2 === 1 ? 'border-l border-ink/10' : ''
            } ${i > 1 ? 'border-t border-ink/10 lg:border-t-0' : ''} ${i === 2 ? 'lg:border-l' : ''}`}
          >
            <dt className="caps text-[0.68rem] text-mute">{s.label}</dt>
            <dd className="font-serif text-5xl leading-none md:text-6xl">
              <CountUp value={s.value} />
            </dd>
          </motion.div>
        ))}
      </motion.dl>
    </section>
  )
}
