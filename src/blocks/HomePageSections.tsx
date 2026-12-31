import type { HomePageContent } from '@/lib/content'

import { CallToAction } from './CallToAction/Component'
import { Contact } from './Contact/Component'
import { Faq } from './Faq/Component'
import { Hero } from './Hero/Component'
import { HowItWorks } from './HowItWorks/Component'
import { Offers } from './Offers/Component'
import { Problem } from './Problem/Component'
import { Proof } from './Proof/Component'
import type { HomePageSection } from './sectionLabels'
import { placeSections, type Placement } from './sectionPlacement'
import { WhoWeAre } from './WhoWeAre/Component'

type SectionByTypeProps = {
  section: HomePageSection
  placement: Placement
  content: HomePageContent
}

function SectionByType({ section, placement, content }: SectionByTypeProps) {
  switch (section.blockType) {
    case 'hero':
      return <Hero section={section} placement={placement} />
    case 'problem':
      return <Problem section={section} placement={placement} />
    case 'howItWorks':
      return <HowItWorks section={section} placement={placement} />
    case 'offers':
      return <Offers section={section} placement={placement} offers={content.offers} />
    case 'proof':
      return <Proof section={section} placement={placement} caseStudies={content.caseStudies} />
    case 'whoWeAre':
      return <WhoWeAre section={section} placement={placement} team={content.team} />
    case 'faq':
      return <Faq section={section} placement={placement} faqs={content.faqs} />
    case 'callToAction':
      return <CallToAction section={section} placement={placement} />
    case 'contact':
      return <Contact section={section} placement={placement} />
  }
}

/** Shows the home page sections in the order set in the admin. */
export function HomePageSections({ content }: { content: HomePageContent }) {
  return placeSections(content.sections).map(({ section, placement }) => (
    <SectionByType key={section.id} section={section} placement={placement} content={content} />
  ))
}
