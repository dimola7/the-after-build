import type { Block } from 'payload'

import { sectionLabels } from '@/blocks/sectionLabels'
import { validateLink } from '@/fields/link'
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
    {
      name: 'primaryButton',
      type: 'group',
      fields: [
        { name: 'text', type: 'text', required: true, maxLength: 40 },
        {
          name: 'link',
          type: 'text',
          required: true,
          validate: validateLink,
          admin: { description: 'For example #contact, or a full https:// address.' },
        },
      ],
    },
    {
      name: 'smallPrint',
      label: 'Small line under the button',
      type: 'text',
      maxLength: 120,
    },
  ],
}
