import { sectionAnchors } from '@/blocks/sectionAnchors'
import { Section } from '@/components/Section'
import type { ContactSection } from '@/payload-types'

/** The contact form is added here in the next phase. */
export function Contact({ heading, intro }: ContactSection) {
  return <Section anchor={sectionAnchors.contact} heading={heading} intro={intro} />
}
