import type { Placement } from '@/blocks/sectionPlacement'
import { Section } from '@/components/Section'
import type { ContactSection } from '@/payload-types'

type ContactProps = { section: ContactSection; placement: Placement }

/** The contact form is added here in the next phase, beside the heading. */
export function Contact({ section, placement }: ContactProps) {
  return <Section section={section} placement={placement} layout="split" />
}
