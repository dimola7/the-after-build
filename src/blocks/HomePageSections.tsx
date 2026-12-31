import type { NumberedSection } from '@/components/Section'
import type { HomePageContent } from '@/lib/content'

import { Contact } from './Contact/Component'
import { Faq } from './Faq/Component'
import { Hero } from './Hero/Component'
import { HowItWorks } from './HowItWorks/Component'
import { Offers } from './Offers/Component'
import { Problem } from './Problem/Component'
import { Proof } from './Proof/Component'
import { WhoWeAre } from './WhoWeAre/Component'

type SectionByTypeProps = {
  section: NumberedSection
  number: number
  content: HomePageContent
}

function SectionByType({ section, number, content }: SectionByTypeProps) {
  switch (section.blockType) {
    case 'problem':
      return <Problem section={section} number={number} />
    case 'howItWorks':
      return <HowItWorks section={section} number={number} />
    case 'offers':
      return <Offers section={section} number={number} offers={content.offers} />
    case 'proof':
      return <Proof section={section} number={number} caseStudies={content.caseStudies} />
    case 'whoWeAre':
      return <WhoWeAre section={section} number={number} team={content.team} />
    case 'faq':
      return <Faq section={section} number={number} faqs={content.faqs} />
    case 'contact':
      return <Contact section={section} number={number} />
  }
}

/** Shows the home page sections in the order set in the admin, numbering all but the hero. */
export function HomePageSections({ content }: { content: HomePageContent }) {
  const numberedSections = content.sections.filter((section) => section.blockType !== 'hero')

  return content.sections.map((section) =>
    section.blockType === 'hero' ? (
      <Hero key={section.id} section={section} />
    ) : (
      <SectionByType
        key={section.id}
        section={section}
        number={numberedSections.indexOf(section) + 1}
        content={content}
      />
    ),
  )
}
