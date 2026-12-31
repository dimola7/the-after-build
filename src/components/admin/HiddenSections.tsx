import Link from 'next/link'
import type { Payload } from 'payload'

import { sectionLabels } from '@/blocks/sectionLabels'
import { getHiddenSections } from '@/lib/hiddenSections'

/** Lists what visitors can't see on the published home page, and why. */
export async function HiddenSections({ payload }: { payload: Payload }) {
  const [homePage, publishedCaseStudies] = await Promise.all([
    payload.findGlobal({ slug: 'home-page', depth: 0 }),
    payload.count({ collection: 'case-studies', where: { _status: { equals: 'published' } } }),
  ])
  const hiddenSections = getHiddenSections(
    homePage.sections ?? [],
    publishedCaseStudies.totalDocs > 0,
  )

  return (
    <section className="admin-card">
      <h2>Hidden sections</h2>
      {hiddenSections.length === 0 ? (
        <p>Every section on the home page is showing.</p>
      ) : (
        <ul>
          {hiddenSections.map(({ section, reason }) => (
            <li key={section.id}>
              <span>{sectionLabels[section.blockType]}</span>
              <span>{reason}</span>
            </li>
          ))}
        </ul>
      )}
      <Link href="/admin/globals/home-page">Edit the home page</Link>
    </section>
  )
}
