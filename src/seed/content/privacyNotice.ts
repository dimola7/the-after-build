/**
 * A starting point only. It is seeded as an unpublished draft: fill in the
 * [bracketed] parts and have it checked before publishing.
 */
export const privacyNotice = {
  title: 'Privacy notice',
  slug: 'privacy',
  markdown: `
## Who we are

TheAfterBuild is run by [legal entity name], based in [country]. You can contact us at [contact email].

## What we collect

When you use our contact form, we collect your name, your email address, your message and, if you tell us, the tool you built your app with.

## Why we collect it

We use these details only to reply to you and discuss your project. Our legal basis is [legal basis, for example legitimate interests].

## Who processes it

These companies process data on our behalf: [list of providers, for example hosting, database and email]. Some may process it outside your country, under [transfer safeguards].

## How long we keep it

We delete contact form messages after [retention period], unless we are working together.

## Your rights

You can ask us for a copy of your data, or ask us to correct or delete it. You can also complain to your local data protection authority.

Last updated: [date]
`.trim(),
}
