/**
 * Decides which home page sections visitors see. The website and the admin
 * dashboard both use these rules, so they always agree.
 */
import type { HomePageSection } from '@/blocks/sectionLabels'

/** Sections that list items from a collection. They hide while there is nothing to list. */
type ListSection = 'offers' | 'proof' | 'whoWeAre' | 'faq'

export type ItemCounts = Record<ListSection, number>

const emptyReasons: Record<ListSection, string> = {
  offers: 'No published offers',
  proof: 'No published case studies',
  whoWeAre: 'No published team members',
  faq: 'No published FAQs',
}

function isListSection(blockType: HomePageSection['blockType']): blockType is ListSection {
  return blockType in emptyReasons
}

/** Returns why a section is hidden, or null when visitors can see it. */
function getHiddenReason({ visible, blockType }: HomePageSection, counts: ItemCounts) {
  if (!visible) return 'Switched off'
  if (isListSection(blockType) && counts[blockType] === 0) return emptyReasons[blockType]
  return null
}

export function getVisibleSections(sections: HomePageSection[], counts: ItemCounts) {
  return sections.filter((section) => getHiddenReason(section, counts) === null)
}

export type HiddenSection = { section: HomePageSection; reason: string }

export function getHiddenSections(sections: HomePageSection[], counts: ItemCounts) {
  const hiddenSections: HiddenSection[] = []
  for (const section of sections) {
    const reason = getHiddenReason(section, counts)
    if (reason) hiddenSections.push({ section, reason })
  }
  return hiddenSections
}
