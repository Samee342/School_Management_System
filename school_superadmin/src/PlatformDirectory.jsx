import React from 'react'
import { ReceiptText } from 'lucide-react'
import { AdminDirectory, AdminHeading, AdminMetrics, number } from './AdminUI'

export const act = (label, onClick) => <button className="secondary-button admin-small" type="button" onClick={onClick}>{label}</button>
export const metric = (label, value, icon = ReceiptText) => ({ label, value: typeof value === 'number' ? number(value) : value, icon })
export const statuses = (options, key = 'status') => ({ key, label: 'statuses', options })

export function PlatformDirectory({ id, page, children }) {
  return <div className="admin-page">
    <AdminHeading title={page.title} description={page.description} action={page.action} onAction={page.add} />
    <AdminMetrics items={page.metrics} />
    <AdminDirectory label={page.title} rows={page.rows} columns={page.columns} filters={page.filters} actions={page.actions} placeholder={page.placeholder} searchBy={page.searchBy} filename={'hive-' + id} />
    {children}
    {page.note && <p className="admin-note">{page.note}</p>}
  </div>
}
