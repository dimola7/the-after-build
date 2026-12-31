import type { Placement } from '@/blocks/sectionPlacement'
import { MediaImage } from '@/components/MediaImage'
import { Section } from '@/components/Section'
import type { Team, WhoWeAreSection } from '@/payload-types'

type WhoWeAreProps = { section: WhoWeAreSection; placement: Placement; team: Team[] }

export function WhoWeAre({ section, placement, team }: WhoWeAreProps) {
  return (
    <Section section={section} placement={placement} layout="split">
      <ul className="grid gap-10 sm:grid-cols-2">
        {team.map((person) => (
          <li key={person.id} className="reveal border-t-2 border-ink pt-5">
            <MediaImage
              image={person.photo}
              sizes="96px"
              className="mb-5 size-24 rounded-card object-cover"
            />
            <h3 className="font-heading text-3xl font-bold">{person.name}</h3>
            <p className="mt-1 font-mono text-sm text-muted sm:text-base">{person.role}</p>
            {person.bio && <p className="mt-4 text-lg whitespace-pre-line">{person.bio}</p>}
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
