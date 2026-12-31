import type { GlobalConfig, Tab } from 'payload'

import { contentGlobalAccess } from '@/access/content'
import { validateWebAddress } from '@/fields/link'
import { contentGlobalHooks } from '@/hooks/revalidateWebsite'

const studioTab: Tab = {
  label: 'Studio',
  fields: [
    { name: 'studioName', type: 'text', required: true, maxLength: 60 },
    { name: 'tagline', type: 'text', maxLength: 120 },
    {
      name: 'logo',
      type: 'upload',
      relationTo: 'media',
      admin: { description: 'Optional. Without a logo, the site shows the studio name.' },
    },
    {
      name: 'favicon',
      type: 'upload',
      relationTo: 'media',
      admin: { description: 'The small icon in the browser tab. Use a square PNG.' },
    },
  ],
}

const contactTab: Tab = {
  label: 'Contact and social',
  fields: [
    {
      name: 'contactEmail',
      type: 'email',
      admin: { description: 'Contact form messages are sent here.' },
    },
    {
      name: 'socialLinks',
      type: 'group',
      fields: [
        { name: 'linkedin', label: 'LinkedIn', type: 'text', validate: validateWebAddress },
        { name: 'x', label: 'X', type: 'text', validate: validateWebAddress },
        { name: 'instagram', type: 'text', validate: validateWebAddress },
      ],
    },
  ],
}

const seoTab: Tab = {
  name: 'seo',
  label: 'Search and sharing',
  fields: [
    {
      name: 'title',
      label: 'Default title',
      type: 'text',
      required: true,
      maxLength: 70,
      admin: { description: 'Shown in search results and browser tabs.' },
    },
    {
      name: 'description',
      label: 'Default description',
      type: 'textarea',
      required: true,
      maxLength: 170,
    },
    {
      name: 'shareImage',
      type: 'upload',
      relationTo: 'media',
      admin: { description: 'Shown when the site is shared. 1200 x 630 pixels works best.' },
    },
  ],
}

export const SiteSettings: GlobalConfig = {
  slug: 'site-settings',
  label: 'Site settings',
  access: contentGlobalAccess,
  hooks: contentGlobalHooks,
  admin: { group: 'Settings' },
  fields: [{ type: 'tabs', tabs: [studioTab, contactTab, seoTab] }],
}
