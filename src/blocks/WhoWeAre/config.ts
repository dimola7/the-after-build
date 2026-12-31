import type { Block } from 'payload'

import { sectionLabels } from '@/blocks/sectionLabels'
import { headingField, introField, labelField, visibleField } from '@/fields/section'

/** The people come from the Team collection. */
export const WhoWeAreBlock: Block = {
  slug: 'whoWeAre',
  interfaceName: 'WhoWeAreSection',
  labels: { singular: sectionLabels.whoWeAre, plural: sectionLabels.whoWeAre },
  admin: { disableBlockName: true },
  fields: [visibleField, labelField, headingField, introField],
}
