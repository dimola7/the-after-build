import type { CollectionConfig } from 'payload'

import { contentCollectionAccess } from '@/access/content'
import { orderField } from '@/fields/order'
import { contentCollectionHooks } from '@/hooks/revalidateWebsite'
import { previewHomePage } from '@/lib/previewUrl'

export const CaseStudies: CollectionConfig = {
  slug: 'case-studies',
  labels: { singular: 'Case study', plural: 'Case studies' },
  access: contentCollectionAccess,
  hooks: contentCollectionHooks,
  versions: { drafts: true },
  defaultSort: 'order',
  admin: {
    preview: previewHomePage,
    group: 'Content',
    useAsTitle: 'title',
    defaultColumns: ['title', 'clientType', 'isDemoProject', '_status'],
    description: 'Real projects only. The Proof section appears once at least one is published.',
  },
  fields: [
    { name: 'title', type: 'text', required: true, maxLength: 100 },
    {
      name: 'clientType',
      type: 'text',
      required: true,
      maxLength: 80,
      admin: { description: 'For example "Solo founder, booking app".' },
    },
    { name: 'problem', label: 'The problem', type: 'textarea', required: true },
    { name: 'whatWeDid', label: 'What we did', type: 'textarea', required: true },
    { name: 'result', type: 'textarea', required: true },
    {
      type: 'row',
      fields: [
        { name: 'beforeImage', type: 'upload', relationTo: 'media' },
        { name: 'afterImage', type: 'upload', relationTo: 'media' },
      ],
    },
    {
      name: 'metrics',
      labels: { singular: 'Metric', plural: 'Metrics' },
      type: 'array',
      admin: { description: 'Optional. Only add numbers we measured and can back up.' },
      fields: [
        { name: 'label', type: 'text', required: true, maxLength: 60 },
        { name: 'value', type: 'text', required: true, maxLength: 40 },
      ],
    },
    orderField,
    {
      name: 'isDemoProject',
      label: 'Demo project',
      type: 'checkbox',
      defaultValue: false,
      admin: {
        position: 'sidebar',
        description: 'Tick if this was not paid client work. The website then labels it as a demo.',
      },
    },
  ],
}
