import { Section } from '@/components/Section'
import type { Faq as FaqItem, FaqSection } from '@/payload-types'

type FaqProps = { section: FaqSection; number: number; faqs: FaqItem[] }

export function Faq({ section, number, faqs }: FaqProps) {
  return (
    <Section section={section} number={number} layout="split" className="border-t border-line">
      <div className="divide-y divide-line border-y-2 border-ink">
        {faqs.map((faq) => (
          <details key={faq.id} className="group">
            <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-4 py-4 text-lg font-semibold [&::-webkit-details-marker]:hidden">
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
