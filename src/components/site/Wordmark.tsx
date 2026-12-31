import Link from 'next/link'

import { MediaImage } from '@/components/MediaImage'
import type { SiteSetting } from '@/payload-types'

import { StudioName } from './StudioName'

/** The logo from Site settings, or the studio name in text until there is one. */
export function Wordmark({ logo, studioName }: Pick<SiteSetting, 'logo' | 'studioName'>) {
  return (
    <Link
      href="/"
      prefetch={false}
      className="inline-flex min-h-11 items-center font-heading text-2xl font-extrabold tracking-tight"
    >
      {logo ? (
        <MediaImage image={logo} sizes="160px" className="h-8 w-auto" />
      ) : (
        <StudioName name={studioName} />
      )}
    </Link>
  )
}
