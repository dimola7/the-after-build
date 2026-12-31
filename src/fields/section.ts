/** Fields shared by the home page blocks, so every section works the same way in the admin. */
import type { CheckboxField, TextareaField, TextField } from 'payload'

export const visibleField: CheckboxField = {
  name: 'visible',
  label: 'Show this section on the website',
  type: 'checkbox',
  defaultValue: true,
}

export const labelField: TextField = {
  name: 'label',
  label: 'Small label',
  type: 'text',
  maxLength: 30,
  admin: {
    description:
      'Shown above the heading after an automatic number, like "01 / The problem". Leave empty to use the section name.',
  },
}

export const headingField: TextField = {
  name: 'heading',
  type: 'text',
  required: true,
  maxLength: 100,
}

export const introField: TextareaField = {
  name: 'intro',
  label: 'Introduction',
  type: 'textarea',
  maxLength: 300,
  admin: { description: 'Optional short text under the heading.' },
}
