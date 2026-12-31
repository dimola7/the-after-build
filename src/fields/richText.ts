import { lexicalEditor, LinkFeature } from '@payloadcms/richtext-lexical'

/** The text editor. Its links can point to legal pages, the only content with its own address. */
export const richTextEditor = lexicalEditor({
  features: ({ defaultFeatures }) => [
    ...defaultFeatures.filter((feature) => feature.key !== 'link'),
    LinkFeature({ enabledCollections: ['legal-pages'] }),
  ],
})
