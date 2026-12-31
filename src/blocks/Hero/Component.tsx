import { sectionAnchors } from '@/blocks/sectionAnchors'
import { toneClasses, type Placement } from '@/blocks/sectionPlacement'
import { ButtonLink } from '@/components/ButtonLink'
import { VersionTag } from '@/components/VersionTag'
import type { HeroSection } from '@/payload-types'

import { BeforeAfterSlider } from './BeforeAfterSlider'
import { FinishedScreen } from './illustration/FinishedScreen'
import { RoughScreen } from './illustration/RoughScreen'

/** Splits after each full stop, question mark or exclamation mark. */
function splitSentences(text: string): string[] {
  return text.split(/(?<=[.?!])\s+/)
}

type HeroProps = { section: HeroSection; placement: Placement }

export function Hero({ section, placement }: HeroProps) {
  const { headline, subheadline, primaryButton, smallPrint } = section

  return (
    <section
      id={sectionAnchors.hero}
      aria-labelledby="hero-heading"
      className={`blueprint ${toneClasses[placement.tone]}`}
    >
      <div className="page-width grid items-center gap-14 pt-8 pb-20 sm:pt-14 lg:grid-cols-2 lg:gap-12 lg:pt-10 lg:pb-28">
        <div>
          <h1
            id="hero-heading"
            className="font-heading text-[clamp(2.75rem,13vw,5.5rem)] leading-[0.95] font-extrabold tracking-tight lg:text-[clamp(4.25rem,6.9vw,6.25rem)]"
          >
            {/* Each sentence starts on its own line. The space keeps them apart when read aloud. */}
            {splitSentences(headline).map((sentence) => (
              <span key={sentence} className="block text-balance">
                {sentence}{' '}
              </span>
            ))}
          </h1>
          {subheadline && (
            <p className="mt-7 max-w-xl text-xl text-pretty text-muted">{subheadline}</p>
          )}
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
            <ButtonLink href={primaryButton.link} size="large">
              {primaryButton.text}
            </ButtonLink>
            {smallPrint && <p className="text-muted">{smallPrint}</p>}
          </div>
        </div>

        <figure className="w-full max-w-2xl">
          <BeforeAfterSlider rough={<RoughScreen />} finished={<FinishedScreen />} />
          <figcaption className="mt-6 flex items-center justify-between font-mono text-sm text-muted sm:text-base">
            <VersionTag state="rough">v1</VersionTag>
            <span>Drag to compare</span>
            <VersionTag state="finished">v2</VersionTag>
          </figcaption>
        </figure>
      </div>
    </section>
  )
}
