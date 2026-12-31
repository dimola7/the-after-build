import { MediaImage } from '@/components/MediaImage'
import type { CaseStudy } from '@/payload-types'

const HALF_WIDTH_IMAGE = '(min-width: 1024px) 360px, 50vw'

type LabelledImageProps = {
  label: string
  image: CaseStudy['beforeImage']
  /** Dashed for the rough "before", solid for the finished "after". */
  borderClasses: string
}

function LabelledImage({ label, image, borderClasses }: LabelledImageProps) {
  if (!image) return null
  return (
    <figure>
      <MediaImage
        image={image}
        sizes={HALF_WIDTH_IMAGE}
        className={`w-full rounded-control border-2 ${borderClasses}`}
      />
      <figcaption className="mt-2 text-sm text-muted">{label}</figcaption>
    </figure>
  )
}

export function CaseStudyCard({ caseStudy }: { caseStudy: CaseStudy }) {
  const { title, clientType, problem, whatWeDid, result, metrics } = caseStudy
  const story = [
    { label: 'The problem', text: problem },
    { label: 'What we did', text: whatWeDid },
    { label: 'Result', text: result },
  ]

  return (
    <li className="reveal">
      <article className="rounded-card border-2 border-ink bg-surface p-6 sm:p-10">
        {caseStudy.isDemoProject && (
          <p className="mb-4 inline-block rounded-control border border-ink px-2 py-0.5 text-sm font-semibold">
            Demo project
          </p>
        )}
        <h3 className="font-heading text-3xl font-bold">{title}</h3>
        <p className="mt-1 text-lg text-muted">{clientType}</p>

        <dl className="mt-8 space-y-5 text-lg">
          {story.map(({ label, text }) => (
            <div key={label}>
              <dt className="font-semibold">{label}</dt>
              <dd className="whitespace-pre-line text-muted">{text}</dd>
            </div>
          ))}
        </dl>

        {(caseStudy.beforeImage || caseStudy.afterImage) && (
          <div className="mt-6 grid grid-cols-2 gap-4">
            <LabelledImage
              label="Before"
              image={caseStudy.beforeImage}
              borderClasses="border-dashed border-draft-line"
            />
            <LabelledImage label="After" image={caseStudy.afterImage} borderClasses="border-ink" />
          </div>
        )}

        {metrics && metrics.length > 0 && (
          <dl className="mt-6 flex flex-wrap gap-x-10 gap-y-4 border-t border-line pt-6">
            {metrics.map((metric) => (
              <div key={metric.id} className="flex flex-col-reverse">
                <dt className="text-sm text-muted">{metric.label}</dt>
                <dd className="font-heading text-2xl font-bold">{metric.value}</dd>
              </div>
            ))}
          </dl>
        )}
      </article>
    </li>
  )
}
