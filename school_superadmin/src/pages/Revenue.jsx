import React from 'react'
import { CalendarClock, Coins, Download, Layers } from 'lucide-react'
import { AdminCard, AdminDirectory, AdminMetrics, AdminTrend, column, date, exportRecords, money, statusColumn } from '../AdminUI'
import { metric } from '../PlatformDirectory'
import { planName, platformCounts, resellerName } from '../platform-model'

const roundMoney = (value) => money(Math.round(value))

export function Revenue({ db, points }) {
  const c = platformCounts(db)
  const columns = [column('School', 'name'), column('Payer', ({ reseller }) => resellerName(db, reseller)), column('Plan', ({ plan }) => planName(db, plan)), column('Annual contract', 'annual', money), column('Renewal date', 'renewal', date), statusColumn()]
  return <div className="admin-page">
    <header className="page-heading admin-heading"><div><h1>Revenue</h1><p>Monitor platform subscription revenue across schools and reseller partners.</p></div><button className="secondary-button" type="button" onClick={() => exportRecords('hive-subscription-revenue', columns, db.schools)}><Download size={16} />Export revenue</button></header>
    <AdminMetrics items={[metric('Monthly recurring revenue', roundMoney(c.mrr), Coins), metric('Annual recurring revenue', roundMoney(c.mrr * 12), Coins), metric('Active subscriptions', c.active, Layers), metric('Grace period', c.grace, CalendarClock)]} />
    <div className="admin-grid split"><AdminTrend title="Revenue trend" points={points} first="Billed" second="Collected" max={500000} step={100000} /><AdminCard heading="Revenue by plan">
      {db.plans.map((plan) => { const amount = db.schools.filter((school) => school.plan === plan.id && school.status === 'Active').reduce((total, { annual }) => total + annual / 12, 0); return <div className="platform-utilization" key={plan.id}><span>{plan.name}</span><strong>{roundMoney(amount)}</strong><progress className="admin-progress" max="100" value={c.mrr ? amount / c.mrr * 100 : 0} aria-label={`${plan.name} share of recurring revenue`} /></div> })}
      <p className="admin-caption">Sample gross subscription values, before costs and taxes.</p>
    </AdminCard></div>
    <AdminCard heading="Subscription revenue detail"><AdminDirectory label="Subscription revenue detail" rows={db.schools} columns={columns} filename="hive-subscription-revenue" /></AdminCard>
  </div>
}
