import type { SeedDocument } from '../types'

/** Prices and timelines are real. The "included" lists are a first draft to review. */
export const offers: SeedDocument<'offers'>[] = [
  {
    name: 'App health check',
    priceLabel: '$400 to $800',
    timeline: '1 week',
    included: [
      { item: 'A review of logins, payments, security and speed' },
      { item: 'A plain-English list of what we found, most urgent first' },
      { item: 'A fixed price for fixing it' },
    ],
    order: 10,
    featured: true,
  },
  {
    name: 'Production sprint',
    priceLabel: '$2,000 to $6,000',
    timeline: '2 to 4 weeks',
    included: [
      { item: 'Fixes for the problems found in the health check' },
      { item: 'Deployment to hosting accounts you own' },
      { item: 'Notes so another developer can take over' },
    ],
    order: 20,
    featured: false,
  },
  {
    name: 'Fixed-scope MVP',
    priceLabel: 'from $8,000',
    timeline: '6 to 8 weeks',
    included: [
      { item: 'A written scope agreed before we start' },
      { item: 'Design, build and launch of a first version' },
      { item: 'Code and accounts in your name' },
    ],
    order: 30,
    featured: false,
  },
  {
    name: 'Care plan',
    priceLabel: '$300 to $1,000 a month',
    timeline: 'Monthly',
    included: [
      { item: 'Security and dependency updates' },
      { item: 'Small fixes and improvements' },
      { item: 'Someone to ask when something breaks' },
    ],
    order: 40,
    featured: false,
  },
]
