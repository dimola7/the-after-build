import type { CollectionConfig } from 'payload'

import { contentCollectionAccess } from '@/access/content'
import { contentCollectionHooks } from '@/hooks/revalidateWebsite'
import { resizedCloudinaryUrl } from '@/lib/cloudinary'

const ADMIN_THUMBNAIL_WIDTH = 320
const LONGEST_EDGE = 2560

export const Media: CollectionConfig = {
  slug: 'media',
  labels: { singular: 'Image', plural: 'Images' },
  access: contentCollectionAccess,
  hooks: contentCollectionHooks,
  admin: {
    group: 'Content',
    useAsTitle: 'alt',
    defaultColumns: ['filename', 'alt', 'updatedAt'],
    description: 'JPG, PNG, WebP or AVIF images, up to 4 MB each.',
  },
  upload: {
    // SVG is left out on purpose: an SVG file can contain scripts.
    mimeTypes: ['image/jpeg', 'image/png', 'image/webp', 'image/avif'],
    // Cloudinary crops and resizes on delivery, so Payload doesn't need to.
    crop: false,
    focalPoint: false,
    resizeOptions: {
      width: LONGEST_EDGE,
      height: LONGEST_EDGE,
      fit: 'inside',
      withoutEnlargement: true,
    },
    adminThumbnail: ({ doc }) =>
      typeof doc.url === 'string' ? resizedCloudinaryUrl(doc.url, ADMIN_THUMBNAIL_WIDTH) : null,
  },
  fields: [
    {
      name: 'alt',
      label: 'Description (alt text)',
      type: 'text',
      required: true,
      maxLength: 160,
      admin: {
        description: 'Describe what the image shows, for people who use a screen reader.',
      },
    },
  ],
}
