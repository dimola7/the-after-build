import type { Config } from '@/payload-types'

/** A collection document as written in the seed files, before the database adds its own fields. */
export type SeedDocument<Slug extends keyof Config['collections']> = Omit<
  Config['collections'][Slug],
  'id' | 'createdAt' | 'updatedAt' | '_status'
>
