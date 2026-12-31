import { sectionAnchors } from '@/blocks/sectionAnchors'
import { MediaImage } from '@/components/MediaImage'
import { Section } from '@/components/Section'
import type { Team, WhoWeAreSection } from '@/payload-types'

type WhoWeAreProps = { section: WhoWeAreSection; team: Team[] }

export function WhoWeAre({ section, team }: WhoWeAreProps) {
  return (
    <Section anchor={sectionAnchors.whoWeAre} heading={section.heading} intro={section.intro}>
      <ul className="grid gap-10 sm:grid-cols-2">
        {team.map((person) => (
          <li key={person.id}>
            <MediaImage
              image={person.photo}
              sizes="96px"
              className="mb-4 size-24 rounded-card object-cover"
            />
            <h3 className="font-heading text-lg font-semibold">{person.name}</h3>
            <p className="text-muted">{person.role}</p>
            {person.bio && <p className="mt-3 whitespace-pre-line">{person.bio}</p>}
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
