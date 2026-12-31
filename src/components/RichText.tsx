import {
  LinkJSXConverter,
  RichText as PayloadRichText,
  type JSXConvertersFunction,
} from '@payloadcms/richtext-lexical/react'

import type { LegalPage } from '@/payload-types'

const converters: JSXConvertersFunction = ({ defaultConverters }) => ({
  ...defaultConverters,
  ...LinkJSXConverter({
    // Links to other content can only point to legal pages (see src/fields/richText.ts).
    internalDocToHref: ({ linkNode }) => {
      const page = linkNode.fields.doc?.value
      return page && typeof page === 'object' ? `/legal/${page.slug}` : '/'
    },
  }),
})

/** Formatted text from the admin's editor. Styled by .rich-text in globals.css. */
export function RichText({ content }: { content: LegalPage['content'] }) {
  return <PayloadRichText data={content} converters={converters} className="rich-text" />
}
