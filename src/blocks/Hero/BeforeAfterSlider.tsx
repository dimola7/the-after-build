'use client'

import { useState, type CSSProperties, type ReactNode } from 'react'

type BeforeAfterSliderProps = { rough: ReactNode; finished: ReactNode }

/**
 * Two pictures on top of each other with a divider to drag between them.
 *
 * An invisible range input covers the picture, so mouse, touch, keyboard and
 * screen readers all work without any code of our own. The CSS that splits the
 * pictures is in globals.css (.before-after-*).
 */
export function BeforeAfterSlider({ rough, finished }: BeforeAfterSliderProps) {
  const [split, setSplit] = useState(50)
  const style = { '--split': `${split}%` } as CSSProperties

  return (
    <div className="before-after relative grid rounded-[3%] shadow-raised" style={style}>
      <div className="before-after-rough [grid-area:1/1]">{rough}</div>
      <div className="before-after-finished [grid-area:1/1]">{finished}</div>
      <input
        type="range"
        min={0}
        max={100}
        value={split}
        onChange={(event) => setSplit(event.target.valueAsNumber)}
        aria-label="Compare the rough first build with the finished app"
        aria-valuetext={`${split}% rough, ${100 - split}% finished`}
        className="peer absolute inset-0 size-full cursor-ew-resize touch-pan-y opacity-0"
      />
      <div
        aria-hidden="true"
        className="before-after-divider pointer-events-none absolute inset-y-0 w-0.5 -translate-x-1/2 bg-accent outline-offset-4 outline-accent peer-focus-visible:outline-3"
      >
        <span className="absolute top-1/2 left-1/2 flex size-14 -translate-1/2 items-center justify-center rounded-full bg-accent text-on-accent">
          <svg viewBox="0 0 24 24" className="size-7 fill-none stroke-current stroke-2">
            <path d="M9 7l-5 5 5 5M15 7l5 5-5 5" />
          </svg>
        </span>
      </div>
    </div>
  )
}
