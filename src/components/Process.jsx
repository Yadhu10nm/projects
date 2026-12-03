import { Container, SectionHeading } from './ui'
import Reveal from './Reveal'

const steps = [
  {
    title: 'Enquire',
    description: 'Share the project, package, and any custom requirements.',
  },
  {
    title: 'Discuss',
    description: 'Confirm scope, price, and the delivery timeline.',
  },
  {
    title: 'Pay and receive',
    description: 'Complete payment and get the source, docs, and setup files.',
  },
  {
    title: 'Build and support',
    description: 'Set up locally with guidance and use the included notes.',
  },
]

export default function Process() {
  return (
    <section className="border-b border-line bg-paper">
      <Container className="py-12 lg:py-16">
        <Reveal>
          <SectionHeading
            eyebrow="Process"
            title="From enquiry to handover in four steps."
            description="A simple, direct process with no online checkout and no automated delivery. We confirm the details first."
          />
        </Reveal>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => (
            <Reveal key={step.title} delay={index * 80} className="border-t border-line pt-4">
              <span className="grid size-10 place-items-center rounded bg-brand text-sm font-bold tabular-nums text-white">
                {index + 1}
              </span>
              <h3 className="mt-4 text-base font-bold text-ink">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-copy">{step.description}</p>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  )
}
