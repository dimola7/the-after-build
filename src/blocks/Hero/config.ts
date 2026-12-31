import type { Block } from 'payload'

import { sectionLabels } from '@/blocks/sectionLabels'
import { primaryButtonField } from '@/fields/button'
import { visibleField } from '@/fields/section'

export const HeroBlock: Block = {
  slug: 'hero',
  interfaceName: 'HeroSection',
  labels: { singular: sectionLabels.hero, plural: sectionLabels.hero },
  admin: { disableBlockName: true },
  fields: [
    visibleField,
    {
      name: 'headline',
      type: 'text',
      required: true,
      maxLength: 90,
    },
    {
      name: 'subheadline',
      type: 'textarea',
      maxLength: 240,
    },
    primaryButtonField,
    {
      name: 'smallPrint',
      label: 'Small line under the button',
      type: 'text',
      maxLength: 120,
    },
  ],
}
