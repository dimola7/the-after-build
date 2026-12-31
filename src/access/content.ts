/**
 * Access rules for website content.
 *
 * Reading is limited to editors because nothing needs the public REST API: the
 * website reads content on the server through Payload's Local API, which skips
 * these rules. Queries for the website must therefore ask for published
 * documents themselves.
 */
import type { CollectionConfig, GlobalConfig } from 'payload'

import { editorsOnly } from './roles'

export const contentCollectionAccess: CollectionConfig['access'] = {
  read: editorsOnly,
  readVersions: editorsOnly,
  create: editorsOnly,
  update: editorsOnly,
  delete: editorsOnly,
}

export const contentGlobalAccess: GlobalConfig['access'] = {
  read: editorsOnly,
  readVersions: editorsOnly,
  update: editorsOnly,
}
