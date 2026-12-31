import type { CollectionConfig } from 'payload'

import { contentCollectionAccess } from '@/access/content'
import { validateWebAddress } from '@/fields/link'
import { orderField } from '@/fields/order'

export const Team: CollectionConfig = {
  slug: 'team',
  labels: { singular: 'Team member', plural: 'Team' },
  access: contentCollectionAccess,
  versions: { drafts: true },
  defaultSort: 'order',
  admin: {
    group: 'Content',
    useAsTitle: 'name',
    defaultColumns: ['name', 'role', 'order', '_status'],
    description: 'The people shown in the Who we are section.',
  },
  fields: [
    { name: 'name', type: 'text', required: true, maxLength: 80 },
    { name: 'role', type: 'text', required: true, maxLength: 80 },
    { name: 'bio', label: 'Short bio', type: 'textarea', maxLength: 400 },
    { name: 'photo', type: 'upload', relationTo: 'media' },
    {
      name: 'linkedinUrl',
      label: 'LinkedIn link',
      type: 'text',
      validate: validateWebAddress,
    },
    orderField,
  ],
}
