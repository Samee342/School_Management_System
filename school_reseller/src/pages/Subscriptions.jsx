import React, { useState } from 'react'
import { Icon } from '../Icon'
import { FieldSelect, Pagination, PortfolioDialog, PortfolioMetrics, SearchField, StatusBadge, downloadCsv, paginate, planOptions, statusOptions } from '../PortfolioControls'
import { formatDate, formatNpr, getActiveComparison, getRenewalAmount, getRenewalDates, getSubscription, portfolioDate, subscriptionCsv } from '../portfolio'

const cycleOptions = [['Annual', 'Annual'], ['Monthly', 'Monthly']]
const deadlineOptions = [['30', 'Next 30 days'], ['90', 'Next 90 days'], ['past', 'Past due']]

function matchesDeadline(renewal, deadline) {
  if (!deadline) return true
  const days = (new Date(renewal) - new Date(portfolioDate)) / 86400000
  return deadline === 'past' ? days < 0 : days >= 0 && days <= Number(deadline)
}

function RenewalDialog({ school, onRenew, onClose }) {
  const [error, setError] = useState('')
  const { renewal } = getRenewalDates(school)
  const pending = school.status === 'Pending'

  function save() {
    try {
      onRenew(school)
      onClose()
    } catch (failure) {
      setError(failure.message)
    }
  }

  return (
    <PortfolioDialog title={pending ? 'Activate subscription' : 'Renew subscription'} onClose={onClose}>
      <p className="portfolio-dialog-note">{school.name} · {school.subscriptionId}</p>
      <dl className="portfolio-details">
        <div><dt>Plan</dt><dd>{school.plan}</dd></div>
        <div><dt>Billing cycle</dt><dd>{school.billingCycle}</dd></div>
        <div><dt>Annual amount</dt><dd>{formatNpr(school.annualAmount)}</dd></div>
        <div><dt>{pending ? 'Renewal deadline' : 'New renewal deadline'}</dt><dd>{formatDate(renewal)}</dd></div>
      </dl>
      <p className="portfolio-dialog-note">Changes are saved in this browser.</p>
      {error && <p className="form-error" role="alert">{error}</p>}
      <div className="form-actions"><button className="secondary-button" type="button" onClick={onClose}>Cancel</button><button className="primary-button" type="button" onClick={save}>{pending ? 'Activate subscription' : 'Save renewal'}</button></div>
    </PortfolioDialog>
  )
}

export function Subscriptions({ schools, portfolio, period, initialQuery = '', onRenew }) {
  const [filters, setFilters] = useState({ query: initialQuery, plan: '', cycle: '', status: '', deadline: '' })
  const [page, setPage] = useState(1)
  const [pageSize, setPageSize] = useState(8)
  const [selectedId, setSelectedId] = useState('')
  const subscriptions = schools.map(getSubscription)
  const selected = subscriptions.find(({ id }) => id === selectedId)
  const query = filters.query.trim().toLowerCase()
  const filtered = subscriptions.filter(({ name, subscriptionId, plan, billingCycle, status, renewal }) => (
    (!filters.plan || filters.plan === plan) && (!filters.cycle || filters.cycle === billingCycle)
    && (!filters.status || filters.status === status) && matchesDeadline(renewal, filters.deadline)
    && [name, subscriptionId].some((value) => value.toLowerCase().includes(query))
  ))
  const pagination = paginate(filtered, page, pageSize)
  const statusTabs = [
    ['', 'All', subscriptions.length], ['Active', 'Active', portfolio.active],
    ['Expiring (≤ 30 days)', 'Expiring soon', portfolio.expiring], ['Suspended', 'Suspended', portfolio.suspended],
  ]
  if (portfolio.pending) statusTabs.push(['Pending', 'Pending', portfolio.pending])

  const metrics = [
    { title: 'Total subscriptions', value: subscriptions.length, icon: 'layers' },
    { title: 'Active', value: portfolio.active, icon: 'play', ...getActiveComparison(portfolio.active, period) },
    { title: 'Expiring soon (≤ 30 days)', value: portfolio.expiring, icon: 'calendar', detail: `${(portfolio.expiring / subscriptions.length * 100).toFixed(1)}%`, context: 'of total' },
    { title: 'Renewal due amount', value: formatNpr(getRenewalAmount(schools, period)), icon: 'coins', currency: true },
  ]

  function updateFilter(name, value) {
    setFilters((current) => ({ ...current, [name]: value }))
    setPage(1)
  }

  return (
    <div className="portfolio-page subscriptions-page">
      <header className="page-heading"><div><h1>Subscriptions</h1><p>Manage school subscriptions, track renewal status, and take action before they expire.</p></div></header>
      <div className="subscription-tabs" role="group" aria-label="Filter by subscription status">
        {statusTabs.map(([value, label, count]) => <button type="button" key={value} className="secondary-button" aria-pressed={filters.status === value} onClick={() => updateFilter('status', value)}>{label} ({count})</button>)}
      </div>
      <PortfolioMetrics cards={metrics} label="Subscription totals" />
      <form className="portfolio-filters subscription-filters" role="search" aria-label="Filter subscriptions" onSubmit={(event) => event.preventDefault()}>
        <SearchField value={filters.query} placeholder="Search school or subscription ID" onChange={(value) => updateFilter('query', value)} />
        <FieldSelect label="Plan" value={filters.plan} onChange={(value) => updateFilter('plan', value)} options={planOptions} emptyLabel="All plans" />
        <FieldSelect label="Billing cycle" value={filters.cycle} onChange={(value) => updateFilter('cycle', value)} options={cycleOptions} emptyLabel="All cycles" />
        <FieldSelect label="Status" value={filters.status} onChange={(value) => updateFilter('status', value)} options={statusOptions} emptyLabel="All statuses" />
        <FieldSelect label="Renewal deadline" value={filters.deadline} onChange={(value) => updateFilter('deadline', value)} options={deadlineOptions} emptyLabel="All dates" />
        <button className="secondary-button" type="button" disabled={!filtered.length} onClick={() => downloadCsv('subscriptions.csv', subscriptionCsv(filtered))}><Icon name="download" size={17} />Export</button>
      </form>
      <div className="card portfolio-table-wrap table-scroll" tabIndex={0} role="region" aria-label="Subscriptions table">
        <table className="portfolio-table" aria-label="Subscriptions">
          <thead><tr><th scope="col">School</th><th scope="col">Subscription ID</th><th scope="col">Plan</th><th scope="col">Billing cycle</th><th scope="col">Start date</th><th scope="col">Renewal deadline</th><th scope="col">Annual amount (NPR)</th><th scope="col">Status</th><th scope="col">Action</th></tr></thead>
          <tbody>
            {pagination.rows.map((school) => (
              <tr key={school.id}>
                <th scope="row"><strong>{school.name}</strong>{school.location && <small>{school.location}</small>}</th>
                <td>{school.subscriptionId}</td><td>{school.plan}</td><td>{school.billingCycle}</td>
                <td><time dateTime={school.start}>{formatDate(school.start)}</time></td>
                <td><time className="portfolio-badge renewal-date-badge" data-status={school.status.startsWith('Expiring') ? 'Suspended' : school.status} dateTime={school.renewal}>{formatDate(school.renewal)}</time></td>
                <td>{formatNpr(school.annualAmount)}</td><td><StatusBadge status={school.status} /></td>
                <td><button className="renew-button" type="button" aria-haspopup="dialog" aria-label={`${school.status === 'Pending' ? 'Activate' : 'Renew'} ${school.name}`} onClick={() => setSelectedId(school.id)}>{school.status === 'Pending' ? 'Activate' : 'Renew'}</button></td>
              </tr>
            ))}
            {filtered.length === 0 && <tr><td colSpan={9} className="portfolio-empty">No subscriptions match your filters.</td></tr>}
          </tbody>
        </table>
      </div>
      <Pagination pagination={pagination} count={filtered.length} noun="subscriptions" onPageChange={setPage}>
        <select className="portfolio-input page-size" aria-label="Subscriptions per page" value={pageSize} onChange={(event) => { setPageSize(Number(event.target.value)); setPage(1) }}><option value="8">8 per page</option><option value="15">15 per page</option><option value="25">25 per page</option></select>
      </Pagination>
      {selected && <RenewalDialog school={selected} onClose={() => setSelectedId('')} onRenew={onRenew} />}
    </div>
  )
}
