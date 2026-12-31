import type { CollectionConfig } from 'payload'

import { contentCollectionAccess } from '@/access/content'
import { orderField } from '@/fields/order'
import { contentCollectionHooks } from '@/hooks/revalidateWebsite'
import { previewHomePage } from '@/lib/previewUrl'

export const Offers: CollectionConfig = {
  slug: 'offers',
  labels: { singular: 'Offer', plural: 'Offers' },
  access: contentCollectionAccess,
  hooks: contentCollectionHooks,
  versions: { drafts: true },
  defaultSort: 'order',
  admin: {
    preview: previewHomePage,
    group: 'Content',
    useAsTitle: 'name',
    defaultColumns: ['name', 'priceLabel', 'order', '_status'],
    description: 'The services and prices shown on the home page.',
  },
  fields: [
    { name: 'name', type: 'text', required: true, maxLength: 60 },
    {
      name: 'priceLabel',
      label: 'Price',
      type: 'text',
      required: true,
      maxLength: 60,
      admin: { description: 'Shown exactly as typed, for example "$400 to $800".' },
    },
    { name: 'timeline', type: 'text', maxLength: 60 },
    {
      name: 'included',
      label: "What's included",
      labels: { singular: 'Item', plural: 'Items' },
      type: 'array',
      fields: [{ name: 'item', type: 'text', required: true, maxLength: 120 }],
    },
    orderField,
    {
      name: 'featured',
      type: 'checkbox',
      defaultValue: false,
      admin: { position: 'sidebar', description: 'Makes this offer stand out from the others.' },
    },
  ],
}
