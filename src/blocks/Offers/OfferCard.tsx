import type { Offer } from '@/payload-types'

export function OfferCard({ name, priceLabel, timeline, included, featured }: Offer) {
  const borderClasses = featured ? 'border-accent ring-1 ring-accent' : 'border-line'

  return (
    <li className={`flex flex-col rounded-card border bg-surface p-6 ${borderClasses}`}>
      <h3 className="font-heading text-lg font-semibold">{name}</h3>
      <p className="mt-2 font-heading text-2xl font-bold tracking-tight">{priceLabel}</p>
      {timeline && <p className="mt-1 text-muted">{timeline}</p>}
      {included && included.length > 0 && (
        <ul className="mt-5 list-disc space-y-2 border-t border-line pt-5 pl-5">
          {included.map(({ id, item }) => (
            <li key={id}>{item}</li>
          ))}
        </ul>
      )}
    </li>
  )
}
