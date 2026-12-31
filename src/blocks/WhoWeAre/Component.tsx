import { MediaImage } from '@/components/MediaImage'
import { Section } from '@/components/Section'
import type { Team, WhoWeAreSection } from '@/payload-types'

type WhoWeAreProps = { section: WhoWeAreSection; number: number; team: Team[] }

export function WhoWeAre({ section, number, team }: WhoWeAreProps) {
  return (
    <Section section={section} number={number} layout="split" className="border-t border-line">
      <ul className="grid gap-10 sm:grid-cols-2">
        {team.map((person) => (
          <li key={person.id} className="border-t-2 border-ink pt-5">
            <MediaImage
              image={person.photo}
              sizes="96px"
              className="mb-5 size-24 rounded-card object-cover"
            />
            <h3 className="font-heading text-2xl font-bold">{person.name}</h3>
            <p className="mt-1 font-mono text-sm text-muted">{person.role}</p>
            {person.bio && <p className="mt-4 whitespace-pre-line">{person.bio}</p>}
            {person.linkedinUrl && (
              <a href={person.linkedinUrl} className="text-link mt-2">
                {person.name} on LinkedIn
              </a>
            )}
          </li>
        ))}
      </ul>
    </Section>
  )
}
