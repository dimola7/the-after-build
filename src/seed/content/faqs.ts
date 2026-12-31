import type { SeedDocument } from '../types'

export const faqs: SeedDocument<'faqs'>[] = [
  {
    question: 'Which AI tools do you work with?',
    answer:
      'Apps built with Lovable, Bolt, v0, Replit, Cursor, Claude, ChatGPT and similar tools. If yours is not on the list, ask us.',
    order: 10,
  },
  {
    question: 'Will you rebuild my app from scratch?',
    answer:
      'Only if that is the better option, and we will explain why first. We prefer to keep what works and fix what does not.',
    order: 20,
  },
  {
    question: 'How does the fixed price work?',
    answer:
      'We agree the scope and the price in writing before we start. If you want to add something later, we price it separately and you decide.',
    order: 30,
  },
  {
    question: 'Do I keep my code and accounts?',
    answer: 'Yes. The code, hosting and other accounts stay in your name.',
    order: 40,
  },
]
