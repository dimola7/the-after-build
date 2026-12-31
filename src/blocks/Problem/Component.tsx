import { sectionAnchors } from '@/blocks/sectionAnchors'
import { Section } from '@/components/Section'
import type { ProblemSection } from '@/payload-types'

export function Problem({ heading, intro, problems }: ProblemSection) {
  return (
    <Section anchor={sectionAnchors.problem} heading={heading} intro={intro}>
      <ul className="divide-y divide-line border-y border-line">
        {problems.map((problem) => (
          <li key={problem.id} className="grid gap-1 py-5 sm:grid-cols-[1fr_1.5fr] sm:gap-8">
            <h3 className="font-heading text-lg font-semibold">{problem.title}</h3>
            {problem.description && <p className="text-muted">{problem.description}</p>}
          </li>
        ))}
      </ul>
    </Section>
  )
}
