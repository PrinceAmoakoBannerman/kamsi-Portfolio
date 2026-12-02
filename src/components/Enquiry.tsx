import { motion } from 'framer-motion'
import { ArrowRight, ChevronDown } from 'lucide-react'
import { useId, useState, type FormEvent } from 'react'
import { portfolio } from '../data/portfolio'
import { fadeUp, inView, stagger } from './ui/motion'
import { Reveal } from './ui/Reveal'
import { SectionHeading } from './ui/SectionHeading'

const budgets = ['Under GH₵500', 'GH₵500 – GH₵1,000', 'GH₵1,000 – GH₵3,000', 'GH₵3,000+', 'Not sure yet']

const field =
  'w-full rounded-none border-0 border-b border-ink/25 bg-transparent px-0 py-3 text-base text-ink placeholder:text-ink/35 transition-colors focus:border-rose focus:ring-0 focus:outline-none'
const label = 'caps block text-[0.65rem] text-mute'

export function Enquiry() {
  const { packages, contact } = portfolio
  const id = useId()
  const [form, setForm] = useState({ name: '', brand: '', pkg: '', budget: '', message: '' })
  const set = (k: keyof typeof form) => (e: { target: { value: string } }) => setForm((f) => ({ ...f, [k]: e.target.value }))

  function submit(e: FormEvent) {
    e.preventDefault()
    const brand = form.brand.trim()
    const details = [form.pkg && `Package: ${form.pkg}`, form.budget && `Budget: ${form.budget}`].filter(Boolean)
    const text = [
      `Hi Kamsi, I'm ${form.name.trim()}${brand ? ` from ${brand}` : ''}.`,
      details.join('\n'),
      form.message.trim(),
    ]
      .filter(Boolean)
      .join('\n\n')
    const url = `https://wa.me/${contact.whatsappNumber}?text=${encodeURIComponent(text)}`
    window.open(url, '_blank', 'noopener,noreferrer')
  }

  return (
    <section id="enquire" aria-labelledby="enquire-title" className="bg-shell py-20 md:py-32">
      <div className="container-page grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <SectionHeading id="enquire-title" eyebrow="Enquire" title={<>Start a <em className="text-rose">project</em></>} />
          <Reveal>
            <p className="mt-6 max-w-sm text-ink/70">
              Tell me a little about your brand. Your message opens in WhatsApp, ready to send, and I'll reply there.
            </p>
          </Reveal>
        </div>

        <motion.form
          onSubmit={submit}
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={inView}
          className="grid gap-8 sm:grid-cols-2 lg:col-span-7"
        >
          <motion.div variants={fadeUp}>
            <label htmlFor={`${id}-name`} className={label}>
              Your name *
            </label>
            <input id={`${id}-name`} required autoComplete="name" value={form.name} onChange={set('name')} className={field} placeholder="Ama Mensah" />
          </motion.div>

          <motion.div variants={fadeUp}>
            <label htmlFor={`${id}-brand`} className={label}>
              Brand / business
            </label>
            <input id={`${id}-brand`} autoComplete="organization" value={form.brand} onChange={set('brand')} className={field} placeholder="Your brand" />
          </motion.div>

          <motion.div variants={fadeUp} className="relative">
            <label htmlFor={`${id}-pkg`} className={label}>
              Package
            </label>
            <select id={`${id}-pkg`} value={form.pkg} onChange={set('pkg')} className={`${field} appearance-none pr-8 ${form.pkg ? '' : 'text-ink/35'}`}>
              <option value="">Choose a package</option>
              {packages.map((p) => (
                <option key={p.id} value={p.name} className="text-ink">
                  {p.name}
                </option>
              ))}
              <option value="Not sure yet" className="text-ink">
                Not sure yet
              </option>
            </select>
            <ChevronDown size={16} aria-hidden className="pointer-events-none absolute right-0 bottom-4 text-ink/50" />
          </motion.div>

          <motion.div variants={fadeUp} className="relative">
            <label htmlFor={`${id}-budget`} className={label}>
              Budget
            </label>
            <select id={`${id}-budget`} value={form.budget} onChange={set('budget')} className={`${field} appearance-none pr-8 ${form.budget ? '' : 'text-ink/35'}`}>
              <option value="">Choose a range</option>
              {budgets.map((b) => (
                <option key={b} value={b} className="text-ink">
                  {b}
                </option>
              ))}
            </select>
            <ChevronDown size={16} aria-hidden className="pointer-events-none absolute right-0 bottom-4 text-ink/50" />
          </motion.div>

          <motion.div variants={fadeUp} className="sm:col-span-2">
            <label htmlFor={`${id}-msg`} className={label}>
              Tell me about the project *
            </label>
            <textarea
              id={`${id}-msg`}
              required
              rows={4}
              value={form.message}
              onChange={set('message')}
              className={`${field} resize-none`}
              placeholder="What you'd like to promote, timelines, anything I should know"
            />
          </motion.div>

          <motion.div variants={fadeUp} className="sm:col-span-2">
            <button
              type="submit"
              className="caps group inline-flex min-h-13 w-full items-center justify-center gap-3 bg-ink px-7 text-porcelain transition-colors duration-300 hover:bg-rose sm:w-auto"
            >
              Send on WhatsApp
              <ArrowRight size={16} aria-hidden className="transition-transform duration-300 group-hover:translate-x-1" />
            </button>
            <p className="mt-4 text-sm text-mute">Nothing is stored on this site. It all goes straight to WhatsApp.</p>
          </motion.div>
        </motion.form>
      </div>
    </section>
  )
}
