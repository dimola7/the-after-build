import { Section } from '@/components/Section'
import type { CaseStudy, ProofSection } from '@/payload-types'

import { CaseStudyCard } from './CaseStudyCard'

type ProofProps = { section: ProofSection; number: number; caseStudies: CaseStudy[] }

export function Proof({ section, number, caseStudies }: ProofProps) {
  return (
    <Section section={section} number={number}>
      <ul className="grid gap-6">
        {caseStudies.map((caseStudy) => (
          <CaseStudyCard key={caseStudy.id} caseStudy={caseStudy} />
        ))}
      </ul>
    </Section>
  )
}
