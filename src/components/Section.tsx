import type { ReactNode } from 'react'

type SectionProps = {
  /** Used for links to this section, and to connect it to its heading. */
  anchor: string
  heading: string
  intro?: string | null
  children?: ReactNode
}

/**
 * The shared frame for home page sections. The heading sits above the content
 * on phones and beside it on wide screens.
 */
export function Section({ anchor, heading, intro, children }: SectionProps) {
  const headingId = `${anchor}-heading`

  return (
    <section id={anchor} aria-labelledby={headingId} className="border-t border-line">
      <div className="mx-auto grid max-w-6xl gap-8 px-5 py-14 sm:px-8 sm:py-20 lg:grid-cols-[1fr_2fr] lg:gap-16">
        <div>
          <h2
            id={headingId}
            className="font-heading text-3xl leading-tight font-bold tracking-tight text-balance"
          >
            {heading}
          </h2>
          {intro && <p className="mt-4 max-w-prose text-lg text-muted">{intro}</p>}
        </div>
        {children && <div className="min-w-0">{children}</div>}
      </div>
    </section>
  )
}
