/**
 * Refreshes the website's cached pages when content changes in the admin, so
 * edits go live without a redeploy. The site is small, so every page is
 * refreshed each time instead of tracking which page uses what.
 */
import { revalidatePath } from 'next/cache'
import type {
  CollectionAfterChangeHook,
  CollectionAfterDeleteHook,
  CollectionConfig,
  GlobalAfterChangeHook,
  GlobalConfig,
  PayloadRequest,
} from 'payload'

function revalidateWebsite(req: PayloadRequest) {
  // Scripts such as the seed run outside Next.js, where there are no cached pages.
  if (req.context.skipRevalidation) return
  try {
    revalidatePath('/', 'layout')
  } catch (error) {
    // The edit itself is saved, so report the problem instead of failing the save.
    req.payload.logger.error({ err: error, msg: 'Could not refresh the website after an edit' })
  }
}

const afterCollectionChange: CollectionAfterChangeHook = ({ doc, req }) => {
  revalidateWebsite(req)
  return doc
}

const afterCollectionDelete: CollectionAfterDeleteHook = ({ doc, req }) => {
  revalidateWebsite(req)
  return doc
}

const afterGlobalChange: GlobalAfterChangeHook = ({ doc, req }) => {
  revalidateWebsite(req)
  return doc
}

export const contentCollectionHooks: CollectionConfig['hooks'] = {
  afterChange: [afterCollectionChange],
  afterDelete: [afterCollectionDelete],
}

export const contentGlobalHooks: GlobalConfig['hooks'] = {
  afterChange: [afterGlobalChange],
}
