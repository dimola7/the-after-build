import Link from 'next/link'

import { MediaImage } from '@/components/MediaImage'
import type { SiteSetting } from '@/payload-types'

/** The logo from Site settings, or the studio name in text until there is one. */
export function Wordmark({ logo, studioName }: Pick<SiteSetting, 'logo' | 'studioName'>) {
  return (
    <Link
      href="/"
      prefetch={false}
      className="inline-flex min-h-11 items-center font-heading text-xl font-bold tracking-tight"
    >
      {logo ? <MediaImage image={logo} sizes="160px" className="h-8 w-auto" /> : studioName}
    </Link>
  )
}
