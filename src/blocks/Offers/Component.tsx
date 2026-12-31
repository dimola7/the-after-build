import type { Placement } from '@/blocks/sectionPlacement'
import { Section } from '@/components/Section'
import type { Offer, OffersSection } from '@/payload-types'

import { OfferCard } from './OfferCard'

type OffersProps = { section: OffersSection; placement: Placement; offers: Offer[] }

export function Offers({ section, placement, offers }: OffersProps) {
  return (
    <Section section={section} placement={placement}>
      <ul className="grid gap-5 md:grid-cols-2">
        {offers.map((offer) => (
          <OfferCard key={offer.id} {...offer} />
        ))}
      </ul>
    </Section>
  )
}
