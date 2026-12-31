/** Wires the CMS together: content model, database, image storage and admin panel. */
import path from 'node:path'
import { fileURLToPath } from 'node:url'

import { postgresAdapter } from '@payloadcms/db-postgres'
import { cloudStoragePlugin } from '@payloadcms/plugin-cloud-storage'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import { buildConfig } from 'payload'
import sharp from 'sharp'

import { CaseStudies } from './collections/CaseStudies'
import { ContactSubmissions } from './collections/ContactSubmissions'
import { Faqs } from './collections/Faqs'
import { LegalPages } from './collections/LegalPages'
import { Media } from './collections/Media'
import { Offers } from './collections/Offers'
import { Team } from './collections/Team'
import { Users } from './collections/Users'
import { HomePage } from './globals/HomePage'
import { SiteSettings } from './globals/SiteSettings'
import { requireEnv } from './lib/env'
import { cloudinaryAdapter } from './storage/cloudinary'

const sourceDirectory = path.dirname(fileURLToPath(import.meta.url))

// Set by the `migrate` scripts in package.json.
const isMigrating = process.env.PAYLOAD_MIGRATING === '1'

// Netlify rejects request bodies over about 6 MB, so stop earlier with a clear message.
const MAX_UPLOAD_BYTES = 4 * 1024 * 1024

export default buildConfig({
  serverURL: process.env.NEXT_PUBLIC_SERVER_URL || '',
  secret: requireEnv('PAYLOAD_SECRET'),
  admin: {
    user: Users.slug,
    importMap: { baseDir: sourceDirectory },
    meta: { titleSuffix: ' | TheAfterBuild' },
    dateFormat: 'd MMM yyyy, HH:mm',
    components: {
      graphics: {
        Logo: '/components/admin/Brand#AdminLogo',
        Icon: '/components/admin/Brand#AdminIcon',
      },
      beforeDashboard: ['/components/admin/DashboardSummary#DashboardSummary'],
    },
  },
  // The order here is the order in the admin sidebar.
  globals: [HomePage, SiteSettings],
  collections: [Offers, CaseStudies, Team, Faqs, LegalPages, Media, ContactSubmissions, Users],
  editor: lexicalEditor(),
  // Nothing uses GraphQL, so don't expose it.
  graphQL: { disable: true },
  typescript: { outputFile: path.resolve(sourceDirectory, 'payload-types.ts') },
  // Two Supabase connections. The site uses the Transaction pooler, which shares
  // a few connections between many serverless functions. Migrations need one
  // real session, so they use the Session pooler.
  db: postgresAdapter({
    pool: {
      connectionString: requireEnv(isMigrating ? 'DATABASE_MIGRATE_URI' : 'DATABASE_URI'),
      // Every serverless function opens its own pool, so keep each one small.
      max: isMigrating ? 1 : 2,
      idleTimeoutMillis: 10_000,
      connectionTimeoutMillis: 15_000,
    },
    // The schema only ever changes through committed migrations.
    push: false,
    migrationDir: path.resolve(sourceDirectory, 'migrations'),
  }),
  sharp,
  upload: {
    limits: { fileSize: MAX_UPLOAD_BYTES },
    abortOnLimit: true,
    responseOnLimit: 'This image is larger than 4 MB. Please make it smaller and try again.',
  },
  plugins: [
    cloudStoragePlugin({
      collections: {
        media: {
          adapter: cloudinaryAdapter({
            cloudName: requireEnv('CLOUDINARY_CLOUD_NAME'),
            apiKey: requireEnv('CLOUDINARY_API_KEY'),
            apiSecret: requireEnv('CLOUDINARY_API_SECRET'),
            folder: requireEnv('CLOUDINARY_FOLDER'),
          }),
          disableLocalStorage: true,
          // Images are public, so link straight to Cloudinary's CDN.
          disablePayloadAccessControl: true,
        },
      },
    }),
  ],
})
