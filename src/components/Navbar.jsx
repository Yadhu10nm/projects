import { useEffect, useState } from 'react'
import { Lock, Menu, MessageCircle, Moon, Sun, X } from 'lucide-react'
import { site } from '../config/site'
import { whatsappLink } from '../utils/whatsapp'
import { Container } from './ui'

const whatsappHref = whatsappLink('Hi Code Vault, I am interested in your projects.')

function getInitialDark() {
  if (typeof document === 'undefined') return false
  return document.documentElement.classList.contains('dark')
}

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [dark, setDark] = useState(getInitialDark)

  useEffect(() => {
    const root = document.documentElement
    root.classList.toggle('dark', dark)
    try {
      localStorage.setItem('theme', dark ? 'dark' : 'light')
    } catch {
      // ignore storage failures (private mode, etc.)
    }
  }, [dark])

  return (
    <header className="safe-top sticky top-0 z-50 border-b border-line bg-paper">
      <Container className="flex h-header items-center justify-between gap-4">
        <a href="#top" className="flex items-center gap-2 rounded">
          <span className="grid size-7 place-items-center rounded bg-brand text-white">
            <Lock className="size-4" aria-hidden="true" />
          </span>
          <span className="text-base font-bold text-ink">{site.brand}</span>
        </a>

        <nav aria-label="Primary navigation" className="hidden items-center gap-6 md:flex">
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

        <div className="flex items-center gap-2">
          <button
            type="button"
            aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
            aria-pressed={dark}
            onClick={() => setDark((value) => !value)}
            className="grid size-8 place-items-center rounded border border-line bg-paper text-ink hover:bg-muted"
          >
            {dark ? (
              <Sun className="size-4" aria-hidden="true" />
            ) : (
              <Moon className="size-4" aria-hidden="true" />
            )}
          </button>

          <a
            href={whatsappHref}
            target="_blank"
            rel="noreferrer"
            aria-label="Chat with Code Vault on WhatsApp"
            className="inline-flex h-8 items-center gap-2 rounded border border-transparent bg-brand px-2.5 text-sm font-medium text-white hover:bg-brand/90 sm:px-3"
          >
            <MessageCircle className="size-4" aria-hidden="true" />
            <span className="hidden sm:inline">WhatsApp</span>
          </a>

          <button
            type="button"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((value) => !value)}
            className="grid size-8 place-items-center rounded border border-line bg-paper text-ink hover:bg-muted md:hidden"
          >
            {open ? <X className="size-4" /> : <Menu className="size-4" />}
          </button>
        </div>
      </Container>

      <div
        id="mobile-menu"
        className={`${open ? 'border-t border-line bg-paper' : 'hidden'} md:hidden`}
      >
        <Container className="flex flex-col gap-4 py-4">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-4">
            {site.nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="text-base font-medium text-ink hover:text-accent"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <a
            href={whatsappHref}
            target="_blank"
            rel="noreferrer"
            onClick={() => setOpen(false)}
            className="inline-flex h-header items-center justify-center gap-2 rounded bg-brand px-4 text-sm font-medium text-white hover:bg-brand/90"
          >
            <MessageCircle className="size-4" aria-hidden="true" />
            WhatsApp
          </a>
        </Container>
      </div>
    </header>
  )
}
