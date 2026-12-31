import type { FieldHook, TextField } from 'payload'

export function toSlug(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
}

const fillFromTitle: FieldHook = ({ value, data }) => {
  const source = value || data?.title
  return typeof source === 'string' ? toSlug(source) : value
}

export const slugField: TextField = {
  name: 'slug',
  type: 'text',
  required: true,
  unique: true,
  index: true,
  hooks: { beforeValidate: [fillFromTitle] },
  admin: {
    position: 'sidebar',
    description: 'The last part of the page address. Leave empty to create it from the title.',
  },
}
