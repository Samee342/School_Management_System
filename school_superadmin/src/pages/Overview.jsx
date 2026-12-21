import React from 'react'
import { Coins, Landmark, Layers, UsersRound } from 'lucide-react'
import { AdminCard, AdminHeading, AdminMetrics, AdminRing, AdminTable, AdminTrend, column, date, money, statusColumn } from '../AdminUI'
import { formatMonth } from '../dashboard-data'
import { editPlatformRecord } from '../platform-editors'
import { planName, platformCounts, platformDate, resellerName } from '../platform-model'

export function Overview({ db, points, showDialog, commit }) {
  const { total, active, grace, suspended, resellers, mrr } = platformCounts(db)
  const recent = [...db.schools].sort((a, b) => b.joined.localeCompare(a.joined)).slice(0, 5)
  const upcoming = db.schools.filter(({ status, renewal }) => status !== 'Suspended' && renewal >= platformDate).sort((a, b) => a.renewal.localeCompare(b.renewal)).slice(0, 4)

  return <div className="admin-page platform-overview">
    <AdminHeading title="Platform overview" description="Centrally manage all schools, reseller partners, and subscriptions." action="Add school" onAction={() => editPlatformRecord('school', db, showDialog, commit)} />
    <AdminMetrics items={[
      { label: 'Total schools', value: total, icon: Landmark }, { label: 'Active resellers', value: resellers, icon: UsersRound },
      { label: 'Active subscriptions', value: active, icon: Layers },
      { label: 'Monthly recurring revenue', value: money(Math.round(mrr)), note: 'Annual contract value / 12', icon: Coins },
    ]} />
    <div className="admin-grid split"><AdminTrend title="Subscription revenue trend" points={points} first="Billed" second="Collected" max={500000} step={100000} />
      <AdminRing title="School subscription status" count={active} label="Active" total={total} statuses={[
        { label: 'Active', value: active, color: '#ea6100' }, { label: 'Grace period', value: grace, color: '#ffb658' }, { label: 'Suspended', value: suspended, color: '#ffe1c3' },
      ]} />
    </div>
    <div className="admin-grid two">
      <AdminCard heading="Recently onboarded schools" action={<a className="text-link" href="#schools">View all</a>}><AdminTable label="Recently onboarded schools" rows={recent} columns={[column('School', 'name'), column('Reseller', ({ reseller }) => resellerName(db, reseller)), column('Plan', ({ plan }) => planName(db, plan)), statusColumn()]} /></AdminCard>
      <AdminCard heading="Upcoming renewals" action={<a className="text-link" href="#subscriptions">View all</a>}>
        {upcoming.length ? <ul className="renewal-list">{upcoming.map(({ id, name, renewal, plan, annual }) => <li key={id}>
          <time className="renewal-date" dateTime={renewal} aria-label={date(renewal)}><strong>{renewal.slice(-2)}</strong><span>{formatMonth(renewal)}</span></time>
          <div className="renewal-school"><strong>{name}</strong><span>{planName(db, plan)} Plan</span></div><span className="renewal-amount">{money(annual)}</span>
        </li>)}</ul> : <p className="admin-caption">No upcoming renewals.</p>}
      </AdminCard>
    </div>
  </div>
}
