import { sectionAnchors } from '@/blocks/sectionAnchors'
import { ButtonLink } from '@/components/ButtonLink'
import { VersionTag } from '@/components/VersionTag'
import type { HeroSection } from '@/payload-types'

import { BeforeAfterSlider } from './BeforeAfterSlider'
import { FinishedScreen } from './illustration/FinishedScreen'
import { RoughScreen } from './illustration/RoughScreen'

export function Hero({ section }: { section: HeroSection }) {
  const { headline, subheadline, primaryButton, smallPrint } = section

  return (
    <section
      id={sectionAnchors.hero}
      aria-labelledby="hero-heading"
      className="mx-auto grid max-w-6xl items-center gap-14 px-5 pt-10 pb-20 sm:px-8 lg:grid-cols-[6fr_5fr] lg:gap-14 lg:pt-16 lg:pb-28"
    >
      <div>
        <h1
          id="hero-heading"
          className="font-heading text-[clamp(2rem,10.4vw,4rem)] leading-none font-extrabold tracking-tight text-balance"
        >
          {headline}
        </h1>
        {subheadline && (
          <p className="mt-6 max-w-xl text-lg text-pretty text-muted">{subheadline}</p>
        )}
        <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3">
          <ButtonLink href={primaryButton.link}>{primaryButton.text}</ButtonLink>
          {smallPrint && <p className="text-sm text-muted">{smallPrint}</p>}
        </div>
      </div>

      <figure className="w-full max-w-xl">
        <BeforeAfterSlider rough={<RoughScreen />} finished={<FinishedScreen />} />
        <figcaption className="mt-4 flex items-center justify-between font-mono text-sm text-muted">
          <VersionTag state="rough">v1</VersionTag>
          <span>Drag to compare</span>
          <VersionTag state="finished">v2</VersionTag>
        </figcaption>
      </figure>
    </section>
  )
}
