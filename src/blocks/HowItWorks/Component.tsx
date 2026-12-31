import { sectionAnchors } from '@/blocks/sectionAnchors'
import { Section } from '@/components/Section'
import type { HowItWorksSection } from '@/payload-types'

export function HowItWorks({ heading, intro, steps }: HowItWorksSection) {
  return (
    <Section anchor={sectionAnchors.howItWorks} heading={heading} intro={intro}>
      <ol className="grid gap-8 sm:grid-cols-3">
        {steps.map((step, index) => (
          <li key={step.id} className="flex gap-5 border-t-2 border-ink pt-4 sm:block">
            {/* Decorative: screen readers already announce the position in an ordered list. */}
            <span
              aria-hidden="true"
              className="w-7 shrink-0 font-heading text-4xl leading-none font-bold text-accent"
            >
              {index + 1}
            </span>
            <div className="sm:mt-6">
              <h3 className="font-heading text-lg font-semibold">{step.title}</h3>
              <p className="mt-1 text-muted">{step.description}</p>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  )
}
