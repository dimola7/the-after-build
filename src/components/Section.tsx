import type { ReactNode } from 'react'

import { sectionAnchors } from '@/blocks/sectionAnchors'
import { sectionLabels, type HomePageSection } from '@/blocks/sectionLabels'
import { toneClasses, type Placement } from '@/blocks/sectionPlacement'

/** Sections with the standard numbered heading. The hero and call to action have their own layout. */
type StandardSection = Exclude<HomePageSection, { blockType: 'hero' | 'callToAction' }>

type SectionProps = {
  section: StandardSection
  placement: Placement
  /** "split" puts the heading beside the content on wide screens. */
  layout?: 'stacked' | 'split'
  hasBlueprint?: boolean
  children?: ReactNode
}

const layoutClasses = {
  stacked: 'gap-12 lg:gap-16',
  split: 'gap-12 lg:grid-cols-[5fr_7fr] lg:gap-16',
}

/** The shared frame for home page sections: numbered label, big heading, intro, content. */
export function Section({
  section,
  placement,
  layout = 'stacked',
  hasBlueprint = false,
  children,
}: SectionProps) {
  const { blockType, heading, intro } = section
  const anchor = sectionAnchors[blockType]
  const headingId = `${anchor}-heading`
  const label = section.label || sectionLabels[blockType]
  const blueprintClass = hasBlueprint ? 'blueprint' : ''

  return (
    <section
      id={anchor}
      aria-labelledby={headingId}
      className={`${toneClasses[placement.tone]} ${blueprintClass}`}
    >
      <div className={`page-width grid py-20 sm:py-24 lg:py-32 ${layoutClasses[layout]}`}>
        <div className="reveal">
          <p className="font-mono text-sm text-muted sm:text-base">
            {String(placement.number).padStart(2, '0')} / {label}
          </p>
          <h2 id={headingId} className="section-heading mt-5 max-w-4xl">
            {heading}
          </h2>
          {intro && <p className="mt-6 max-w-xl text-xl text-pretty text-muted">{intro}</p>}
        </div>
        {children && <div className="min-w-0">{children}</div>}
      </div>
    </section>
  )
}
