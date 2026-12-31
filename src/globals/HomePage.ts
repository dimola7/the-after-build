import type { GlobalConfig } from 'payload'

import { contentGlobalAccess } from '@/access/content'
import { homePageBlocks } from '@/blocks'

export const HomePage: GlobalConfig = {
  slug: 'home-page',
  label: 'Home page',
  access: contentGlobalAccess,
  versions: { drafts: true },
  admin: {
    group: 'Content',
    description: 'Add, remove, hide and drag sections into order, then publish.',
  },
  fields: [
    {
      name: 'sections',
      labels: { singular: 'Section', plural: 'Sections' },
      type: 'blocks',
      blocks: homePageBlocks,
      admin: { initCollapsed: true },
    },
  ],
}
