import Link from 'next/link'

import { getPublishedLegalPages, getSiteSettings } from '@/lib/content'
import type { SiteSetting } from '@/payload-types'

import { StudioName } from './StudioName'

function getSocialLinks(socialLinks: SiteSetting['socialLinks']) {
  return [
    { label: 'LinkedIn', href: socialLinks?.linkedin },
    { label: 'X', href: socialLinks?.x },
    { label: 'Instagram', href: socialLinks?.instagram },
  ]
}

export async function Footer() {
  const [settings, legalPages] = await Promise.all([getSiteSettings(), getPublishedLegalPages()])
  const links = [
    ...getSocialLinks(settings.socialLinks),
    ...legalPages.map(({ title, slug }) => ({ label: title, href: `/legal/${slug}` })),
  ]

  return (
    <footer className="theme-ink border-t border-line bg-canvas text-ink">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-14 sm:flex-row sm:items-end sm:justify-between sm:px-8">
        <div>
          <p className="font-heading text-4xl font-extrabold tracking-tight sm:text-5xl">
            <StudioName name={settings.studioName} />
          </p>
          {settings.tagline && <p className="mt-3 text-muted">{settings.tagline}</p>}
        </div>
        <ul className="flex flex-wrap gap-x-6">
          {links.map(
            ({ label, href }) =>
              href && (
                <li key={label}>
                  <Link href={href} className="text-link">
                    {label}
                  </Link>
                </li>
              ),
          )}
        </ul>
      </div>
    </footer>
  )
}
