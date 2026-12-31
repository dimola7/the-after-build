import { sectionAnchors } from '@/blocks/sectionAnchors'
import { toneClasses, type Placement } from '@/blocks/sectionPlacement'
import { ButtonLink } from '@/components/ButtonLink'
import type { CallToActionSection } from '@/payload-types'

type CallToActionProps = { section: CallToActionSection; placement: Placement }

/** A bold band with one clear next step. */
export function CallToAction({ section, placement }: CallToActionProps) {
  const { heading, intro, primaryButton } = section
  const headingId = `${sectionAnchors.callToAction}-heading`

  return (
    <section
      id={sectionAnchors.callToAction}
      aria-labelledby={headingId}
      className={toneClasses[placement.tone]}
    >
      <div className="page-width grid items-end gap-10 py-20 sm:py-24 lg:grid-cols-[1fr_auto] lg:py-28">
        <div className="reveal">
          <h2
            id={headingId}
            className="max-w-4xl font-heading text-5xl leading-none font-extrabold tracking-tight text-balance sm:text-7xl lg:text-8xl"
          >
            {heading}
          </h2>
          {intro && <p className="mt-6 max-w-2xl text-xl text-pretty text-muted">{intro}</p>}
        </div>
        <div>
          <ButtonLink href={primaryButton.link} size="large">
            {primaryButton.text}
          </ButtonLink>
        </div>
      </div>
    </section>
  )
}
