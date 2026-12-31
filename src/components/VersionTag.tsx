import type { ReactNode } from 'react'

type VersionTagProps = { state: 'rough' | 'finished'; children: ReactNode }

const stateClasses = {
  rough: 'border-dashed border-draft-line bg-canvas text-draft-ink',
  finished: 'border-accent bg-accent text-on-accent',
}

/** A small tag for the site's visual idea: dashed "v1" becomes solid "v2". */
export function VersionTag({ state, children }: VersionTagProps) {
  return (
    <span
      className={`inline-flex h-8 min-w-10 items-center justify-center rounded-control border-2 px-2 font-mono text-sm font-medium ${stateClasses[state]}`}
    >
      {children}
    </span>
  )
}
