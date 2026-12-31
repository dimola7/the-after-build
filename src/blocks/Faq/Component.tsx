import type { Placement } from '@/blocks/sectionPlacement'
import { Section } from '@/components/Section'
import type { Faq as FaqItem, FaqSection } from '@/payload-types'

type FaqProps = { section: FaqSection; placement: Placement; faqs: FaqItem[] }

export function Faq({ section, placement, faqs }: FaqProps) {
  return (
    <Section section={section} placement={placement} layout="split">
      <div className="reveal divide-y divide-draft-line border-y-2 border-ink">
        {faqs.map((faq) => (
          <details key={faq.id} className="group">
            <summary className="flex min-h-20 cursor-pointer list-none items-center justify-between gap-4 py-5 text-xl font-semibold sm:text-2xl [&::-webkit-details-marker]:hidden">
              {faq.question}
              <span
                aria-hidden="true"
                className="text-3xl leading-none text-accent group-open:rotate-45"
              >
                +
              </span>
            </summary>
            <p className="max-w-prose pb-6 text-lg whitespace-pre-line text-muted">{faq.answer}</p>
          </details>
        ))}
      </div>
    </Section>
  )
}
