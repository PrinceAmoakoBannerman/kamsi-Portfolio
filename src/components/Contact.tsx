import { Download, Mail, Phone } from 'lucide-react'
import { portfolio } from '../data/portfolio'
import { WhatsAppIcon, socialIcon, socialLabel } from './ui/BrandIcons'
import { ButtonLink } from './ui/Button'
import { Reveal } from './ui/Reveal'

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
  ]

  return (
    <section id="contact" aria-labelledby="contact-title" className="bg-ink text-porcelain">
      <div className="container-page grid gap-14 py-24 md:py-32 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-7">
          <Reveal>
            <p className="eyebrow text-mute-dark">Contact</p>
            <h2 id="contact-title" className="mt-4 font-serif text-6xl leading-[1] sm:text-7xl">
              {contact.heading}
            </h2>
            <p className="mt-6 max-w-md text-lg text-porcelain/75 md:text-xl">{contact.prompt}</p>

            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <ButtonLink variant="blush" href={contact.whatsappUrl} external icon={<WhatsAppIcon size={16} />}>
                Book on WhatsApp
              </ButtonLink>
              <ButtonLink variant="ghost-light" href={`mailto:${contact.email}`} icon={<Mail size={16} aria-hidden />}>
                Send an email
              </ButtonLink>
            </div>
            <p className="mt-4 text-sm text-mute-dark">{contact.bookingNote}</p>
          </Reveal>

          <ul className="mt-14 border-t border-porcelain/15">
            {rows.map(({ label, value, href, Icon, external }) => (
              <li key={label} className="border-b border-porcelain/15">
                <a
                  href={href}
                  {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  className="flex items-center gap-4 py-4 transition-colors hover:text-blush"
                >
                  <Icon size={18} aria-hidden />
                  <span className="w-24 text-sm text-mute-dark">{label}</span>
                  <span className="flex-1 truncate md:text-lg">{value}</span>
                </a>
              </li>
            ))}
            <li className="border-b border-porcelain/15">
              <a
                href={meta.cvUrl}
                download={meta.cvFileName}
                className="flex items-center gap-4 py-4 transition-colors hover:text-blush"
              >
                <Download size={18} aria-hidden />
                <span className="w-24 text-sm text-mute-dark">Media kit</span>
                <span className="flex-1 md:text-lg">Download PDF</span>
              </a>
            </li>
          </ul>
        </div>

        <Reveal className="lg:col-span-5">
          <img
            src={contact.image.src}
            srcSet={contact.image.srcSet}
            sizes="(min-width: 1024px) 30vw, 80vw"
            width={contact.image.width}
            height={contact.image.height}
            alt={contact.image.alt}
            loading="lazy"
            decoding="async"
            className="mx-auto aspect-[3/4] w-full max-w-sm rounded-2xl object-cover object-[50%_25%] lg:mr-0"
          />
        </Reveal>
      </div>
    </section>
  )
}
