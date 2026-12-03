import { ArrowRight, MessageCircle, Tag } from 'lucide-react'
import { formatInr } from '../utils/format'
import { whatsappLink } from '../utils/whatsapp'
import { Action, ProjectPreview, Tag as TagPill } from './ui'

export default function ProjectCard({ project, onView }) {
  return (
    <article className="flex h-full flex-col overflow-hidden rounded border border-line bg-paper">
      <div className="p-3 sm:p-4">
        <ProjectPreview project={project} />
      </div>

      <div className="flex flex-1 flex-col p-4 pt-0 sm:p-6 sm:pt-0">
        <p className="text-label font-medium uppercase text-accent">{project.category}</p>
        <h3 className="mt-2 text-body font-bold text-ink">{project.name}</h3>
        <p className="mt-1 text-sm font-medium text-subtle">{project.subtitle}</p>
        <p className="mt-3 text-sm leading-relaxed text-copy">{project.description}</p>

        <div className="mt-4 flex flex-wrap gap-1">
          {project.tags.map((tag) => (
            <TagPill key={tag}>{tag}</TagPill>
          ))}
        </div>

        <div className="mt-6 grid grid-cols-2 gap-2 border-t border-line pt-4">
          {project.metrics.map((metric) => (
            <div key={metric.label}>
              <p className="text-base font-bold tabular-nums text-ink">{metric.value}</p>
              <p className="mt-1 text-xs text-subtle">{metric.label}</p>
            </div>
          ))}
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-line pt-4">
          <span className="text-body font-bold tabular-nums text-ink">{formatInr(project.price)}</span>
          <span className="text-sm text-subtle line-through">{formatInr(project.originalPrice)}</span>
          <span className="inline-flex items-center gap-1 rounded bg-accent/10 px-2 py-0.5 text-label font-semibold uppercase text-accent">
            <Tag className="size-3" aria-hidden="true" />
            {project.discountPercent}% off
          </span>
        </div>

        <div className="mt-auto flex flex-wrap gap-2 pt-6">
          <Action type="button" onClick={() => onView(project)}>
            View details
            <ArrowRight className="size-4" aria-hidden="true" />
          </Action>
          <Action
            as="a"
            href={whatsappLink(
              `Hi Code Vault, I am interested in the ${project.name} project (${formatInr(project.price)}). Please share the details and next steps.`,
            )}
            target="_blank"
            rel="noreferrer"
            variant="secondary"
          >
            <MessageCircle className="size-4" aria-hidden="true" />
            Enquire
          </Action>
        </div>
      </div>
    </article>
  )
}
