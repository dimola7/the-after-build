/** Cloudinary URL helpers, shared by the storage adapter, the admin and the website. */
const UPLOAD_SEGMENT = '/image/upload/'

export function isCloudinaryUrl(url: string): boolean {
  return url.startsWith('https://res.cloudinary.com/') && url.includes(UPLOAD_SEGMENT)
}

/**
 * Asks Cloudinary for a copy no wider than `width`, in the best format the
 * browser supports, so phones never download full-size photos.
 */
export function resizedCloudinaryUrl(url: string, width: number): string {
  if (!isCloudinaryUrl(url)) return url
  const transformation = `f_auto,q_auto,w_${Math.round(width)},c_limit`
  return url.replace(UPLOAD_SEGMENT, `${UPLOAD_SEGMENT}${transformation}/`)
}
