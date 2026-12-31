import Link from 'next/link'

import { getPublishedLegalPages, getSiteSettings } from '@/lib/content'
import type { SiteSetting } from '@/payload-types'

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
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:flex-row sm:justify-between sm:px-8">
        <div>
          <p className="font-heading font-bold">{settings.studioName}</p>
          {settings.tagline && <p className="mt-1 text-muted">{settings.tagline}</p>}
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
