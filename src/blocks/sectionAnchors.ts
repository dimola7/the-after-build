import type { HomePageSection } from './sectionLabels'

/** Lets links jump to a section, e.g. "#contact" in the hero button. */
export const sectionAnchors: Record<HomePageSection['blockType'], string> = {
  hero: 'top',
  problem: 'the-problem',
  howItWorks: 'how-it-works',
  offers: 'offers',
  proof: 'proof',
  whoWeAre: 'who-we-are',
  faq: 'faq',
  callToAction: 'start',
  contact: 'contact',
}
