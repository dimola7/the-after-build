import type { Metadata } from 'next'
import type { ReactNode } from 'react'

import './globals.css'

export const metadata: Metadata = {
  title: 'TheAfterBuild',
  // Nothing should be indexed until the real pages exist.
  robots: { index: false, follow: false },
}

export default function WebsiteLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-canvas font-body text-ink">{children}</body>
    </html>
  )
}
