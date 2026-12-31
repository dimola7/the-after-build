/**
 * Reads website content from Payload.
 *
 * Visitors only ever get published content. Editors who opened a preview from
 * the admin (Next.js draft mode) also get their unpublished changes. The Local
 * API skips Payload's access rules, so each query here must respect that.
 *
 * `cache` lets several components ask for the same content in one page load
 * while querying the database once.
 */
import 'server-only'

import { draftMode } from 'next/headers'
import { getPayload, type Where } from 'payload'
import { cache } from 'react'

import config from '@payload-config'

import { getVisibleSections } from './sectionVisibility'

type ListCollection = 'offers' | 'case-studies' | 'team' | 'faqs'

const PUBLISHED: Where = { _status: { equals: 'published' } }

export const getPayloadClient = cache(() => getPayload({ config }))

export const isPreviewing = cache(async () => (await draftMode()).isEnabled)

async function findItems<Slug extends ListCollection>(collection: Slug) {
  const payload = await getPayloadClient()
  const draft = await isPreviewing()
  const { docs } = await payload.find({
    collection,
    draft,
    where: draft ? {} : PUBLISHED,
    sort: 'order',
    pagination: false,
  })
  return docs
}

export const getSiteSettings = cache(async () => {
  const payload = await getPayloadClient()
  return payload.findGlobal({ slug: 'site-settings' })
})

/** The visible home page sections, in order, with the items they list. */
export const getHomePage = cache(async () => {
  const payload = await getPayloadClient()
  const draft = await isPreviewing()
  const [homePage, offers, caseStudies, team, faqs] = await Promise.all([
    payload.findGlobal({ slug: 'home-page', draft }),
    findItems('offers'),
    findItems('case-studies'),
    findItems('team'),
    findItems('faqs'),
  ])

  const sections = getVisibleSections(homePage.sections ?? [], {
    offers: offers.length,
    proof: caseStudies.length,
    whoWeAre: team.length,
    faq: faqs.length,
  })
  return { sections, offers, caseStudies, team, faqs }
})

export type HomePageContent = Awaited<ReturnType<typeof getHomePage>>

export const getLegalPage = cache(async (slug: string) => {
  const payload = await getPayloadClient()
  const draft = await isPreviewing()
  const hasSlug: Where = { slug: { equals: slug } }
  const { docs } = await payload.find({
    collection: 'legal-pages',
    draft,
    where: draft ? hasSlug : { and: [hasSlug, PUBLISHED] },
    limit: 1,
  })
  return docs[0] ?? null
})

/** For the footer links and the list of pages to build. Never includes drafts. */
export const getPublishedLegalPages = cache(async () => {
  const payload = await getPayloadClient()
  const { docs } = await payload.find({
    collection: 'legal-pages',
    where: PUBLISHED,
    select: { title: true, slug: true },
    sort: 'title',
    pagination: false,
  })
  return docs
})
