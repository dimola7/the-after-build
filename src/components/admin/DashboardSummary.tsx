import type { Payload } from 'payload'

import { HiddenSections } from './HiddenSections'
import { RecentMessages } from './RecentMessages'

type DashboardSummaryProps = { payload: Payload }

/** Shown above Payload's own dashboard (see `beforeDashboard` in payload.config.ts). */
export function DashboardSummary({ payload }: DashboardSummaryProps) {
  return (
    <div className="admin-summary">
      <RecentMessages payload={payload} />
      <HiddenSections payload={payload} />
    </div>
  )
}
