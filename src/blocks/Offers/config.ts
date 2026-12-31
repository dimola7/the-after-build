import type { Block } from 'payload'

import { sectionLabels } from '@/blocks/sectionLabels'
import { headingField, introField, visibleField } from '@/fields/section'

/** The offers themselves come from the Offers collection. */
export const OffersBlock: Block = {
  slug: 'offers',
  interfaceName: 'OffersSection',
  labels: { singular: sectionLabels.offers, plural: sectionLabels.offers },
  admin: { disableBlockName: true },
  fields: [visibleField, headingField, introField],
}
