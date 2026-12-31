import type { GlobalConfig } from 'payload'

import { contentGlobalAccess } from '@/access/content'
import { homePageBlocks } from '@/blocks'
import { contentGlobalHooks } from '@/hooks/revalidateWebsite'
import { previewHomePage } from '@/lib/previewUrl'

export const HomePage: GlobalConfig = {
  slug: 'home-page',
  label: 'Home page',
  access: contentGlobalAccess,
  hooks: contentGlobalHooks,
  versions: { drafts: true },
  admin: {
    preview: previewHomePage,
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
