/**
 * Works out each section's number and background from its place on the page.
 *
 * Editors can hide and reorder sections, so backgrounds can't be fixed: two
 * neighbours could end up the same. Each section has a preferred background
 * and a second choice for when the section above already uses the first.
 */
import type { HomePageSection } from './sectionLabels'

/** "canvas" is off-white, "draft" is the rough-build grey. */
export type Tone = 'canvas' | 'draft' | 'ink' | 'accent'

export type Placement = {
  tone: Tone
  /** Shown in the section's small label. The hero and call to action have none. */
  number: number | null
}

type ToneChoice = { preferred: Tone; alternative: Tone }

const toneChoices: Record<HomePageSection['blockType'], ToneChoice> = {
  hero: { preferred: 'canvas', alternative: 'draft' },
  problem: { preferred: 'draft', alternative: 'canvas' },
  howItWorks: { preferred: 'ink', alternative: 'canvas' },
  offers: { preferred: 'canvas', alternative: 'draft' },
  proof: { preferred: 'draft', alternative: 'canvas' },
  whoWeAre: { preferred: 'canvas', alternative: 'draft' },
  faq: { preferred: 'draft', alternative: 'canvas' },
  callToAction: { preferred: 'accent', alternative: 'ink' },
  contact: { preferred: 'ink', alternative: 'draft' },
}

function isNumbered(section: HomePageSection): boolean {
  return section.blockType !== 'hero' && section.blockType !== 'callToAction'
}

export function placeSections(sections: HomePageSection[]) {
  let previousTone: Tone | null = null
  let lastNumber = 0

  return sections.map((section) => {
    const { preferred, alternative } = toneChoices[section.blockType]
    const tone: Tone = preferred === previousTone ? alternative : preferred
    previousTone = tone

    if (isNumbered(section)) lastNumber += 1
    const placement: Placement = { tone, number: isNumbered(section) ? lastNumber : null }
    return { section, placement }
  })
}

/** The colour theme and background for each tone (see the theme areas in theme.css). */
export const toneClasses: Record<Tone, string> = {
  canvas: 'bg-canvas',
  draft: 'bg-draft-surface',
  ink: 'theme-ink bg-canvas text-ink',
  accent: 'theme-accent bg-canvas text-ink',
}
