import type { Block } from 'payload'

import { sectionLabels } from '@/blocks/sectionLabels'
import { headingField, introField, labelField, visibleField } from '@/fields/section'

/** The contact form's wording. The form's own fields are fixed in code. */
export const ContactBlock: Block = {
  slug: 'contact',
  interfaceName: 'ContactSection',
  labels: { singular: sectionLabels.contact, plural: sectionLabels.contact },
  admin: { disableBlockName: true },
  fields: [
    visibleField,
    labelField,
    headingField,
    introField,
    {
      name: 'submitButtonText',
      type: 'text',
      required: true,
      defaultValue: 'Send message',
      maxLength: 40,
    },
    {
      name: 'successMessage',
      type: 'textarea',
      required: true,
      defaultValue: 'Thank you. We have your message and will reply by email.',
      maxLength: 200,
      admin: { description: 'Shown after someone sends the form.' },
    },
    {
      name: 'privacyNote',
      type: 'text',
      required: true,
      defaultValue: 'We only use these details to reply to you.',
      maxLength: 160,
      admin: { description: 'One line under the form. A link to the privacy page follows it.' },
    },
    {
      name: 'privacyPage',
      type: 'relationship',
      relationTo: 'legal-pages',
      admin: { description: 'The link appears once this page is published.' },
    },
  ],
}
