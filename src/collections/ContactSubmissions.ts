import type { CollectionConfig } from 'payload'

import { editorsOnly, nobody } from '@/access/roles'

/**
 * Messages from the contact form. Read-only in the admin, because a message is
 * a record of what someone sent us. Editors can delete them, which we need for
 * privacy (GDPR) requests.
 *
 * `create` is closed so nobody can post here through the API and skip the
 * form's checks. The form saves on the server, which bypasses these rules.
 */
export const ContactSubmissions: CollectionConfig = {
  slug: 'contact-submissions',
  labels: { singular: 'Contact message', plural: 'Contact messages' },
  access: {
    read: editorsOnly,
    create: nobody,
    update: nobody,
    delete: editorsOnly,
  },
  defaultSort: '-createdAt',
  admin: {
    group: 'Inbox',
    useAsTitle: 'name',
    defaultColumns: ['name', 'email', 'builtWith', 'createdAt'],
    description: 'Messages sent through the contact form.',
  },
  fields: [
    { name: 'name', type: 'text', required: true, maxLength: 100 },
    { name: 'email', type: 'email', required: true },
    { name: 'message', type: 'textarea', required: true, maxLength: 5000 },
    { name: 'builtWith', label: 'What they built with', type: 'text', maxLength: 100 },
  ],
}
