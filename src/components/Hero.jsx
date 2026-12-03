import { ArrowRight, CheckCircle2, Layers, MessageCircle } from 'lucide-react'
import { site } from '../config/site'
import { whatsappLink } from '../utils/whatsapp'
import { Action, Container } from './ui'

const vaultItems = [
  'Full source code and documentation',
  'Docker-ready three-tier architecture',
  'Backend, frontend, and ML test suites',
  'Setup calls and viva explanation support',
]

export default function Hero() {
  return (
    <section id="top" className="border-b border-line bg-paper">
      <Container className="grid gap-8 py-12 lg:grid-cols-12 lg:py-16">
        <div className="flex flex-col justify-center lg:col-span-7">
          <span className="inline-flex w-fit items-center gap-2 rounded border border-line bg-muted px-2 py-1 text-label font-medium uppercase text-accent">
            <span className="size-1 rounded bg-accent" />
            Final-year ready
          </span>

          <h1 className="mt-6 text-h2 font-bold leading-none text-ink text-balance md:text-display">
            Production-ready projects. Built to be understood.
          </h1>

          <p className="mt-4 max-w-2xl text-base font-normal leading-relaxed text-copy text-pretty md:text-body md:font-medium">
            Complete AI and full-stack builds with source code, documentation, Docker setup, tests,
            and setup support. Pick a project, understand the architecture, and submit with
            confidence.
          </p>

          <div className="mt-6 flex flex-wrap gap-2">
            <Action as="a" href="#projects">
              Browse projects
              <ArrowRight className="size-4" aria-hidden="true" />
            </Action>
            <Action
              as="a"
              href={whatsappLink('Hi Code Vault, I would like to talk about a project.')}
              target="_blank"
              rel="noreferrer"
              variant="secondary"
            >
              <MessageCircle className="size-4" aria-hidden="true" />
              Talk to me
            </Action>
          </div>

          <dl className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {site.stats.map((stat) => (
              <div key={stat.label} className="border-t border-line pt-3">
                <dt className="text-label font-normal uppercase text-subtle">{stat.label}</dt>
                <dd className="mt-1 text-body font-bold tabular-nums text-ink">{stat.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="lg:col-span-5">
          <div className="flex h-full flex-col rounded border border-raised bg-raised p-6 text-white">
            <div className="flex items-center justify-between gap-4">
              <span className="text-label font-medium uppercase text-sky">The vault</span>
              <Layers className="size-6" aria-hidden="true" />
            </div>

            <p className="mt-6 text-h2 font-bold leading-tight text-balance">
              Two complete builds. One clean handover.
            </p>

            <ul className="mt-6 flex flex-col gap-3 text-sm font-normal">
              {vaultItems.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-sky" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-auto border-t border-white/30 pt-4">
              <p className="text-sm text-sky">
                Built for students who want to understand the code, not just submit it.
              </p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}
