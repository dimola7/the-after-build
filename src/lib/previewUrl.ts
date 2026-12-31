import type { GeneratePreviewURL } from 'payload'

/** The admin's Preview button opens this address, which turns on draft mode. */
export function getPreviewUrl(pagePath: string): string {
  return `/preview?path=${encodeURIComponent(pagePath)}`
}

/** For content that appears on the home page. */
export const previewHomePage: GeneratePreviewURL = () => getPreviewUrl('/')
