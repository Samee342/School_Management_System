import React, { useEffect, useRef } from 'react'
import { Icon } from './Icon'
import { plans, schoolStatuses } from './portfolio'

export const planOptions = Object.keys(plans).map((plan) => [plan, plan])
export const statusOptions = Object.entries(schoolStatuses)

export function PortfolioMetrics({ cards, label }) {
  return (
    <div className="metrics portfolio-metrics" data-count={cards.length} aria-label={label}>
      {cards.map(({ title, value, icon, detail, context, positive, currency }) => (
        <section className="metric card" key={title}>
          <div className="metric-icon"><Icon name={icon} size={26} /></div>
          <div className="metric-body">
            <h2>{title}</h2>
            <div className="metric-values"><strong className={currency ? 'metric-currency' : undefined}>{value}</strong>
              {detail && <span className={`comparison${positive ? '' : ' usage'}`}><strong>{detail}</strong>{context}</span>}
            </div>
          </div>
        </section>
      ))}
    </div>
  )
}

export function FieldSelect({ label, value, onChange, options, emptyLabel }) {
  return (
    <label className="portfolio-filter">
      <span>{label}</span>
      <select className="portfolio-input" value={value} onChange={(event) => onChange(event.target.value)}>
        <option value="">{emptyLabel}</option>
        {options.map(([id, name]) => <option key={id} value={id}>{name}</option>)}
      </select>
    </label>
  )
}

export function SearchField({ value, onChange, placeholder }) {
  return (
    <label className="portfolio-search">
      <Icon name="search" size={17} />
      <input className="portfolio-input" type="search" aria-label={placeholder} placeholder={placeholder} value={value} onChange={(event) => onChange(event.target.value)} />
    </label>
  )
}

export function StatusBadge({ status, short = false }) {
  const expiring = status.startsWith('Expiring')
  return <span className="portfolio-badge" data-status={expiring ? 'Expiring' : status}>{expiring && short ? 'Expiring' : schoolStatuses[status]}</span>
}

export function paginate(items, page, size) {
  const totalPages = Math.max(1, Math.ceil(items.length / size))
  const current = Math.min(page, totalPages)
  const offset = (current - 1) * size
  return { current, totalPages, offset, rows: items.slice(offset, offset + size) }
}

export function Pagination({ pagination, count, noun, onPageChange, children }) {
  const { current, totalPages, offset, rows } = pagination
  return (
    <div className="portfolio-pagination">
      <p aria-live="polite">{count ? `Showing ${offset + 1}–${offset + rows.length} of ${count} ${noun}` : `Showing 0 ${noun}`}</p>
      <div className="pagination-actions">
        <nav aria-label={`${noun} pages`}>
          <button className="pagination-button" type="button" aria-label="Previous page" disabled={current === 1} onClick={() => onPageChange(current - 1)}><Icon name="left" size={16} /></button>
          {Array.from({ length: totalPages }, (_, index) => index + 1).map((page) => <button className="pagination-button" key={page} type="button" aria-label={`Page ${page}`} aria-current={current === page ? 'page' : undefined} onClick={() => onPageChange(page)}>{page}</button>)}
          <button className="pagination-button" type="button" aria-label="Next page" disabled={current === totalPages} onClick={() => onPageChange(current + 1)}><Icon name="right" size={16} /></button>
        </nav>
        {children}
      </div>
    </div>
  )
}

export function PortfolioDialog({ title, onClose, children }) {
  const dialog = useRef(null)
  useEffect(() => { dialog.current.showModal() }, [])

  return (
    <dialog ref={dialog} className="portfolio-dialog" aria-labelledby="portfolio-dialog-title" onClose={onClose}>
      <header><h2 id="portfolio-dialog-title">{title}</h2><button type="button" className="icon-button" aria-label="Close" onClick={() => dialog.current.close()}><Icon name="close" /></button></header>
      {children}
    </dialog>
  )
}

export function downloadCsv(filename, text) {
  const url = URL.createObjectURL(new Blob(['\uFEFF', text], { type: 'text/csv;charset=utf-8' }))
  const link = document.createElement('a')
  link.href = url
  link.download = filename
  link.click()
  window.setTimeout(() => URL.revokeObjectURL(url), 1000)
}
