import React from 'react'
import { Icon } from '../Icon'
import { RevenueChart } from '../RevenueChart'
import { formatDate, formatMonth, formatNpr, getSubscription, licenseCapacity } from '../portfolio'

function Metrics({ total, active, revenue, period }) {
  const metrics = [
    { label: 'My schools', value: total, icon: 'school', change: ((total / 12 - 1) * 100).toFixed(1) },
    { label: 'Active subscriptions', value: active, icon: 'layers', change: ((active / 11 - 1) * 100).toFixed(1) },
    { label: 'License usage', value: `${total} / ${licenseCapacity}`, icon: 'laptop' },
    { label: period === 'this-month' ? 'Revenue this month' : 'Revenue for period', value: formatNpr(revenue.amount), icon: 'coins', change: revenue.change },
  ]

  return (
    <div className="metrics" aria-label="Partner metrics">
      {metrics.map(({ label, value, icon, change }) => (
        <section className="metric card" key={label}>
          <div className="metric-icon"><Icon name={icon} size={25} /></div>
          <div className="metric-body">
            <h2>{label}</h2>
            <div className="metric-values">
              <strong>{value}</strong>
              {change === undefined ? <span className="comparison usage"><strong>{(total / licenseCapacity * 100).toFixed(1)}%</strong>of licenses</span> : <span className="comparison"><strong><span aria-hidden="true">▲ </span>+{change}%</strong>{period !== 'this-month' && icon === 'coins' ? 'vs. prior period' : 'vs. last month'}</span>}
            </div>
          </div>
        </section>
      ))}
    </div>
  )
}

function SubscriptionStatus({ portfolio, total }) {
  const { active, expiring, suspended, pending } = portfolio
  const activeShare = active / total * 100
  const expiringEnd = (active + expiring) / total * 100
  const suspendedEnd = (active + expiring + suspended) / total * 100
  const ring = `conic-gradient(var(--orange) 0% ${activeShare}%, var(--amber) ${activeShare}% ${expiringEnd}%, var(--peach) ${expiringEnd}% ${suspendedEnd}%, #d1d4de ${suspendedEnd}% 100%)`
  const statuses = [
    { label: 'Active', count: active, color: 'var(--orange)' },
    { label: 'Expiring (≤ 30 days)', count: expiring, color: 'var(--amber)' },
    { label: 'Suspended', count: suspended, color: 'var(--peach)' },
  ]
  if (pending) statuses.push({ label: 'Pending', count: pending, color: '#d1d4de' })

  return (
    <section className="card panel" aria-labelledby="subscriptions-title">
      <div className="panel-heading"><h2 id="subscriptions-title">Subscription status</h2></div>
      <div className="status-content">
        <div className="donut" style={{ '--ring': ring }} aria-hidden="true"><div><strong>{active}</strong><span>Active</span></div></div>
        <dl className="status-legend">
          {statuses.map(({ label, count, color }) => <div key={label}><dt><i className="swatch" style={{ background: color }} />{label}</dt><dd>{count} ({(count / total * 100).toFixed(1)}%)</dd></div>)}
          <div className="status-total"><dt>Total subscriptions</dt><dd>{total}</dd></div>
        </dl>
      </div>
    </section>
  )
}

function SchoolTable({ schools }) {
  return (
    <div className="table-scroll">
      <table className="data-table" aria-label="Schools">
        <thead><tr><th scope="col">School name</th><th scope="col">Plan</th><th scope="col">Renewal</th><th scope="col">Status</th></tr></thead>
        <tbody>{schools.map(({ id, name, plan, renewal, status }) => (
          <tr key={id}><td>{name}</td><td>{plan}</td><td><time dateTime={renewal}>{formatDate(renewal)}</time></td><td><span className="badge" data-status={status}>{status.startsWith('Expiring') ? 'Expiring' : status}</span></td></tr>
        ))}</tbody>
      </table>
      {schools.length === 0 && <p className="empty-message">No schools match your search.</p>}
    </div>
  )
}

function Renewals({ schools }) {
  return (
    <section className="card panel" aria-labelledby="renewals-title">
      <div className="panel-heading"><h2 id="renewals-title">Upcoming renewals</h2><a className="text-link" href="#subscriptions" aria-label="View all upcoming renewals">View all</a></div>
      <ul className="renewal-list">{schools.map(getSubscription).map(({ id, name, renewal, plan, annualAmount }) => (
        <li key={id}>
          <time className="renewal-date" dateTime={renewal} aria-label={formatDate(renewal)}><strong>{renewal.slice(-2)}</strong><span>{formatMonth(renewal)}</span></time>
          <div className="renewal-school"><strong>{name}</strong><span>{plan} Plan</span></div><span className="renewal-amount">{formatNpr(annualAmount)}</span>
        </li>
      ))}</ul>
    </section>
  )
}

function LicenseNotice({ total, available }) {
  return <p className="license-notice"><Icon name="info" size={17} /><span>License capacity: {total} of {licenseCapacity} licenses in use. <strong>{available} {available === 1 ? 'license' : 'licenses'} available.</strong></span></p>
}

export function Overview({ schools, portfolio, revenue, period }) {
  return (
    <>
      <div className="page-heading">
      <div><h1>Reseller Dashboard</h1><p>Manage your school portfolio and subscriptions.</p></div>
      <a href="#onboard" className="primary-button"><Icon name="plus" size={19} />Onboard school</a>
    </div>
      <div className="overview">
        <Metrics total={schools.length} active={portfolio.active} revenue={revenue} period={period} />
        <div className="chart-panels"><RevenueChart months={revenue.months} /><SubscriptionStatus portfolio={portfolio} total={schools.length} /></div>
        <div className="detail-panels">
          <section className="card panel">
            <div className="panel-heading"><h2>My schools</h2><a className="text-link" href="#schools" aria-label="View all schools">View all</a></div>
            <SchoolTable schools={schools.slice(0, 5)} />
          </section>
          <Renewals schools={portfolio.upcoming.slice(0, 3)} />
        </div>
        <LicenseNotice total={schools.length} available={portfolio.available} />
      </div>
    </>
  )
}
