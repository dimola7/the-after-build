import Link from 'next/link'

import { sectionAnchors } from '@/blocks/sectionAnchors'
import { sectionLabels, type HomePageSection } from '@/blocks/sectionLabels'
import { ButtonLink } from '@/components/ButtonLink'
import { getHomePage, getSiteSettings } from '@/lib/content'

import { Wordmark } from './Wordmark'

const LINKED_SECTIONS: HomePageSection['blockType'][] = ['howItWorks', 'offers', 'whoWeAre', 'faq']

/** Links only to sections that are showing. Phones get the contact button alone. */
export async function Header() {
  const [settings, { sections }] = await Promise.all([getSiteSettings(), getHomePage()])
  const visibleTypes = new Set(sections.map((section) => section.blockType))
  const links = LINKED_SECTIONS.filter((blockType) => visibleTypes.has(blockType))

  return (
    <header className="sticky top-0 z-20 bg-canvas/90 backdrop-blur-md">
      <div className="page-width flex items-center justify-between gap-4 py-3">
        <Wordmark logo={settings.logo} studioName={settings.studioName} />
        <nav aria-label="Main" className="flex items-center gap-7">
          <ul className="hidden gap-7 md:flex">
            {links.map((blockType) => (
              <li key={blockType}>
                <Link
                  href={`/#${sectionAnchors[blockType]}`}
                  prefetch={false}
                  className="inline-flex min-h-11 items-center text-lg hover:text-accent"
                >
                  {sectionLabels[blockType]}
                </Link>
              </li>
            ))}
          </ul>
          {visibleTypes.has('contact') && (
            <ButtonLink href={`/#${sectionAnchors.contact}`}>{sectionLabels.contact}</ButtonLink>
          )}
        </nav>
      </div>
    </header>
  )
}
