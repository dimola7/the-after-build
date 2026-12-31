import type { ReactNode } from 'react'

import { sectionAnchors } from '@/blocks/sectionAnchors'
import { sectionLabels, type HomePageSection } from '@/blocks/sectionLabels'

/** Every section except the hero, which has its own layout. */
export type NumberedSection = Exclude<HomePageSection, { blockType: 'hero' }>

type SectionProps = {
  section: NumberedSection
  /** The section's position on the page, shown in its small label. */
  number: number
  /** "split" puts the heading beside the content on wide screens. */
  layout?: 'stacked' | 'split'
  /** Background and colour theme. */
  className?: string
  children?: ReactNode
}

const layoutClasses = {
  stacked: 'gap-10 lg:gap-16',
  split: 'gap-10 lg:grid-cols-[5fr_7fr] lg:gap-16',
}

/** The shared frame for home page sections: numbered label, big heading, intro, content. */
export function Section({
  section,
  number,
  layout = 'stacked',
  className = '',
  children,
}: SectionProps) {
  const { blockType, heading, intro } = section
  const anchor = sectionAnchors[blockType]
  const headingId = `${anchor}-heading`
  const label = section.label || sectionLabels[blockType]

  return (
    <section id={anchor} aria-labelledby={headingId} className={className}>
      <div
        className={`mx-auto grid max-w-6xl px-5 py-16 sm:px-8 sm:py-20 lg:py-28 ${layoutClasses[layout]}`}
      >
        <div>
          <p className="font-mono text-sm text-muted">
            {String(number).padStart(2, '0')} / {label}
          </p>
          <h2
            id={headingId}
            className="mt-4 max-w-3xl font-heading text-4xl leading-[1.05] font-bold tracking-tight text-balance sm:text-5xl"
          >
            {heading}
          </h2>
          {intro && <p className="mt-5 max-w-xl text-lg text-pretty text-muted">{intro}</p>}
        </div>
        {children && <div className="min-w-0">{children}</div>}
      </div>
    </section>
  )
}
