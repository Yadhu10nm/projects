import { CheckCircle2, Code2, Container as ContainerIcon, FileText, GraduationCap, Headphones } from 'lucide-react'
import { Container, SectionHeading } from './ui'
import Reveal from './Reveal'

const items = [
  {
    icon: Code2,
    title: 'Full source code',
    description: 'Frontend, backend, ML service, and all configuration files.',
  },
  {
    icon: FileText,
    title: 'Documentation',
    description: 'Architecture, API, deployment, and model reports.',
  },
  {
    icon: ContainerIcon,
    title: 'Docker setup',
    description: 'Compose files, health checks, and persistent volumes.',
  },
  {
    icon: CheckCircle2,
    title: 'Test suites',
    description: 'Backend, frontend, and ML tests included.',
  },
  {
    icon: Headphones,
    title: 'Setup support',
    description: 'Installation guidance and a 1:1 call in higher packages.',
  },
  {
    icon: GraduationCap,
    title: 'Report and viva notes',
    description: 'Clear explanations for submission and review.',
  },
]

export default function Included() {
  return (
    <section id="included" className="border-b border-line bg-muted">
      <Container className="py-12 lg:py-16">
        <Reveal>
          <SectionHeading
            eyebrow="What's included"
            title="Everything needed for a clean handover."
            description="No missing pieces and no hidden setup steps. Each package starts with the complete project and the material needed to understand it."
          />
        </Reveal>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item, index) => {
            const Icon = item.icon

            return (
              <Reveal key={item.title} delay={index * 60} className="h-full">
                <div className="h-full rounded border border-line bg-paper p-4 sm:p-6">
                  <span className="grid size-10 place-items-center rounded border border-line bg-muted text-accent">
                    <Icon className="size-4" aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 text-base font-bold text-ink">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-copy">{item.description}</p>
                </div>
              </Reveal>
            )
          })}
        </div>
      </Container>
    </section>
  )
}
