import type { HomePageContent } from '@/lib/content'

import { Contact } from './Contact/Component'
import { Faq } from './Faq/Component'
import { Hero } from './Hero/Component'
import { HowItWorks } from './HowItWorks/Component'
import { Offers } from './Offers/Component'
import { Problem } from './Problem/Component'
import { Proof } from './Proof/Component'
import type { HomePageSection } from './sectionLabels'
import { WhoWeAre } from './WhoWeAre/Component'

type SectionByTypeProps = { section: HomePageSection; content: HomePageContent }

function SectionByType({ section, content }: SectionByTypeProps) {
  switch (section.blockType) {
    case 'hero':
      return <Hero {...section} />
    case 'problem':
      return <Problem {...section} />
    case 'howItWorks':
      return <HowItWorks {...section} />
    case 'offers':
      return <Offers section={section} offers={content.offers} />
    case 'proof':
      return <Proof section={section} caseStudies={content.caseStudies} />
    case 'whoWeAre':
      return <WhoWeAre section={section} team={content.team} />
    case 'faq':
      return <Faq section={section} faqs={content.faqs} />
    case 'contact':
      return <Contact {...section} />
  }
}

/** Shows the home page sections in the order set in the admin. */
export function HomePageSections({ content }: { content: HomePageContent }) {
  return content.sections.map((section) => (
    <SectionByType key={section.id} section={section} content={content} />
  ))
}
