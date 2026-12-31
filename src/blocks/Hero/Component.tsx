import { sectionAnchors } from '@/blocks/sectionAnchors'
import { ButtonLink } from '@/components/ButtonLink'
import type { HeroSection } from '@/payload-types'

export function Hero({ headline, subheadline, primaryButton, smallPrint }: HeroSection) {
  return (
    <section
      id={sectionAnchors.hero}
      aria-labelledby="hero-heading"
      className="mx-auto max-w-6xl px-5 pt-14 pb-16 sm:px-8 sm:pt-24 sm:pb-28"
    >
      <h1
        id="hero-heading"
        className="max-w-4xl font-heading text-4xl leading-[1.08] font-bold tracking-tight text-balance sm:text-6xl sm:text-pretty"
      >
        {headline}
      </h1>
      {subheadline && (
        <p className="mt-6 max-w-2xl text-lg text-pretty text-muted sm:text-xl">{subheadline}</p>
      )}
      <div className="mt-8">
        <ButtonLink href={primaryButton.link}>{primaryButton.text}</ButtonLink>
      </div>
      {smallPrint && <p className="mt-4 text-sm text-muted">{smallPrint}</p>}
    </section>
  )
}
