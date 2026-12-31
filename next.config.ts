import path from 'node:path'
import { fileURLToPath } from 'node:url'

import { withPayload } from '@payloadcms/next/withPayload'
import type { NextConfig } from 'next'

const projectRoot = path.dirname(fileURLToPath(import.meta.url))

const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: {
    loader: 'custom',
    loaderFile: './src/lib/imageLoader.ts',
  },
  experimental: {
    // Each build worker opens its own database pool. One worker keeps the
    // build within Supabase's connection limit.
    cpus: 1,
  },
  turbopack: {
    root: projectRoot,
  },
}

export default withPayload(nextConfig, { devBundleServerPackages: false })
