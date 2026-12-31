import { CheckIcon } from '@/components/CheckIcon'
import type { Offer } from '@/payload-types'

export function OfferCard({ name, priceLabel, timeline, included, featured }: Offer) {
  const colourClasses = featured ? 'theme-accent border-surface' : 'border-ink'

  return (
    <li
      className={`flex flex-col rounded-card border-2 bg-surface p-6 text-ink sm:p-8 ${colourClasses}`}
    >
      <div className="flex items-baseline justify-between gap-4">
        <h3 className="text-lg font-semibold">{name}</h3>
        {timeline && <p className="text-right font-mono text-sm text-muted">{timeline}</p>}
      </div>
      <p className="mt-6 font-heading text-3xl font-bold tracking-tight sm:text-4xl">
        {priceLabel}
      </p>
      {included && included.length > 0 && (
        <ul className="mt-6 space-y-3 border-t border-line pt-6">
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
