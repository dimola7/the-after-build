'use client'

/**
 * Tells next/image to let Cloudinary resize images, instead of using a Netlify
 * function (set as `loaderFile` in next.config.ts).
 */
import type { ImageLoaderProps } from 'next/image'

import { resizedCloudinaryUrl } from './cloudinary'

export default function imageLoader({ src, width }: ImageLoaderProps): string {
  return resizedCloudinaryUrl(src, width)
}
