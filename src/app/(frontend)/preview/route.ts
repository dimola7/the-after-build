/**
 * Opens a page in preview (draft mode), so editors can see unpublished changes.
 * The admin's Preview button links here.
 */
import { draftMode, headers } from 'next/headers'
import { redirect } from 'next/navigation'

import { isEditor } from '@/access/roles'
import { getPayloadClient } from '@/lib/content'

// Only known pages of this site, so the link can't be used to send people elsewhere.
const PREVIEWABLE_PATH = /^\/(legal\/[a-z0-9-]+)?$/

export async function GET(request: Request) {
  const path = new URL(request.url).searchParams.get('path') ?? '/'
  if (!PREVIEWABLE_PATH.test(path)) {
    return new Response('This page cannot be previewed.', { status: 400 })
  }

  const payload = await getPayloadClient()
  const { user } = await payload.auth({ headers: await headers() })
  if (!isEditor(user)) {
    return new Response('Please log in at /admin to preview changes.', { status: 401 })
  }

  const preview = await draftMode()
  preview.enable()
  redirect(path)
}
