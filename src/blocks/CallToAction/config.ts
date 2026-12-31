import type { Block } from 'payload'

import { sectionLabels } from '@/blocks/sectionLabels'
import { primaryButtonField } from '@/fields/button'
import { headingField, introField, visibleField } from '@/fields/section'

export const CallToActionBlock: Block = {
  slug: 'callToAction',
  interfaceName: 'CallToActionSection',
  labels: { singular: sectionLabels.callToAction, plural: sectionLabels.callToAction },
  admin: { disableBlockName: true },
  fields: [visibleField, headingField, introField, primaryButtonField],
}
