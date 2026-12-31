import type { Placement } from '@/blocks/sectionPlacement'
import { Section } from '@/components/Section'
import type { ProblemSection } from '@/payload-types'

import { ErrorCard } from './ErrorCard'

type ProblemProps = { section: ProblemSection; placement: Placement }

export function Problem({ section, placement }: ProblemProps) {
  const { problems } = section
  // With an odd number of cards, a wide first card avoids a gap at the end of the grid.
  const firstCardClasses = problems.length % 2 === 1 ? 'sm:first:col-span-2' : ''

  return (
    <Section section={section} placement={placement} layout="split">
      <ul className="grid gap-5 sm:grid-cols-2">
        {problems.map((problem) => (
          <li key={problem.id} className={`reveal ${firstCardClasses}`}>
            <ErrorCard title={problem.title} description={problem.description} />
          </li>
        ))}
      </ul>
    </Section>
  )
}
