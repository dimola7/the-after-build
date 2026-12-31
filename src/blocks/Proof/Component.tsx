import type { Placement } from '@/blocks/sectionPlacement'
import { Section } from '@/components/Section'
import type { CaseStudy, ProofSection } from '@/payload-types'

import { CaseStudyCard } from './CaseStudyCard'

type ProofProps = { section: ProofSection; placement: Placement; caseStudies: CaseStudy[] }

export function Proof({ section, placement, caseStudies }: ProofProps) {
  return (
    <Section section={section} placement={placement}>
      <ul className="grid gap-6">
        {caseStudies.map((caseStudy) => (
          <CaseStudyCard key={caseStudy.id} caseStudy={caseStudy} />
        ))}
      </ul>
    </Section>
  )
}
