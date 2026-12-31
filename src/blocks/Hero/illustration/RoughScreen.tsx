import { DAY_LEFTS, DAY_SIZE, ROW_SIZE, ROW_TOPS, SCREEN_VIEW_BOX } from './screenLayout'

const ROWS = [
  { time: 'NaN:NaN', title: '[object Object]' },
  { time: 'null', title: 'undefined' },
  { time: 'TODO', title: 'payments???' },
]

// Slightly crooked boxes, as if sketched by hand.
const DAY_TILTS = [-2, 1.5, -1, 2, -1.5]

function RoughDay({ left, tilt }: { left: number; tilt: number }) {
  const { width, height, top } = DAY_SIZE
  const centre = `${left + width / 2} ${top + height / 2}`

  return (
    <g transform={`rotate(${tilt} ${centre})`}>
      <rect x={left} y={top} width={width} height={height} rx="3" />
      <path
        d={`M${left} ${top}l${width} ${height}M${left + width} ${top}l${-width} ${height}`}
        className="opacity-50"
      />
    </g>
  )
}

/** The "before" picture: a booking app as a dashed wireframe, bugs included. */
export function RoughScreen() {
  return (
    <svg viewBox={SCREEN_VIEW_BOX} aria-hidden="true" className="w-full font-mono">
      <rect width="480" height="408" rx="14" className="fill-draft-surface" />
      <g className="fill-none stroke-draft-line stroke-2 [stroke-dasharray:7_5]">
        <rect x="2" y="2" width="476" height="404" rx="12" />
        <path d="M2 54h476" />
        <rect x="24" y="16" width="24" height="24" />
        <circle cx="444" cy="28" r="13" />
        {DAY_LEFTS.map((left, index) => (
          <RoughDay key={left} left={left} tilt={DAY_TILTS[index] ?? 0} />
        ))}
        <rect x="330" y="145" width="126" height="34" transform="rotate(1.5 393 162)" />
        {ROW_TOPS.map((top) => (
          <rect
            key={top}
            x={ROW_SIZE.left}
            y={top}
            width={ROW_SIZE.width}
            height={ROW_SIZE.height}
          />
        ))}
      </g>
      <g className="fill-draft-ink text-[15px]">
        <text x="60" y="33">
          my-app-final-2
        </text>
        <text x="24" y="168" className="text-[18px]">
          Hello, undefined
        </text>
        <text x="368" y="167">
          button
        </text>
        {ROWS.map((row, index) => (
          <g key={row.title} transform={`translate(0 ${(ROW_TOPS[index] ?? 0) + 33})`}>
            <text x="40">{row.time}</text>
            <text x="122">{row.title}</text>
          </g>
        ))}
      </g>
    </svg>
  )
}
