import { sectionAnchors } from '@/blocks/sectionAnchors'
import { Section } from '@/components/Section'
import type { CaseStudy, ProofSection } from '@/payload-types'

import { CaseStudyCard } from './CaseStudyCard'

type ProofProps = { section: ProofSection; caseStudies: CaseStudy[] }

export function Proof({ section, caseStudies }: ProofProps) {
  return (
    <Section anchor={sectionAnchors.proof} heading={section.heading} intro={section.intro}>
      <ul className="grid gap-6">
        {caseStudies.map((caseStudy) => (
          <CaseStudyCard key={caseStudy.id} caseStudy={caseStudy} />
        ))}
      </ul>
    </Section>
  )
}
