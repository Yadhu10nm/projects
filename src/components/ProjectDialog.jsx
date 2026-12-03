import { useEffect, useRef } from 'react'
import { AlertTriangle, CheckCircle2, MessageCircle, X } from 'lucide-react'
import { formatInr } from '../utils/format'
import { whatsappLink } from '../utils/whatsapp'
import { Action, ProjectPreview, Tag } from './ui'

export default function ProjectDialog({ project, onClose }) {
  const dialogRef = useRef(null)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    if (project && !dialog.open) {
      dialog.showModal()
    }

    if (!project && dialog.open) {
      dialog.close()
    }
  }, [project])

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="project-dialog-title"
      onClose={onClose}
      onClick={(event) => {
        if (event.target === dialogRef.current) onClose()
      }}
      className="m-auto w-full max-w-3xl rounded border border-line bg-paper p-0 text-copy"
    >
      {project ? (
        <div className="dialog-panel">
          <div className="flex items-center justify-between gap-4 border-b border-line p-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-label font-medium uppercase text-accent">
                {project.category}
              </span>
              <span className="text-label tabular-nums text-subtle">/ {project.index}</span>
            </div>
            <button
              type="button"
              aria-label="Close project details"
              onClick={onClose}
              className="grid size-8 place-items-center rounded border border-line bg-paper text-ink hover:bg-muted"
            >
              <X className="size-4" aria-hidden="true" />
            </button>
          </div>

          <div className="p-4 sm:p-6">
            <ProjectPreview project={project} expanded />

            <div className="mt-6 flex flex-wrap items-end justify-between gap-3">
              <div>
                <h2
                  id="project-dialog-title"
                  className="text-h2 font-bold leading-tight text-ink text-balance"
                >
                  {project.name}
                </h2>
                <p className="mt-2 text-sm font-medium text-subtle">{project.subtitle}</p>
              </div>
              <div className="flex items-baseline gap-2">
                <span className="text-body font-bold tabular-nums text-ink">
                  {formatInr(project.price)}
                </span>
                <span className="text-sm text-subtle line-through">
                  {formatInr(project.originalPrice)}
                </span>
                <span className="rounded bg-accent/10 px-2 py-0.5 text-label font-semibold uppercase text-accent">
                  {project.discountPercent}% off
                </span>
              </div>
            </div>

            <p className="mt-4 text-base leading-relaxed text-copy text-pretty">
              {project.longDescription}
            </p>

            <div className="mt-4 flex flex-wrap gap-1">
              {project.tags.map((tag) => (
                <Tag key={tag}>{tag}</Tag>
              ))}
            </div>

            <div className="mt-6 grid grid-cols-2 gap-2 border-y border-line py-4 sm:grid-cols-4">
              {project.metrics.map((metric) => (
                <div key={metric.label}>
                  <p className="text-base font-bold tabular-nums text-ink">{metric.value}</p>
                  <p className="mt-1 text-xs text-subtle">{metric.label}</p>
                </div>
              ))}
            </div>

            <div className="mt-6 grid gap-6 sm:grid-cols-2">
              <div>
                <h3 className="text-base font-bold text-ink">Key features</h3>
                <ul className="mt-3 flex flex-col gap-2">
                  {project.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2 text-sm text-copy">
                      <CheckCircle2
                        className="mt-0.5 size-4 shrink-0 text-accent"
                        aria-hidden="true"
                      />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="text-base font-bold text-ink">What you receive</h3>
                <ul className="mt-3 flex flex-col gap-2">
                  {project.included.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm text-copy">
                      <CheckCircle2
                        className="mt-0.5 size-4 shrink-0 text-accent"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-6 rounded border border-line bg-muted p-4">
              <p className="text-label font-medium uppercase text-subtle">License note</p>
              <p className="mt-2 text-sm leading-relaxed text-copy">{project.note}</p>
            </div>

            <div className="mt-4 flex items-start gap-2.5 rounded border border-danger/30 bg-danger/5 p-3 text-sm text-danger">
              <AlertTriangle className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
              <span>
                <strong className="font-bold">Strict No-Refund Policy:</strong> {project.refundNote}
              </span>
            </div>

            <div className="mt-6 flex flex-wrap gap-2">
              <Action
                as="a"
                href={whatsappLink(
                  `Hi Code Vault, I would like to request the ${project.name} project (${formatInr(project.price)}). Please share the next steps.`,
                )}
                target="_blank"
                rel="noreferrer"
                onClick={onClose}
              >
                <MessageCircle className="size-4" aria-hidden="true" />
                Request this project
              </Action>
              <Action type="button" variant="secondary" onClick={onClose}>
                Close
              </Action>
            </div>
          </div>
        </div>
      ) : null}
    </dialog>
  )
}
