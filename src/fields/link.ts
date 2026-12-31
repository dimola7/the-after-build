import type { TextFieldSingleValidation } from 'payload'

const ALLOWED_LINK_STARTS = ['#', '/', 'https://', 'mailto:']

/** Accepts links within the site, secure web addresses and email links. */
export const validateLink: TextFieldSingleValidation = (value, { required }) => {
  if (!value) return required ? 'Please enter a link.' : true
  const isAllowed = ALLOWED_LINK_STARTS.some((start) => value.startsWith(start))
  // "//example.com" looks like a page on this site but leads to another one.
  if (isAllowed && !value.startsWith('//')) return true
  return 'Start the link with #, /, https:// or mailto:'
}

/** For links to other websites, such as social profiles. */
export const validateWebAddress: TextFieldSingleValidation = (value, { required }) => {
  if (!value) return required ? 'Please enter a web address.' : true
  return value.startsWith('https://') || 'Enter the full address, starting with https://'
}
