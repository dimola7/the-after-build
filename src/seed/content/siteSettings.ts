import type { SiteSetting } from '@/payload-types'

export const siteSettings: Pick<SiteSetting, 'studioName' | 'tagline' | 'seo'> = {
  studioName: 'TheAfterBuild',
  tagline: 'We get AI-built apps ready for real users.',
  seo: {
    title: 'TheAfterBuild | AI-built apps, made ready for real users',
    description:
      'We take apps built with AI tools and make them secure, fast, deployed and maintainable, for a fixed price.',
  },
}
