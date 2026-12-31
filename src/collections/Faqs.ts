import type { CollectionConfig } from 'payload'

import { contentCollectionAccess } from '@/access/content'
import { orderField } from '@/fields/order'

export const Faqs: CollectionConfig = {
  slug: 'faqs',
  labels: { singular: 'FAQ', plural: 'FAQs' },
  access: contentCollectionAccess,
  versions: { drafts: true },
  defaultSort: 'order',
  admin: {
    group: 'Content',
    useAsTitle: 'question',
    defaultColumns: ['question', 'order', '_status'],
    description: 'Questions and answers shown on the home page.',
  },
  fields: [
    { name: 'question', type: 'text', required: true, maxLength: 160 },
    { name: 'answer', type: 'textarea', required: true, maxLength: 1000 },
    orderField,
  ],
}
