import Link from 'next/link'
import type { ReactNode } from 'react'

type ButtonLinkProps = { href: string; children: ReactNode }

/** Doesn't preload its target, which is usually a section of the page already open. */
export function ButtonLink({ href, children }: ButtonLinkProps) {
  return (
    <Link
      href={href}
      prefetch={false}
      className="inline-flex min-h-11 items-center rounded-control bg-accent px-5 py-2 font-semibold text-on-accent transition-colors hover:bg-accent-strong"
    >
      {children}
    </Link>
  )
}
