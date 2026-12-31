import { sectionAnchors } from '@/blocks/sectionAnchors'
import { Section } from '@/components/Section'
import type { Faq as FaqItem, FaqSection } from '@/payload-types'

type FaqProps = { section: FaqSection; faqs: FaqItem[] }

export function Faq({ section, faqs }: FaqProps) {
  return (
    <Section anchor={sectionAnchors.faq} heading={section.heading} intro={section.intro}>
      <div className="divide-y divide-line border-y border-line">
        {faqs.map((faq) => (
          <details key={faq.id} className="group">
            <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 py-4 text-lg font-semibold [&::-webkit-details-marker]:hidden">
              {faq.question}
              <span
                aria-hidden="true"
                className="text-2xl leading-none text-accent group-open:rotate-45"
              >
                +
              </span>
            </summary>
            <p className="max-w-prose pb-5 whitespace-pre-line text-muted">{faq.answer}</p>
          </details>
        ))}
      </div>
    </Section>
  )
}
