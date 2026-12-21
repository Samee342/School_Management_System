import React from 'react'
import { formatNpr } from './portfolio'

const chartMax = 500000
const chartSteps = Array.from({ length: 11 }, (_, index) => chartMax - index * 50000)

export function RevenueChart({ months, title = 'Partner revenue' }) {
  return (
    <section className="card panel revenue-panel" aria-labelledby="revenue-title">
      <div className="panel-heading">
        <h2 id="revenue-title">{title}</h2>
        <div className="revenue-legend"><span><i className="swatch collections" />Collections (from schools)</span><span><i className="swatch cost" />Wholesale cost (to vendor)</span></div>
      </div>
      <div className="chart">
        <div className="chart-scale" aria-hidden="true">{chartSteps.map((amount) => <span key={amount}>{formatNpr(amount)}</span>)}</div>
        <div className="chart-plot" style={{ '--month-count': months.length }}>
          <div className="chart-grid" aria-hidden="true">{chartSteps.map((amount) => <i key={amount} />)}</div>
          {months.map(({ month, collections, cost }) => (
            <div className="chart-month" key={month} tabIndex={0} aria-label={`${month}. Collections ${formatNpr(collections)}. Wholesale cost ${formatNpr(cost)}.`}>
              <div className="month-bars" aria-hidden="true">
                <i className="bar collections" style={{ height: `${collections / chartMax * 100}%` }} />
                <i className="bar cost" style={{ height: `${cost / chartMax * 100}%` }} />
              </div>
              <span className="month-label" aria-hidden="true">{month}</span>
              <span className="chart-tooltip" aria-hidden="true"><strong>{month}</strong>Collections {formatNpr(collections)}<br />Wholesale cost {formatNpr(cost)}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
