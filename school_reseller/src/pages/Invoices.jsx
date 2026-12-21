import React, { useState } from 'react'
import { Icon } from '../Icon'
import { FieldSelect, PortfolioDialog, PortfolioMetrics, SearchField, downloadCsv } from '../PortfolioControls'
import { WorkspaceAction, WorkspaceCard, WorkspaceFormDialog, WorkspaceHeading, WorkspaceStatus, WorkspaceTable, useWorkspaceData } from '../WorkspaceControls'
import { csvText, formatDate, formatNpr, portfolioDate } from '../portfolio'
import { invoiceSamples } from '../workspace-data'

const invoiceColumns = ['Invoice number', 'School', 'Issued', 'Due date', 'Amount', 'Status', 'Action']
const statusOptions = ['Paid', 'Pending', 'Overdue'].map((status) => [status, status])
const paymentChannels = ['Bank transfer', 'Cash / offline', 'Online payment']

export function Invoices({ schools }) {
  const [invoices, saveInvoices] = useWorkspaceData('invoices', invoiceSamples)
  const [search, setSearch] = useState('')
  const [status, setStatus] = useState('')
  const [dialog, setDialog] = useState(null)
  const [notice, setNotice] = useState('')
  const selected = invoices.find(({ id }) => id === dialog?.id)
  const query = search.trim().toLowerCase()
  const visible = invoices.filter((invoice) => (!status || invoice.status === status) && [invoice.id, invoice.school].some((value) => value.toLowerCase().includes(query)))
  const sum = (status) => formatNpr(invoices.filter((invoice) => !status || invoice.status === status).reduce((total, { amount }) => total + amount, 0))
  const metrics = [
    { title: 'Total invoiced', value: sum(), icon: 'coins', currency: true },
    { title: 'Payments received', value: sum('Paid'), icon: 'verified', currency: true },
    { title: 'Pending invoices', value: sum('Pending'), icon: 'invoice', currency: true },
    { title: 'Overdue amount', value: sum('Overdue'), icon: 'calendar', currency: true },
  ]

  function createInvoice({ school, issued, due, amount }) {
    const value = Number(amount)
    if (!Number.isFinite(value) || value <= 0) throw new Error('Enter an invoice amount greater than zero.')
    if (due < issued) throw new Error('The due date must be on or after the issue date.')
    const id = `INV-${crypto.randomUUID().slice(0, 8).toUpperCase()}`
    saveInvoices((current) => [{ id, school, issued, due, amount: value, status: due < portfolioDate ? 'Overdue' : 'Pending' }, ...current])
    setSearch('')
    setStatus('')
    setNotice(`Invoice ${id} saved.`)
  }

  function recordPayment({ channel, paidOn }) {
    if (paidOn < selected.issued) throw new Error('The payment date must be on or after the invoice date.')
    saveInvoices((current) => {
      if (current.some((invoice) => invoice.id === selected.id && invoice.status === 'Paid')) throw new Error('A payment was already recorded for this invoice.')
      return current.map((invoice) => invoice.id === selected.id ? { ...invoice, status: 'Paid', channel, paidOn } : invoice)
    })
    setNotice(`Payment for ${selected.id} recorded.`)
  }

  function exportInvoices() {
    const columns = invoiceColumns.slice(0, -1)
    downloadCsv('invoices.csv', csvText([columns, ...visible.map(({ id, school, issued, due, amount, status }) => [id, school, issued, due, amount, status])]))
  }

  return (
    <div className="portfolio-page workspace-page">
      <WorkspaceHeading title="Invoices & Payments" description="Manage school billing and record commercial payments.">
        <WorkspaceAction icon="plus" onClick={() => setDialog({ type: 'create' })}>Create invoice</WorkspaceAction>
      </WorkspaceHeading>
      <PortfolioMetrics cards={metrics} label="Invoice totals" />
      <div className="workspace-toolbar">
        <SearchField value={search} onChange={setSearch} placeholder="Search invoice or school" />
        <FieldSelect label="Status" value={status} onChange={setStatus} options={statusOptions} emptyLabel="All statuses" />
        <button type="button" className="secondary-button toolbar-action" disabled={!visible.length} onClick={exportInvoices}><Icon name="download" size={17} />Export invoices</button>
      </div>
      <WorkspaceTable label="Invoices" columns={invoiceColumns} rows={visible.map((invoice) => ({ id: invoice.id, cells: [
        invoice.id, invoice.school, formatDate(invoice.issued), formatDate(invoice.due), formatNpr(invoice.amount), <WorkspaceStatus status={invoice.status} />,
        <button className="renew-button" type="button" onClick={() => setDialog({ type: invoice.status === 'Paid' ? 'receipt' : 'payment', id: invoice.id })}>{invoice.status === 'Paid' ? 'View receipt' : 'Record payment'}</button>,
      ] }))} />
      <p className="workspace-caption">Showing {visible.length} of {invoices.length} invoices</p>
      <WorkspaceCard title="Payment channels">
        <div className="workspace-grid workspace-grid-three">{paymentChannels.map((channel, index) => <div key={channel} className="workspace-channel"><div className="metric-icon"><Icon name={['invoice', 'coins', 'tag'][index]} size={22} /></div><div><strong>{channel}</strong><p>{index === 2 ? 'Provider setup required' : 'Available for manual recording'}</p></div></div>)}</div>
      </WorkspaceCard>
      <p className="visually-hidden" role="status">{notice}</p>
      {dialog?.type === 'create' && <WorkspaceFormDialog title="Create invoice" note="Save a local billing record for a partner school." fields={[
        { name: 'school', label: 'School', options: schools.map(({ name }) => name), required: true },
        { name: 'issued', label: 'Issue date', type: 'date', value: portfolioDate, required: true },
        { name: 'due', label: 'Due date', type: 'date', required: true },
        { name: 'amount', label: 'Amount (NPR)', type: 'number', min: '.01', step: '.01', required: true },
      ]} submitLabel="Save invoice" onClose={() => setDialog(null)} onSave={createInvoice} />}
      {dialog?.type === 'payment' && selected && <WorkspaceFormDialog title="Record payment" note={`${selected.id} · ${formatNpr(selected.amount)}. This records a payment locally.`} fields={[
        { name: 'channel', label: 'Payment channel', options: paymentChannels, required: true },
        { name: 'paidOn', label: 'Payment date', type: 'date', value: portfolioDate, required: true },
      ]} submitLabel="Save payment record" onClose={() => setDialog(null)} onSave={recordPayment} />}
      {dialog?.type === 'receipt' && selected && <PortfolioDialog title={`Receipt · ${selected.id}`} onClose={() => setDialog(null)}>
        <dl className="portfolio-details"><div><dt>School</dt><dd>{selected.school}</dd></div><div><dt>Amount received</dt><dd>{formatNpr(selected.amount)}</dd></div><div><dt>Payment channel</dt><dd>{selected.channel ?? '—'}</dd></div><div><dt>Payment date</dt><dd>{selected.paidOn ? formatDate(selected.paidOn) : '—'}</dd></div></dl>
      </PortfolioDialog>}
    </div>
  )
}
