import React from 'react'
import { Icon } from '../Icon'
import { RevenueChart } from '../RevenueChart'
import { PortfolioMetrics, downloadCsv } from '../PortfolioControls'
import { WorkspaceCard, WorkspaceHeading, WorkspaceTable } from '../WorkspaceControls'
import { csvText, formatDate, formatNpr } from '../portfolio'
import { earningEntries } from '../workspace-data'

export function Earnings({ revenue }) {
  const { collections, cost, amount, months } = revenue
  const margin = collections ? amount / collections * 100 : 0
  const cards = [
    { title: 'School collections', value: formatNpr(collections), icon: 'coins', currency: true },
    { title: 'Wholesale cost', value: formatNpr(cost), icon: 'invoice', currency: true },
    { title: 'Gross margin', value: formatNpr(amount), icon: 'chart', currency: true },
    { title: 'Gross margin rate', value: `${margin.toFixed(1)}%`, icon: 'tag' },
  ]

  function exportReport() {
    const rows = months.map(({ month, collections, cost }) => [month, collections, cost, collections - cost])
    downloadCsv('earnings-report.csv', csvText([['Month', 'Collections (NPR)', 'Wholesale cost (NPR)', 'Gross margin (NPR)'], ...rows]))
  }

  return (
    <div className="portfolio-page workspace-page">
      <WorkspaceHeading title="Earnings" description="Monitor school collections, wholesale cost, and gross margin."><button className="secondary-button" type="button" onClick={exportReport}><Icon name="download" size={17} />Export report</button></WorkspaceHeading>
      <PortfolioMetrics cards={cards} label="Earnings totals" />
      <div className="workspace-grid workspace-grid-split">
        <RevenueChart months={months} title="Revenue & wholesale trend" />
        <WorkspaceCard title="Margin for selected period">
          <div className="workspace-margin"><p className="workspace-caption">School collections</p><strong>{formatNpr(collections)}</strong><progress className="license-progress" value={Math.max(0, Math.min(margin, 100))} max="100" aria-label="Gross margin rate" /></div>
          <dl className="workspace-lines"><div><dt>Gross margin</dt><dd>{formatNpr(amount)}</dd></div><div><dt>Wholesale cost</dt><dd>{formatNpr(cost)}</dd></div></dl>
          <p className="workspace-caption">Amounts exclude taxes and operating expenses.</p>
        </WorkspaceCard>
      </div>
      <WorkspaceCard title="Recent earnings entries">
        <WorkspaceTable label="Earnings entries" columns={['Date', 'School', 'Type', 'Revenue', 'Wholesale', 'Gross margin']} rows={earningEntries.map(({ date, school, type, collections, cost }) => ({ id: `${date}-${school}`, cells: [formatDate(date), school, type, formatNpr(collections), formatNpr(cost), formatNpr(collections - cost)] }))} />
      </WorkspaceCard>
    </div>
  )
}
