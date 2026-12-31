import { Section } from '@/components/Section'
import type { Offer, OffersSection } from '@/payload-types'

import { OfferCard } from './OfferCard'

type OffersProps = { section: OffersSection; number: number; offers: Offer[] }

export function Offers({ section, number, offers }: OffersProps) {
  return (
    <Section section={section} number={number}>
      <ul className="grid gap-5 md:grid-cols-2">
        {offers.map((offer) => (
          <OfferCard key={offer.id} {...offer} />
        ))}
      </ul>
    </Section>
  )
}
