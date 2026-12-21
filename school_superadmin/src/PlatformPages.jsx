import React from 'react'
import { Overview } from './pages/Overview'
import { Schools } from './pages/Schools'
import { Resellers } from './pages/Resellers'
import { Subscriptions } from './pages/Subscriptions'
import { PlansAndPricing } from './pages/PlansAndPricing'
import { Domains } from './pages/Domains'
import { UserManagement } from './pages/UserManagement'
import { Revenue } from './pages/Revenue'
import { SystemHealth } from './pages/SystemHealth'
import { AuditLogs } from './pages/AuditLogs'
import { Support } from './pages/Support'
import { PlatformSettings } from './pages/PlatformSettings'

const pages = {
  overview: Overview,
  schools: Schools,
  resellers: Resellers,
  subscriptions: Subscriptions,
  plans: PlansAndPricing,
  domains: Domains,
  users: UserManagement,
  revenue: Revenue,
  health: SystemHealth,
  audit: AuditLogs,
  support: Support,
  settings: PlatformSettings,
}

export function PlatformPage({ id, ...props }) {
  const Page = pages[id]
  return <Page {...props} />
}
