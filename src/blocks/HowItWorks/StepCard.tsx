type StepCardProps = { position: number; total: number; title: string; description: string }

/** The first card is still rough, the middle ones take shape, and the last one is finished. */
function getStageClasses(position: number, total: number): string {
  if (position === total - 1) return 'theme-accent border-surface bg-surface text-ink'
  if (position === 0) return 'border-dashed border-draft-line'
  return 'border-accent bg-surface'
}

export function StepCard({ position, total, title, description }: StepCardProps) {
  return (
    <div className={`h-full rounded-card border-2 p-6 sm:p-8 ${getStageClasses(position, total)}`}>
      {/* Decorative: screen readers already announce the position in an ordered list. */}
      <p
        aria-hidden="true"
        className="font-heading text-7xl leading-none font-extrabold tracking-tight lg:text-8xl"
      >
        {position + 1}
      </p>
      <h3 className="mt-8 font-heading text-3xl font-bold lg:mt-14">{title}</h3>
      <p className="mt-3 text-lg text-pretty text-muted">{description}</p>
    </div>
  )
}
