import type { Block } from 'payload'

import { sectionLabels } from '@/blocks/sectionLabels'
import { headingField, introField, visibleField } from '@/fields/section'

/** The questions come from the FAQs collection. */
export const FaqBlock: Block = {
  slug: 'faq',
  interfaceName: 'FaqSection',
  labels: { singular: sectionLabels.faq, plural: sectionLabels.faq },
  admin: { disableBlockName: true },
  fields: [visibleField, headingField, introField],
}
