'use server'

import { draftMode } from 'next/headers'
import { redirect } from 'next/navigation'

export async function exitPreview() {
  const preview = await draftMode()
  preview.disable()
  redirect('/')
}
