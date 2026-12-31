import type { HomePageSection } from '@/blocks/sectionLabels'

/** The default home page. The contact section links to the seeded privacy page. */
export function buildHomePageSections(privacyPageId: number): HomePageSection[] {
  return [
    {
      blockType: 'hero',
      visible: true,
      headline: 'You built it with AI. We make it ready for real users.',
      subheadline:
        'We take apps built with tools like Lovable, Bolt, v0, Replit and Cursor and make them secure, fast, deployed and maintainable.',
      primaryButton: { text: 'Get a health check', link: '#contact' },
      smallPrint: 'Fixed price, agreed before we start.',
    },
    {
      blockType: 'problem',
      visible: true,
      heading: 'It worked in the demo. Then real users arrived.',
      intro: 'AI tools get you to a first version quickly. These are the parts that tend to break.',
      problems: [
        {
          title: 'Login session lost on refresh',
          description: 'People get signed out, or see things they should not.',
        },
        {
          title: 'Payment taken, order missing',
          description: 'Charges and orders stop matching, and customers notice first.',
        },
        {
          title: 'API key exposed in the browser',
          description: 'Leaked keys and open databases put your users at risk.',
        },
        {
          title: 'Page timed out while loading',
          description: 'Screens that were quick with test data slow to a crawl.',
        },
        {
          title: 'Deploy failed',
          description: 'The app runs where it was made and nowhere else.',
        },
      ],
    },
    {
      blockType: 'howItWorks',
      visible: true,
      heading: 'How it works',
      steps: [
        {
          title: 'Health check',
          description: 'We review your app and tell you what is wrong, in plain English.',
        },
        { title: 'Fix', description: 'We fix what matters most, for a price agreed up front.' },
        { title: 'Launch', description: 'We deploy it, hand it over and explain how it runs.' },
      ],
    },
    {
      blockType: 'offers',
      visible: true,
      heading: 'What we offer',
      intro: 'Start with a health check, or tell us what you need.',
    },
    { blockType: 'proof', visible: true, heading: 'Recent work' },
    // Switched off until the team members have a bio.
    { blockType: 'whoWeAre', visible: false, heading: 'Who we are' },
    { blockType: 'faq', visible: true, heading: 'Common questions' },
    {
      blockType: 'callToAction',
      visible: true,
      heading: 'Start with a health check',
      intro: 'In one week you get a clear list of what to fix, and a fixed price for fixing it.',
      primaryButton: { text: 'Get a health check', link: '#contact' },
    },
    {
      blockType: 'contact',
      visible: true,
      heading: 'Tell us about your app',
      intro: 'What did you build, and where is it stuck?',
      submitButtonText: 'Send message',
      successMessage: 'Thank you. We have your message and will reply by email.',
      privacyNote: 'We only use these details to reply to you.',
      privacyPage: privacyPageId,
    },
  ]
}
