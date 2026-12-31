import type { GroupField } from 'payload'

import { validateLink } from './link'

/** A button's text and link, used by the hero and the call-to-action band. */
export const primaryButtonField: GroupField = {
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
}
