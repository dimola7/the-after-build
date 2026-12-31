type ErrorCardProps = { title: string; description?: string | null }

/** A problem drawn like an app's error message. The dashed edge marks the "before" state. */
export function ErrorCard({ title, description }: ErrorCardProps) {
  return (
    <div className="flex h-full gap-3 rounded-card border-2 border-dashed border-draft-line bg-canvas p-5">
      <svg
        viewBox="0 0 20 20"
        aria-hidden="true"
        className="mt-0.5 size-5 shrink-0 fill-none stroke-warning stroke-2"
      >
        <path d="M10 2.5 18.5 17h-17zM10 8v4M10 13.5v1.5" strokeLinejoin="round" />
      </svg>
      <div>
        <h3 className="font-mono leading-snug font-medium">{title}</h3>
        {description && <p className="mt-2 text-muted">{description}</p>}
      </div>
    </div>
  )
}
