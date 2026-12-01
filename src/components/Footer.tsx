import { portfolio } from '../data/portfolio'
import { socialIcon, socialLabel } from './ui/BrandIcons'

const year = new Date().getFullYear()

export function Footer() {
  const { person, meta, nav, socials, contact } = portfolio
  return (
    <footer className="border-t border-porcelain/10 bg-ink text-porcelain">
      <div className="container-page grid gap-10 py-14 md:grid-cols-3">
        <div>
          <a href="#top" className="font-serif text-4xl font-semibold">
            {person.name}
          </a>
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-porcelain/60">{person.niche}.</p>
        </div>

        <nav aria-label="Footer">
          <p className="caps text-[0.68rem] text-mute-dark">Explore</p>
          <ul className="mt-4 grid grid-cols-2 gap-y-1 md:grid-cols-1">
            {nav.map((n) => (
              <li key={n.id}>
                <a href={`#${n.id}`} className="inline-block py-1.5 text-porcelain/80 transition-colors hover:text-blush">
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className="caps text-[0.68rem] text-mute-dark">Get in touch</p>
          <a href={`mailto:${contact.email}`} className="mt-4 inline-block py-1.5 text-porcelain/80 hover:text-blush">
            {contact.email}
          </a>
          <ul className="mt-3 flex gap-2">
            {socials.map((s) => {
              const Icon = socialIcon[s.platform]
              return (
                <li key={s.platform}>
                  <a
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${socialLabel[s.platform]} ${s.handle}`}
                    className="grid size-11 place-items-center border border-porcelain/20 transition-colors hover:border-blush hover:text-blush"
                  >
                    <Icon size={18} />
                  </a>
                </li>
              )
            })}
          </ul>
        </div>
      </div>
      <div className="border-t border-porcelain/10">
        <p className="container-page caps pt-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] text-center text-[0.62rem] text-porcelain/50 md:text-left">
          © {year} {person.name} · {meta.brand}
        </p>
      </div>
    </footer>
  )
}
