import React, { useState } from 'react'
import { Icon } from '../Icon'
import { FieldSelect, Pagination, PortfolioDialog, PortfolioMetrics, SearchField, StatusBadge, paginate, planOptions, statusOptions } from '../PortfolioControls'
import { formatDate, formatNumber, getActiveComparison, getSubscription } from '../portfolio'

const initialFilters = { query: '', plan: '', status: '' }

function SchoolDetails({ school, close }) {
  const { subscriptionId } = getSubscription(school)
  const items = [
    ['Legal name', school.legalName], ['School code', school.code], ['Location', school.address ?? school.location],
    ['School email', school.email], ['Phone', school.phone], ['Admin contact', school.adminName],
    ['Admin email', school.adminEmail], ['Domain', school.domain], ['Plan', school.plan],
    ['Renewal date', formatDate(school.renewal)],
  ]

  return (
    <PortfolioDialog title={school.name} onClose={close}>
      <StatusBadge status={school.status} />
      <dl className="portfolio-details">{items.filter(([, value]) => value).map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
      <div className="form-actions"><button className="secondary-button" type="button" onClick={close}>Close</button><a className="primary-button" href={`#subscriptions?school=${encodeURIComponent(subscriptionId)}`} onClick={close}>View subscription</a></div>
    </PortfolioDialog>
  )
}

export function MySchools({ schools, portfolio, period }) {
  const [filters, setFilters] = useState(initialFilters)
  const [page, setPage] = useState(1)
  const [selectedId, setSelectedId] = useState('')
  const selected = schools.find(({ id }) => id === selectedId)
  const query = filters.query.trim().toLowerCase()
  const filtered = schools.filter(({ name, domain, plan, status }) => (
    (!filters.plan || plan === filters.plan) && (!filters.status || status === filters.status)
    && [name, domain].some((value) => value?.toLowerCase().includes(query))
  ))
  const pagination = paginate(filtered, page, 5)
  const metrics = [
    { title: 'Total schools', value: schools.length, icon: 'school' },
    { title: 'Active schools', value: portfolio.active, icon: 'layers', ...getActiveComparison(portfolio.active, period) },
    { title: 'Expiring (≤ 30 days)', value: portfolio.expiring, icon: 'calendar' },
    { title: 'Suspended', value: portfolio.suspended, icon: 'pause' },
  ]

  function updateFilter(name, value) {
    setFilters((current) => ({ ...current, [name]: value }))
    setPage(1)
  }

  return (
    <div className="portfolio-page schools-page">
      <header className="page-heading">
        <div><h1>My Schools</h1><p>Manage all onboarded schools, their plans, licenses, and renewal status.</p></div>
        <a className="primary-button" href="#onboard"><Icon name="plus" />Onboard school</a>
      </header>
      <PortfolioMetrics cards={metrics} label="School totals" />
      <form className="portfolio-filters school-filters" role="search" aria-label="Filter schools" onSubmit={(event) => event.preventDefault()}>
        <SearchField value={filters.query} placeholder="Search schools by name or domain" onChange={(value) => updateFilter('query', value)} />
        <FieldSelect label="Plan" value={filters.plan} onChange={(value) => updateFilter('plan', value)} options={planOptions} emptyLabel="All plans" />
        <FieldSelect label="Status" value={filters.status} onChange={(value) => updateFilter('status', value)} options={statusOptions} emptyLabel="All statuses" />
        <button className="secondary-button" type="button" onClick={() => { setFilters(initialFilters); setPage(1) }}><Icon name="reset" size={17} />Reset</button>
      </form>
      <div className="card portfolio-table-wrap table-scroll" tabIndex={0} role="region" aria-label="Schools table">
        <table className="portfolio-table" aria-label="My schools">
          <thead><tr><th scope="col">School</th><th scope="col">Verified school domain</th><th scope="col">Plan</th><th scope="col">License usage</th><th scope="col">Renewal date</th><th scope="col">Status</th><th scope="col">Actions</th></tr></thead>
          <tbody>
            {pagination.rows.map((school) => (
              <tr key={school.id}>
                <th scope="row"><div className="school-identity">
                  <span className="school-initials" aria-hidden="true">{school.name.split(/\s+/).slice(0, 2).map((word) => word[0]).join('')}</span>
                  <span><strong>{school.name}</strong>{school.location && <small>{school.location}</small>}</span>
                </div></th>
                <td>{school.domain ? <span className="school-domain">{school.domainVerified && <Icon name="verified" size={17} />}<span>{school.domain}{!school.domainVerified && <small>Unverified</small>}</span></span> : <span className="table-muted">—</span>}</td>
                <td>{school.plan}</td>
                <td>{school.seats ? `${formatNumber(school.students ?? 0)} / ${formatNumber(school.seats)}` : '—'}</td>
                <td><time dateTime={school.renewal}>{formatDate(school.renewal)}</time></td>
                <td><StatusBadge status={school.status} short /></td>
                <td><button className="secondary-button school-row-action" type="button" aria-haspopup="dialog" aria-label={`View ${school.name} details`} onClick={() => setSelectedId(school.id)}><Icon name="more" size={17} /></button></td>
              </tr>
            ))}
            {filtered.length === 0 && <tr><td colSpan={7} className="portfolio-empty">No schools match your filters.</td></tr>}
          </tbody>
        </table>
      </div>
      <Pagination pagination={pagination} count={filtered.length} noun="schools" onPageChange={setPage} />
      {selected && <SchoolDetails school={selected} close={() => setSelectedId('')} />}
    </div>
  )
}
