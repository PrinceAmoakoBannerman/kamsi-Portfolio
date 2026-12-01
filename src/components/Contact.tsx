import { motion } from 'framer-motion'
import { ChevronRight, Download, Mail, Phone } from 'lucide-react'
import { portfolio } from '../data/portfolio'
import { WhatsAppIcon, socialIcon, socialLabel } from './ui/BrandIcons'
import { ButtonLink } from './ui/Button'
import { fadeUp, inView, stagger } from './ui/motion'
import { Badge } from './ui/Badge'
import { Photo } from './ui/Photo'
import { Reveal } from './ui/Reveal'
import { SectionHeading } from './ui/SectionHeading'

export function Contact() {
  const { contact, socials, meta } = portfolio
  const telHref = `tel:+${contact.whatsappUrl.match(/wa\.me\/(\d+)/)?.[1] ?? ''}`

  const rows = [
    { label: 'Email', value: contact.email, href: `mailto:${contact.email}`, Icon: Mail, external: false },
    { label: 'WhatsApp', value: contact.phoneDisplay, href: contact.whatsappUrl, Icon: WhatsAppIcon, external: true },
    { label: 'Call', value: contact.phoneDisplay, href: telHref, Icon: Phone, external: false },
    ...socials.map((s) => ({
      label: socialLabel[s.platform],
      value: s.handle,
      href: s.url,
      Icon: socialIcon[s.platform],
      external: true,
    })),
    { label: 'Media kit', value: 'Download PDF', href: meta.cvUrl, Icon: Download, external: false, download: meta.cvFileName },
  ]

  return (
    <section id="contact" aria-labelledby="contact-title" className="bg-ink text-porcelain">
      <div className="container-page grid gap-12 py-20 md:py-32 lg:grid-cols-12 lg:gap-16">
        <div className="min-w-0 lg:col-span-7">
          <SectionHeading id="contact-title" eyebrow="Contact" tone="dark" title={<>Let's <em className="text-blush">collaborate</em></>} />
          <Reveal>
            <p className="mt-6 max-w-md text-[1.05rem] leading-relaxed text-porcelain/75 md:text-lg">{contact.prompt}</p>
            <div className="mt-8 grid gap-3 sm:flex">
              <ButtonLink variant="blush" href={contact.whatsappUrl} external icon={<WhatsAppIcon size={16} />}>
                Book on WhatsApp
              </ButtonLink>
              <ButtonLink variant="ghost-light" href={`mailto:${contact.email}`} icon={<Mail size={16} aria-hidden />}>
                Send an email
              </ButtonLink>
            </div>
            <p className="mt-4 text-sm text-mute-dark">{contact.bookingNote}</p>
          </Reveal>

          <motion.ul
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={inView}
            className="mt-12 border-t border-porcelain/15"
          >
            {rows.map(({ label, value, href, Icon, external, ...rest }) => (
              <motion.li key={label} variants={fadeUp} className="border-b border-porcelain/15">
                <a
                  href={href}
                  {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  {...('download' in rest ? { download: rest.download } : {})}
                  className="group flex items-center gap-4 py-4 transition-colors hover:text-blush"
                >
                  <Icon size={18} aria-hidden />
                  <span className="caps w-24 shrink-0 text-[0.65rem] text-mute-dark">{label}</span>
                  <span className="min-w-0 flex-1 [overflow-wrap:anywhere] md:text-lg">{value}</span>
                  <ChevronRight
                    size={16}
                    aria-hidden
                    className="shrink-0 opacity-40 transition-all duration-300 group-hover:translate-x-1 group-hover:opacity-100"
                  />
                </a>
              </motion.li>
            ))}
          </motion.ul>
        </div>

        <figure className="relative mx-auto mb-6 w-[78%] max-w-[22rem] lg:col-span-5 lg:self-center lg:w-full">
          <span aria-hidden className="absolute -inset-3 rounded-t-full border border-blush/40" />
          <Photo
            image={contact.image}
            sizes="(min-width: 1024px) 30vw, 78vw"
            shape="arch"
            className="aspect-[3/4]"
            imgClassName="object-[50%_25%]"
          />
          <Badge href={contact.whatsappUrl} text="Book a collab · Work with Si · " className="absolute -bottom-6 -left-6" />
        </figure>
      </div>
    </section>
  )
}
