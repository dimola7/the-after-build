import { VersionTag } from '@/components/VersionTag'

type StepRailProps = { position: number; total: number }

function StepMarker({ position, total }: StepRailProps) {
  if (position === total - 1) return <VersionTag state="finished">v2</VersionTag>
  if (position === 0) return <VersionTag state="rough">v1</VersionTag>
  return <span className="mx-3 my-2 size-4 rounded-full border-2 border-accent bg-canvas lg:mx-2" />
}

/**
 * The line beside or above a step. It starts dashed at "v1" and turns solid
 * after the first step, ending at "v2". Decorative: the list order says the same.
 */
export function StepRail({ position, total }: StepRailProps) {
  const isLastStep = position === total - 1
  const lineClasses = position === 0 ? 'border-dashed border-draft-line' : 'border-accent'
  // On wide screens the last line runs on to the edge. On phones the list just ends.
  const visibilityClasses = isLastStep ? 'max-lg:hidden' : ''
  // The other lines cross the gap between cards to reach the next marker.
  const widthClasses = isLastStep ? 'lg:w-full' : 'lg:w-[calc(100%+1.5rem)]'

  return (
    <div
      aria-hidden="true"
      className={`flex w-10 shrink-0 flex-col items-center lg:h-8 lg:flex-row ${widthClasses}`}
    >
      <StepMarker position={position} total={total} />
      <span
        className={`flex-1 border-l-2 lg:border-t-2 lg:border-l-0 ${lineClasses} ${visibilityClasses}`}
      />
    </div>
  )
}
