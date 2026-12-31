import { ButtonLink } from '@/components/ButtonLink'

export default function NotFoundPage() {
  return (
    <div className="mx-auto max-w-3xl px-5 py-24 sm:px-8">
      <h1 className="font-heading text-4xl font-bold tracking-tight">Page not found</h1>
      <p className="mt-4 mb-8 text-lg text-muted">
        The link may be old, or the address may have a typo.
      </p>
      <ButtonLink href="/">Go to the home page</ButtonLink>
    </div>
  )
}
