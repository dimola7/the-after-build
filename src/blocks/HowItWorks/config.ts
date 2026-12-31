import type { Block } from 'payload'

import { sectionLabels } from '@/blocks/sectionLabels'
import { headingField, introField, labelField, visibleField } from '@/fields/section'

export const HowItWorksBlock: Block = {
  slug: 'howItWorks',
  interfaceName: 'HowItWorksSection',
  labels: { singular: sectionLabels.howItWorks, plural: sectionLabels.howItWorks },
  admin: { disableBlockName: true },
  fields: [
    visibleField,
    labelField,
    headingField,
    introField,
    {
      name: 'steps',
      labels: { singular: 'Step', plural: 'Steps' },
      type: 'array',
      required: true,
      minRows: 1,
      admin: { description: 'Steps are numbered automatically, in this order.' },
      fields: [
        { name: 'title', type: 'text', required: true, maxLength: 60 },
        { name: 'description', type: 'textarea', required: true, maxLength: 200 },
      ],
    },
  ],
}
