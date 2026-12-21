import React, { useState } from 'react'
import { CalendarCheck, Coins } from 'lucide-react'
import { AdminCard, AdminDetails, AdminDirectory, AdminHeading, AdminMetrics, AdminTable, column, date, money } from '../AdminUI'
import { byId, feeHeads, invoiceStatus, recordPayment, snapshotDate, sum } from '../school-model'
import { schoolSections } from '../school-sections'
import { SchoolTabs, action, editSchoolRecord, invoiceColumns, metric } from '../SchoolRecords'

export function FeesAndFinance({ db, commit, showDialog }) {
  const [tab, setTab] = useState('Invoices')
  const total = sum(db.invoices, ({ amount }) => amount)
  const paid = sum(db.invoices, ({ paid }) => paid)
  const today = snapshotDate(db.year)
  const studentName = (id) => byId(db.students, id)?.name ?? id
  const openPayment = (invoice) => showDialog({ title: 'Record fee payment', note: `Balance for ${studentName(invoice.student)} · ${money(invoice.amount - invoice.paid)}`, fields: [{ name: 'amount', label: 'Payment (NPR)', type: 'number', min: .01, max: invoice.amount - invoice.paid, step: '.01', value: invoice.amount - invoice.paid }, { name: 'method', label: 'Method', options: ['Cash', 'Bank transfer', 'Offline payment'], value: 'Cash' }, { name: 'date', label: 'Payment date', type: 'date', value: today }], submit: 'Save payment record', save: (values) => commit((current) => recordPayment(current, invoice.id, values)) })
  const receipt = (row, paid) => showDialog({ title: paid ? 'Payment receipt' : 'Invoice details', content: <AdminDetails items={[[ 'Reference', row.id], ['Student', studentName(row.student)], ['Amount', money(row.amount)], [paid ? 'Method' : 'Fee head', paid ? row.method : row.head], ['Date', date(row.date)]]} /> })
  return <div className="admin-page"><AdminHeading title="Fees & Finance" description={schoolSections.invoices.description} action="Create invoice" onAction={() => editSchoolRecord('invoices', db, showDialog, commit)} />
    <AdminMetrics items={[metric('Total billed', money(total), Coins), metric('Collected', money(paid), CalendarCheck), metric('Outstanding', money(total - paid), Coins), metric('Invoices', db.invoices.length)]} />
    <SchoolTabs choices={['Invoices', 'Payments & receipts', 'Fee structure']} current={tab} onChange={setTab} />
    {tab === 'Invoices' && <AdminDirectory key={tab} label="Invoices" rows={db.invoices} columns={invoiceColumns(db)} filters={[{ key: 'status', label: 'statuses', value: (row) => invoiceStatus(row, today), options: ['Paid', 'Partial', 'Pending', 'Overdue'] }]} filename="school-invoices" actions={(row) => <>{action('View', () => receipt(row, false))}{row.paid < row.amount && action('Record payment', () => openPayment(row))}</>} />}
    {tab === 'Payments & receipts' && <AdminDirectory key={tab} label="Payments and receipts" rows={db.payments} columns={[column('Receipt', 'id'), column('Student', ({ student }) => studentName(student)), column('Invoice', 'invoice'), column('Method', 'method'), column('Amount', 'amount', money), column('Date', 'date', date)]} filename="school-receipts" actions={(row) => action('Receipt', () => receipt(row, true))} />}
    {tab === 'Fee structure' && <AdminCard heading="Fee heads and schedules"><AdminTable label="Fee structure" rows={feeHeads.map(([id, frequency, amount]) => ({ id, frequency, amount }))} columns={[column('Fee head', 'id'), column('Billing frequency', 'frequency'), column('Sample amount', 'amount', money)]} /></AdminCard>}
  </div>
}
