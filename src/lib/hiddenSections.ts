import type { HomePageSection } from '@/blocks/sectionLabels'

export type HiddenSection = { section: HomePageSection; reason: string }

/**
 * Finds the home page sections visitors can't see. A section is hidden when an
 * editor switches it off. Proof also hides itself while no case study is
 * published, so the site never shows placeholder proof.
 */
export function getHiddenSections(
  sections: HomePageSection[],
  hasPublishedCaseStudies: boolean,
): HiddenSection[] {
  const hiddenSections: HiddenSection[] = []

  for (const section of sections) {
    if (!section.visible) {
      hiddenSections.push({ section, reason: 'Switched off' })
    } else if (section.blockType === 'proof' && !hasPublishedCaseStudies) {
      hiddenSections.push({ section, reason: 'No published case studies' })
    }
  }

  return hiddenSections
}
