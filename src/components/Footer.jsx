import { Lock } from 'lucide-react'
import { site } from '../config/site'
import { Container } from './ui'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="safe-bottom border-t border-line bg-paper">
      <Container className="py-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <div className="flex items-center gap-2">
              <span className="grid size-7 place-items-center rounded bg-brand text-white">
                <Lock className="size-4" aria-hidden="true" />
              </span>
              <span className="text-base font-bold text-ink">{site.brand}</span>
            </div>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-copy">
              Final-year AI and full-stack projects with complete source code, documentation,
              Docker setup, and setup support.
            </p>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap gap-4">
            {site.nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm font-normal text-copy hover:text-accent"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="mt-6 border-t border-line pt-6">
          <p className="text-xs leading-relaxed text-subtle">
            MovieLens 32M is not included and remains subject to its non-commercial educational and
            research license. NammaHomes price estimates are statistical estimates, not formal
            appraisals or guaranteed valuations.
          </p>
          <p className="mt-3 text-xs text-subtle">
            Copyright {year} {site.brand}. All project code is provided for the agreed use only.
          </p>
        </div>
      </Container>
    </footer>
  )
}
