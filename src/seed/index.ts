/**
 * Fills an empty database with starter content: `npm run seed`.
 *
 * Safe to run again. Anything that already has content is left alone, so it
 * never overwrites edits made in the admin.
 */
import { convertMarkdownToLexical, editorConfigFactory } from '@payloadcms/richtext-lexical'
import { getPayload, type Payload, type RequiredDataFromCollectionSlug } from 'payload'

import config from '@payload-config'

import { faqs } from './content/faqs'
import { buildHomePageSections } from './content/homePage'
import { offers } from './content/offers'
import { privacyNotice } from './content/privacyNotice'
import { siteSettings } from './content/siteSettings'
import { team } from './content/team'

type ListCollection = 'offers' | 'team' | 'faqs'

function asPublished<Document extends object>(documents: Document[]) {
  return documents.map((document) => ({ ...document, _status: 'published' as const }))
}

// The seed runs outside Next.js. Payload adds to this object, so each call needs its own.
const scriptContext = () => ({ skipRevalidation: true })

async function seedCollection<Slug extends ListCollection>(
  payload: Payload,
  collection: Slug,
  documents: RequiredDataFromCollectionSlug<Slug>[],
) {
  const { totalDocs } = await payload.count({ collection })
  if (totalDocs > 0) {
    payload.logger.info(`Skipped ${collection}: it already has content`)
    return
  }
  for (const document of documents) {
    await payload.create({ collection, data: document, context: scriptContext() })
  }
  payload.logger.info(`Added ${documents.length} ${collection}`)
}

/** Returns the privacy page's id, creating it as an unpublished draft if needed. */
async function seedPrivacyNotice(payload: Payload): Promise<number> {
  const { title, slug, markdown } = privacyNotice
  const existing = await payload.find({
    collection: 'legal-pages',
    where: { slug: { equals: slug } },
    limit: 1,
  })
  if (existing.docs[0]) return existing.docs[0].id

  const editorConfig = await editorConfigFactory.default({ config: payload.config })
  const page = await payload.create({
    collection: 'legal-pages',
    context: scriptContext(),
    data: {
      title,
      slug,
      content: convertMarkdownToLexical({ editorConfig, markdown }),
      _status: 'draft',
    },
  })
  payload.logger.info('Added the privacy notice as a draft')
  return page.id
}

async function seedSiteSettings(payload: Payload) {
  const current = await payload.findGlobal({ slug: 'site-settings' })
  if (current.studioName) {
    payload.logger.info('Skipped site settings: already filled in')
    return
  }
  await payload.updateGlobal({
    slug: 'site-settings',
    data: siteSettings,
    context: scriptContext(),
  })
  payload.logger.info('Added site settings')
}

async function seedHomePage(payload: Payload, privacyPageId: number) {
  const current = await payload.findGlobal({ slug: 'home-page', draft: true })
  if (current.sections?.length) {
    payload.logger.info('Skipped home page: it already has sections')
    return
  }
  await payload.updateGlobal({
    slug: 'home-page',
    context: scriptContext(),
    data: { sections: buildHomePageSections(privacyPageId), _status: 'published' },
  })
  payload.logger.info('Added the home page sections')
}

const payload = await getPayload({ config })
await seedSiteSettings(payload)
await seedCollection(payload, 'offers', asPublished(offers))
await seedCollection(payload, 'team', asPublished(team))
await seedCollection(payload, 'faqs', asPublished(faqs))
const privacyPageId = await seedPrivacyNotice(payload)
await seedHomePage(payload, privacyPageId)
await payload.destroy()
