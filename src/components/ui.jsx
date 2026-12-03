import CineMatchPreview from './CineMatchPreview'
import NammaHomesPreview from './NammaHomesPreview'

export function Container({ className = '', children }) {
  return (
    <div className={`mx-auto w-full max-w-site px-4 sm:px-6 lg:px-8 ${className}`}>
      {children}
    </div>
  )
}

export function SectionHeading({ eyebrow, title, description, align = 'left', className = '' }) {
  const alignment = align === 'center' ? 'mx-auto text-center' : ''

  return (
    <div className={`max-w-3xl ${alignment} ${className}`}>
      {eyebrow ? (
        <p className="text-label font-medium uppercase text-accent">{eyebrow}</p>
      ) : null}
      <h2 className="mt-2 text-h2 font-bold leading-tight text-ink text-balance">{title}</h2>
      {description ? (
        <p className="mt-4 text-base font-normal leading-relaxed text-copy text-pretty">
          {description}
        </p>
      ) : null}
    </div>
  )
}

const actionVariants = {
  primary: 'bg-brand text-white hover:bg-brand/90',
  secondary: 'border-line bg-paper text-ink hover:border-raised hover:bg-raised hover:text-white',
  ghost: 'bg-transparent text-copy hover:text-accent',
  inverse: 'bg-paper text-accent hover:bg-paper/90',
}

export function Action({
  as: Component = 'button',
  variant = 'primary',
  className = '',
  children,
  ...props
}) {
  return (
    <Component
      className={`inline-flex h-header items-center justify-center gap-2 rounded border border-transparent px-4 text-sm font-medium transition-transform duration-150 ease-out active:scale-[0.98] motion-reduce:transition-none motion-reduce:active:scale-100 ${actionVariants[variant]} ${className}`}
      {...props}
    >
      {children}
    </Component>
  )
}

export function Tag({ children }) {
  return (
    <span className="inline-flex items-center rounded border border-line bg-paper px-2 py-1 text-xs font-medium text-copy">
      {children}
    </span>
  )
}

export function ProjectPreview({ project, expanded = false }) {
  const isLive = project.id === 'house-price-pred' || project.id === 'cinematch'

  if (isLive) {
    return (
      <div className="overflow-hidden rounded border border-line bg-paper">
        <div className="flex items-center justify-between gap-2 border-b border-line bg-muted px-3 py-2">
          <div className="flex min-w-0 items-center gap-2">
            <span className="flex shrink-0 gap-1.5" aria-hidden="true">
              <span className="size-2 rounded-full bg-[#e0696b]" />
              <span className="size-2 rounded-full bg-[#e8c05a]" />
              <span className="size-2 rounded-full bg-[#5fb87a]" />
            </span>
            <span className="truncate font-mono text-[11px] text-subtle">
              {project.slug}.preview
            </span>
          </div>
          <span className="shrink-0 rounded bg-brand px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-white">
            Live UI
          </span>
        </div>
        <div className={`${expanded ? 'h-[460px]' : 'h-[320px]'} w-full`}>
          {project.id === 'house-price-pred' ? (
            <NammaHomesPreview expanded={expanded} />
          ) : (
            <CineMatchPreview expanded={expanded} />
          )}
        </div>
      </div>
    )
  }

  return (
    <div
      aria-hidden="true"
      className="relative aspect-video overflow-hidden rounded border border-line bg-muted"
    >
      <div className="absolute inset-0 flex flex-col justify-between p-4">
        <div className="flex items-center justify-between gap-4">
          <span className="text-label font-medium uppercase text-accent">{project.category}</span>
          <span className="text-label font-normal tabular-nums text-subtle">{project.index}</span>
        </div>
        <div>
          <div className="h-1 w-12 bg-accent" />
          <p className="mt-4 text-h2 font-bold leading-none text-ink">{project.name}</p>
          <p className="mt-2 text-sm text-subtle">{project.subtitle}</p>
        </div>
        <div className="flex flex-wrap gap-1">
          {project.tags.slice(0, 3).map((tag) => (
            <Tag key={tag}>{tag}</Tag>
          ))}
        </div>
      </div>
    </div>
  )
}
