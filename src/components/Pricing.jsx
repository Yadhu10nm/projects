import { Check, MessageCircle } from 'lucide-react'
import { packages } from '../data/packages'
import { formatInr } from '../utils/format'
import { whatsappLink } from '../utils/whatsapp'
import { Action, Container, SectionHeading } from './ui'
import Reveal from './Reveal'

export default function Pricing() {
  return (
    <section id="pricing" className="border-b border-line bg-muted">
      <Container className="py-12 lg:py-16">
        <Reveal>
          <SectionHeading
            eyebrow="Pricing"
            title="Packages for every level of support."
            description="The starting price covers the project and the listed inclusions. Custom work, deployment, and extra features are quoted separately."
          />
        </Reveal>

        <div className="mt-8 grid gap-6 lg:grid-cols-3">
          {packages.map((pkg, index) => {
            const highlighted = Boolean(pkg.highlighted)

            return (
              <Reveal key={pkg.id} delay={index * 80} className="h-full">
                <article
                  className={`flex h-full flex-col rounded border p-6 ${
                    highlighted
                      ? 'border-raised bg-raised text-white'
                      : 'border-line bg-paper text-copy'
                  }`}
                >
                  <div className="flex items-center justify-between gap-4">
                    <h3
                      className={`text-body font-bold ${highlighted ? 'text-white' : 'text-ink'}`}
                    >
                      {pkg.name}
                    </h3>
                    {highlighted ? (
                      <span className="rounded bg-paper px-2 py-1 text-label font-medium uppercase text-accent">
                        Most popular
                      </span>
                    ) : null}
                  </div>

                  <p className={`mt-2 text-sm ${highlighted ? 'text-white' : 'text-subtle'}`}>
                    {pkg.tagline}
                  </p>

                  <div className="mt-6">
                    <p
                      className={`text-label font-medium uppercase ${
                        highlighted ? 'text-white' : 'text-subtle'
                      }`}
                    >
                      Starting from
                    </p>
                    <p
                      className={`mt-1 text-h2 font-bold tabular-nums ${
                        highlighted ? 'text-white' : 'text-ink'
                      }`}
                    >
                      {formatInr(pkg.price)}
                    </p>
                  </div>

                  <ul className="mt-6 flex flex-1 flex-col gap-2 text-sm">
                    {pkg.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2">
                        <Check
                          className={`mt-0.5 size-4 shrink-0 ${
                            highlighted ? 'text-sky' : 'text-accent'
                          }`}
                          aria-hidden="true"
                        />
                        <span className={highlighted ? 'text-white' : 'text-copy'}>{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <Action
                    as="a"
                    href={whatsappLink(
                      `Hi Code Vault, I would like to request the ${pkg.name} package (starting at ${formatInr(pkg.price)}). Please share the next steps.`,
                    )}
                    target="_blank"
                    rel="noreferrer"
                    variant={highlighted ? 'inverse' : 'primary'}
                    className="mt-6 w-full"
                  >
                    <MessageCircle className="size-4" aria-hidden="true" />
                    Request {pkg.name}
                  </Action>
                </article>
              </Reveal>
            )
          })}
        </div>

        <Reveal delay={240}>
          <p className="mt-6 max-w-3xl text-sm leading-relaxed text-subtle text-pretty">
            Starting prices are per project. The final quote depends on requirements, customisation,
            and support scope. All packages include the full source code and documentation.
          </p>
        </Reveal>
      </Container>
    </section>
  )
}
