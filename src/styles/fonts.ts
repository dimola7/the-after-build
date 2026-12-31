/**
 * The website's fonts. Next.js downloads them at build time and serves them
 * from our own domain, so visitors' browsers never contact Google.
 *
 * To change a font, swap it here. theme.css picks up the --loaded-font-* names.
 */
import { Bricolage_Grotesque, Geist, Geist_Mono } from 'next/font/google'

const headingFont = Bricolage_Grotesque({
  subsets: ['latin'],
  // Optical size: gives large headings their tighter, more distinctive shapes.
  axes: ['opsz'],
  variable: '--loaded-font-heading',
})

const bodyFont = Geist({ subsets: ['latin'], variable: '--loaded-font-body' })

const monoFont = Geist_Mono({
  subsets: ['latin'],
  variable: '--loaded-font-mono',
  // Only used for small details, so it shouldn't compete with the main content.
  preload: false,
})

export const fontVariables = [headingFont, bodyFont, monoFont]
  .map((font) => font.variable)
  .join(' ')
