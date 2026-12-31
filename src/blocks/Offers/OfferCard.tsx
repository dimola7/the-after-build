import { CheckIcon } from '@/components/CheckIcon'
import type { Offer } from '@/payload-types'

export function OfferCard({ name, priceLabel, timeline, included, featured }: Offer) {
  const colourClasses = featured ? 'theme-accent border-surface' : 'border-ink'

  return (
    <li
      className={`reveal flex flex-col rounded-card border-2 bg-surface p-6 text-ink sm:p-10 ${colourClasses}`}
    >
      <div className="flex items-baseline justify-between gap-4">
        <h3 className="text-xl font-semibold">{name}</h3>
        {timeline && (
          <p className="text-right font-mono text-sm text-muted sm:text-base">{timeline}</p>
        )}
      </div>
      <p className="mt-6 font-heading text-4xl font-extrabold tracking-tight text-balance xl:text-[2.75rem]">
        {priceLabel}
      </p>
      {included && included.length > 0 && (
        <ul className="mt-8 space-y-4 border-t border-line pt-8 text-lg">
          {included.map(({ id, item }) => (
            <li key={id} className="flex gap-3">
              <CheckIcon />
              {item}
            </li>
          ))}
        </ul>
      )}
    </li>
  )
}
