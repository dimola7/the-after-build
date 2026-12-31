import type { Metadata } from 'next'
import type { ReactNode } from 'react'

import { Footer } from '@/components/site/Footer'
import { Header } from '@/components/site/Header'
import { PreviewBar } from '@/components/site/PreviewBar'
import { getSiteSettings, isPreviewing } from '@/lib/content'
import { fontVariables } from '@/styles/fonts'

import './globals.css'

export async function generateMetadata(): Promise<Metadata> {
  const { studioName, seo } = await getSiteSettings()
  return {
    title: { default: seo.title, template: `%s | ${studioName}` },
    description: seo.description,
    // Keeps the unfinished site out of search results until the NOINDEX setting exists.
    robots: { index: false, follow: false },
  }
}

export default async function WebsiteLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={fontVariables} data-scroll-behavior="smooth">
      <body className="flex min-h-dvh flex-col bg-canvas font-body text-ink antialiased">
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        {(await isPreviewing()) && <PreviewBar />}
        <Header />
        <main id="main" tabIndex={-1} className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  )
}
