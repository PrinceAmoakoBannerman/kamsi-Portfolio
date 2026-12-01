import { portfolio } from '../data/portfolio'

const year = new Date().getFullYear()

export function Footer() {
  const { person, meta } = portfolio
  return (
    <footer className="border-t border-porcelain/10 bg-ink text-porcelain/60">
      <div className="container-page flex flex-col items-center justify-between gap-3 pt-8 pb-[max(2rem,env(safe-area-inset-bottom))] text-sm sm:flex-row">
        <p>
          © {year} {person.name} · {meta.brand}
        </p>
        <a href="#top" className="transition-colors hover:text-blush">
          Back to top
        </a>
      </div>
    </footer>
  )
}
