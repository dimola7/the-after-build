import Link from 'next/link'
import type { Payload } from 'payload'

import { sectionLabels } from '@/blocks/sectionLabels'
import { getHiddenSections } from '@/lib/sectionVisibility'

type ListCollection = 'offers' | 'case-studies' | 'team' | 'faqs'

async function countPublished(payload: Payload, collection: ListCollection): Promise<number> {
  const { totalDocs } = await payload.count({
    collection,
    where: { _status: { equals: 'published' } },
  })
  return totalDocs
}

/** Lists what visitors can't see on the published home page, and why. */
export async function HiddenSections({ payload }: { payload: Payload }) {
  const [homePage, offers, proof, whoWeAre, faq] = await Promise.all([
    payload.findGlobal({ slug: 'home-page', depth: 0 }),
    countPublished(payload, 'offers'),
    countPublished(payload, 'case-studies'),
    countPublished(payload, 'team'),
    countPublished(payload, 'faqs'),
  ])
  const hiddenSections = getHiddenSections(homePage.sections ?? [], {
    offers,
    proof,
    whoWeAre,
    faq,
  })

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
