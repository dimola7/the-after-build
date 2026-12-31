import type { Block } from 'payload'

import { CallToActionBlock } from './CallToAction/config'
import { ContactBlock } from './Contact/config'
import { FaqBlock } from './Faq/config'
import { HeroBlock } from './Hero/config'
import { HowItWorksBlock } from './HowItWorks/config'
import { OffersBlock } from './Offers/config'
import { ProblemBlock } from './Problem/config'
import { ProofBlock } from './Proof/config'
import { WhoWeAreBlock } from './WhoWeAre/config'

/** Every section the home page can contain, in the order the admin offers them. */
export const homePageBlocks: Block[] = [
  HeroBlock,
  ProblemBlock,
  HowItWorksBlock,
  OffersBlock,
  ProofBlock,
  WhoWeAreBlock,
  FaqBlock,
  CallToActionBlock,
  ContactBlock,
]
