import Image from 'next/image'

import type { Media } from '@/payload-types'

type MediaImageProps = {
  /** An image field from Payload: the image itself, or only its id if it wasn't loaded. */
  image: number | Media | null | undefined
  /** How wide the image is displayed, so the browser downloads the right size. */
  sizes: string
  className?: string
}

/** Shows an uploaded image with its alt text. Shows nothing when there is no image. */
export function MediaImage({ image, sizes, className }: MediaImageProps) {
  if (!image || typeof image === 'number') return null
  if (!image.url || !image.width || !image.height) return null

  return (
    <Image
      src={image.url}
      alt={image.alt}
      width={image.width}
      height={image.height}
      sizes={sizes}
      className={className}
    />
  )
}
