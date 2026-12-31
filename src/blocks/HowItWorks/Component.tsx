import { Section } from '@/components/Section'
import type { HowItWorksSection } from '@/payload-types'

import { StepRail } from './StepRail'

type HowItWorksProps = { section: HowItWorksSection; number: number }

export function HowItWorks({ section, number }: HowItWorksProps) {
  const { steps } = section

  return (
    <Section section={section} number={number}>
      {/* The steps run down the page on phones and across it on wider screens. */}
      <ol className="flex flex-col md:flex-row">
        {steps.map((step, index) => (
          <li key={step.id} className="flex flex-1 gap-5 md:flex-col">
            <StepRail position={index} total={steps.length} />
            <div className="pb-12 md:pr-8 md:pb-0">
              <p className="pt-1 font-mono text-sm text-muted">Step {index + 1}</p>
              <h3 className="mt-2 font-heading text-2xl font-bold">{step.title}</h3>
              <p className="mt-2 text-muted">{step.description}</p>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  )
}
