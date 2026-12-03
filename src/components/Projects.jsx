import { MessageCircle, Plus } from 'lucide-react'
import { projects } from '../data/projects'
import { whatsappLink } from '../utils/whatsapp'
import { Action, Container, SectionHeading } from './ui'
import ProjectCard from './ProjectCard'
import Reveal from './Reveal'

export default function Projects({ onView }) {
  return (
    <section id="projects" className="border-b border-line bg-paper">
      <Container className="py-12 lg:py-16">
        <Reveal>
          <SectionHeading
            eyebrow="Projects"
            title="Start with a complete build."
            description="Each project includes a React frontend, a Node.js backend, a Python ML service, Docker setup, tests, and documentation."
          />
        </Reveal>

        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          {projects.map((project, index) => (
            <Reveal key={project.id} delay={index * 80} className="h-full">
              <ProjectCard project={project} onView={onView} />
            </Reveal>
          ))}
        </div>

        <Reveal
          delay={160}
          className="mt-4 flex flex-col items-start justify-between gap-4 rounded border border-line bg-muted p-4 sm:flex-row sm:items-center sm:p-6"
        >
          <div className="flex items-start gap-3">
            <span className="grid size-10 shrink-0 place-items-center rounded border border-line bg-paper text-accent">
              <Plus className="size-4" aria-hidden="true" />
            </span>
            <div>
              <p className="text-base font-medium text-ink">More projects are being prepared.</p>
              <p className="mt-1 text-sm text-copy">
                Need a different stack or a custom final-year build? Ask about custom work.
              </p>
            </div>
          </div>
          <Action
            as="a"
            href={whatsappLink(
              'Hi Code Vault, I would like to ask about custom work. Here are my requirements:',
            )}
            target="_blank"
            rel="noreferrer"
            variant="secondary"
            className="w-full sm:w-auto"
          >
            <MessageCircle className="size-4" aria-hidden="true" />
            Ask about custom work
          </Action>
        </Reveal>
      </Container>
    </section>
  )
}
