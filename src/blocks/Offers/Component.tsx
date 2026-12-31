import { sectionAnchors } from '@/blocks/sectionAnchors'
import { Section } from '@/components/Section'
import type { Offer, OffersSection } from '@/payload-types'

import { OfferCard } from './OfferCard'

type OffersProps = { section: OffersSection; offers: Offer[] }

export function Offers({ section, offers }: OffersProps) {
  return (
    <Section anchor={sectionAnchors.offers} heading={section.heading} intro={section.intro}>
      <ul className="grid gap-5 sm:grid-cols-2">
        {offers.map((offer) => (
          <OfferCard key={offer.id} {...offer} />
        ))}
      </ul>
    </Section>
  )
}
