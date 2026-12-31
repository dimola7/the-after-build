import type { Placement } from '@/blocks/sectionPlacement'
import { Section } from '@/components/Section'
import type { HowItWorksSection } from '@/payload-types'

import { StepCard } from './StepCard'
import { StepRail } from './StepRail'

type HowItWorksProps = { section: HowItWorksSection; placement: Placement }

export function HowItWorks({ section, placement }: HowItWorksProps) {
  const { steps } = section

  return (
    <Section section={section} placement={placement} hasBlueprint>
      {/* The steps run down the page on phones and across it on wider screens. */}
      <ol className="flex flex-col lg:flex-row lg:gap-6">
        {steps.map((step, index) => (
          <li key={step.id} className="flex flex-1 gap-4 lg:flex-col lg:gap-6">
            <StepRail position={index} total={steps.length} />
            <div className="reveal min-w-0 flex-1 pb-6 lg:pb-0">
              <StepCard
                position={index}
                total={steps.length}
                title={step.title}
                description={step.description}
              />
            </div>
          </li>
        ))}
      </ol>
    </Section>
  )
}
