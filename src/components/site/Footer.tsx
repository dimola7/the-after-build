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
    <footer className="bg-draft-surface">
      <div className="page-width flex flex-col gap-8 py-16 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-heading text-4xl font-extrabold tracking-tight sm:text-6xl">
            <StudioName name={settings.studioName} />
          </p>
          {settings.tagline && <p className="mt-4 text-lg text-muted">{settings.tagline}</p>}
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
