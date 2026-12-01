import { WhatsAppIcon } from './BrandIcons'

interface Props {
  href: string
  text: string
  className?: string
}

/** Round badge with text running around its edge; links out (e.g. to WhatsApp). */
export function Badge({ href, text, className = '' }: Props) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Book a collaboration on WhatsApp"
      className={`group grid size-28 place-items-center rounded-full bg-blush text-ink shadow-[0_18px_40px_-18px_rgba(0,0,0,0.6)] transition-colors hover:bg-porcelain md:size-32 ${className}`}
    >
      <svg viewBox="0 0 100 100" aria-hidden className="col-start-1 row-start-1 size-full animate-[spin_18s_linear_infinite] motion-reduce:animate-none">
        <defs>
          <path id="badge-circle" d="M50,50 m-37,0 a37,37 0 1,1 74,0 a37,37 0 1,1 -74,0" />
        </defs>
        <text fill="currentColor" style={{ fontSize: '8.2px', textTransform: 'uppercase', fontWeight: 500 }}>
          <textPath href="#badge-circle" textLength="230" lengthAdjust="spacing">
            {text}
          </textPath>
        </text>
      </svg>
      <WhatsAppIcon size={22} className="col-start-1 row-start-1 transition-transform duration-300 group-hover:scale-110" />
    </a>
  )
}
