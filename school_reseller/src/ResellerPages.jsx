import React from 'react'
import { Overview } from './pages/Overview'
import { MySchools } from './pages/MySchools'
import { OnboardSchool } from './pages/OnboardSchool'
import { Subscriptions } from './pages/Subscriptions'
import { PlansAndLicenses } from './pages/PlansAndLicenses'
import { Invoices } from './pages/Invoices'
import { Earnings } from './pages/Earnings'
import { Branding } from './pages/Branding'
import { Domains } from './pages/Domains'
import { TeamMembers } from './pages/TeamMembers'
import { Support } from './pages/Support'
import { Settings } from './pages/Settings'

const pages = {
  overview: Overview,
  schools: MySchools,
  onboard: OnboardSchool,
  subscriptions: Subscriptions,
  licenses: PlansAndLicenses,
  invoices: Invoices,
  earnings: Earnings,
  branding: Branding,
  domains: Domains,
  team: TeamMembers,
  support: Support,
  settings: Settings,
}

export function ResellerPage({ id, ...props }) {
  const Page = pages[id]
  return <Page {...props} />
}
