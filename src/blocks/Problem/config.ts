import type { Block } from 'payload'

import { sectionLabels } from '@/blocks/sectionLabels'
import { headingField, introField, labelField, visibleField } from '@/fields/section'

export const ProblemBlock: Block = {
  slug: 'problem',
  interfaceName: 'ProblemSection',
  labels: { singular: sectionLabels.problem, plural: sectionLabels.problem },
  admin: { disableBlockName: true },
  fields: [
    visibleField,
    labelField,
    headingField,
    introField,
    {
      name: 'problems',
      label: 'What breaks',
      labels: { singular: 'Problem', plural: 'Problems' },
      type: 'array',
      required: true,
      minRows: 1,
      fields: [
        { name: 'title', type: 'text', required: true, maxLength: 60 },
        { name: 'description', type: 'textarea', maxLength: 200 },
      ],
    },
  ],
}
