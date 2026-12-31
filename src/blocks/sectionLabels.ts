import type { HomePage } from '@/payload-types'

export type HomePageSection = NonNullable<HomePage['sections']>[number]

/** The name of each home page section, as shown in the admin and on the dashboard. */
export const sectionLabels: Record<HomePageSection['blockType'], string> = {
  hero: 'Hero',
  problem: 'The problem',
  howItWorks: 'How it works',
  offers: 'Offers',
  proof: 'Proof',
  whoWeAre: 'Who we are',
  faq: 'FAQ',
  callToAction: 'Call to action',
  contact: 'Contact',
}
