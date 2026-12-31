import type { Block } from 'payload'

import { sectionLabels } from '@/blocks/sectionLabels'
import { headingField, introField, visibleField } from '@/fields/section'

/** Shows published case studies. With none published, the website hides this section. */
export const ProofBlock: Block = {
  slug: 'proof',
  interfaceName: 'ProofSection',
  labels: { singular: sectionLabels.proof, plural: sectionLabels.proof },
  admin: { disableBlockName: true },
  fields: [visibleField, headingField, introField],
}
