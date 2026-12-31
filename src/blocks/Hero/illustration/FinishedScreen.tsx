import { DAY_LEFTS, DAY_SIZE, ROW_SIZE, ROW_TOPS, SCREEN_VIEW_BOX } from './screenLayout'

const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri']
const TODAY = 'Thu'

const BOOKINGS = [
  { time: '09:30', title: 'Haircut', length: '45 minutes', status: 'Paid' },
  { time: '11:00', title: 'Colour', length: '2 hours', status: 'Paid' },
  { time: '14:15', title: 'Beard trim', length: '20 minutes', status: 'Due' },
]

function Day({ left, name }: { left: number; name: string }) {
  const { width, height, top } = DAY_SIZE
  const isToday = name === TODAY

  return (
    <g>
      <rect
        x={left}
        y={top}
        width={width}
        height={height}
        rx="8"
        className={isToday ? 'fill-accent' : 'fill-canvas'}
      />
      <text
        x={left + width / 2}
        y={top + 31}
        textAnchor="middle"
        className={`text-[16px] font-semibold ${isToday ? 'fill-on-accent' : 'fill-ink'}`}
      >
        {name}
      </text>
    </g>
  )
}

function Booking({ top, booking }: { top: number; booking: (typeof BOOKINGS)[number] }) {
  return (
    <g transform={`translate(${ROW_SIZE.left} ${top})`}>
      <rect
        width={ROW_SIZE.width}
        height={ROW_SIZE.height}
        rx="8"
        className="fill-surface stroke-line stroke-[1.5]"
      />
      <text x="16" y="24" className="fill-ink font-mono text-[15px]">
        {booking.time}
      </text>
      <text x="236" y="33" className="fill-ink text-[16px] font-semibold">
        {booking.title}
      </text>
      <text x="16" y="42" className="fill-muted text-[14px]">
        {booking.length}
      </text>
      <rect
        x="358"
        y="14"
        width="58"
        height="26"
        rx="13"
        className="fill-none stroke-accent stroke-[1.5]"
      />
      <text x="387" y="32" textAnchor="middle" className="fill-accent text-[14px] font-semibold">
        {booking.status}
      </text>
    </g>
  )
}

/** The "after" picture: the same booking app, finished. An illustration, not a real client. */
export function FinishedScreen() {
  return (
    <svg viewBox={SCREEN_VIEW_BOX} aria-hidden="true" className="w-full font-body">
      <rect
        x="1"
        y="1"
        width="478"
        height="406"
        rx="13"
        className="fill-surface stroke-ink stroke-2"
      />
      <path d="M1 54h478" className="stroke-line stroke-[1.5]" />
      <rect x="24" y="16" width="24" height="24" rx="6" className="fill-accent" />
      <text x="60" y="34" className="fill-ink font-heading text-[18px] font-bold">
        Bookings
      </text>
      <circle cx="444" cy="28" r="13" className="fill-ink" />
      {DAY_LEFTS.map((left, index) => (
        <Day key={left} left={left} name={DAYS[index] ?? ''} />
      ))}
      <text x="24" y="170" className="fill-ink font-heading text-[24px] font-bold">
        Today
      </text>
      <rect x="330" y="145" width="126" height="34" rx="6" className="fill-accent" />
      <text
        x="393"
        y="167"
        textAnchor="middle"
        className="fill-on-accent text-[15px] font-semibold"
      >
        New booking
      </text>
      {BOOKINGS.map((booking, index) => (
        <Booking key={booking.time} top={ROW_TOPS[index] ?? 0} booking={booking} />
      ))}
    </svg>
  )
}
