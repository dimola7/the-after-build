import { notFound } from 'next/navigation'

/** Catches unknown addresses, so they get our own "Page not found" page with the site's header. */
export default function UnknownPage() {
  notFound()
}
