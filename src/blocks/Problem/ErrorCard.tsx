type ErrorCardProps = { title: string; description?: string | null }

/** A problem drawn like an app's error message. The dashed edge marks the "before" state. */
export function ErrorCard({ title, description }: ErrorCardProps) {
  return (
    <div className="h-full rounded-card border-2 border-dashed border-draft-line bg-surface p-6 sm:p-7">
      <p className="flex items-center gap-2 font-mono text-sm font-medium text-warning">
        <svg
          viewBox="0 0 20 20"
          aria-hidden="true"
          className="size-5 shrink-0 fill-none stroke-current stroke-2"
        >
          <path d="M10 2.5 18.5 17h-17zM10 8v4M10 13.5v1.5" strokeLinejoin="round" />
        </svg>
        Error
      </p>
      <h3 className="mt-4 text-xl leading-snug font-semibold text-balance">{title}</h3>
      {description && <p className="mt-2 text-lg text-pretty text-muted">{description}</p>}
    </div>
  )
}
