import Link from 'next/link'
import type { ReactNode } from 'react'

type ButtonLinkProps = { href: string; size?: 'regular' | 'large'; children: ReactNode }

const sizeClasses = {
  regular: 'min-h-11 px-5 py-2',
  large: 'min-h-14 px-7 py-3 text-lg',
}

/** Doesn't preload its target, which is usually a section of the page already open. */
export function ButtonLink({ href, size = 'regular', children }: ButtonLinkProps) {
  return (
    <Link
      href={href}
      prefetch={false}
      className={`inline-flex items-center rounded-control bg-accent font-semibold text-on-accent transition-colors hover:bg-accent-strong ${sizeClasses[size]}`}
    >
      {children}
    </Link>
  )
}
