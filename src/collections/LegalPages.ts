import type { CollectionConfig } from 'payload'

import { contentCollectionAccess } from '@/access/content'
import { slugField } from '@/fields/slug'

export const LegalPages: CollectionConfig = {
  slug: 'legal-pages',
  labels: { singular: 'Legal page', plural: 'Legal pages' },
  access: contentCollectionAccess,
  versions: { drafts: true },
  admin: {
    group: 'Content',
    useAsTitle: 'title',
    defaultColumns: ['title', 'slug', '_status'],
    description: 'Pages such as the privacy notice.',
  },
  fields: [
    { name: 'title', type: 'text', required: true, maxLength: 100 },
    slugField,
    { name: 'content', type: 'richText', required: true },
  ],
}
