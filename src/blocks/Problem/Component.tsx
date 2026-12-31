import { Section } from '@/components/Section'
import type { ProblemSection } from '@/payload-types'

import { ErrorCard } from './ErrorCard'

type ProblemProps = { section: ProblemSection; number: number }

export function Problem({ section, number }: ProblemProps) {
  const { problems } = section
  // With an odd number of cards, a wide first card avoids a gap at the end of the grid.
  const firstCardClasses = problems.length % 2 === 1 ? 'sm:first:col-span-2' : ''

  return (
    <Section section={section} number={number} layout="split" className="bg-draft-surface">
      <ul className="grid gap-4 sm:grid-cols-2">
        {problems.map((problem) => (
          <li key={problem.id} className={firstCardClasses}>
            <ErrorCard title={problem.title} description={problem.description} />
          </li>
        ))}
      </ul>
    </Section>
  )
}
