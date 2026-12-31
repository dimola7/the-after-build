import { Section } from '@/components/Section'
import type { ContactSection } from '@/payload-types'

type ContactProps = { section: ContactSection; number: number }

/** The contact form is added here in the next phase, beside the heading. */
export function Contact({ section, number }: ContactProps) {
  return (
    <Section
      section={section}
      number={number}
      layout="split"
      className="theme-ink bg-canvas text-ink"
    />
  )
}
