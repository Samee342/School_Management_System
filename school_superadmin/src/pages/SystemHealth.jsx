import React, { useState } from 'react'
import { Activity, CheckCircle2, Globe, Layers } from 'lucide-react'
import { AdminCard, AdminDetails, AdminMetrics, AdminTable, Status, column, statusColumn } from '../AdminUI'
import { metric } from '../PlatformDirectory'

export function SystemHealth({ db }) {
  const [refreshed, setRefreshed] = useState('')
  const pending = db.domains.filter(({ dns }) => dns === 'Pending').length
  const services = [
    ['Django API', 'Healthy', '98 ms', '99.95%', 'Application server'], ['PostgreSQL', 'Healthy', '12 ms', '99.99%', 'Primary database'],
    ['Redis', 'Healthy', '3 ms', '99.99%', 'Cache and broker'], ['Celery workers', 'Healthy', '6 queued', '4 / 4', 'Background tasks'],
    ['File storage', 'Healthy', '45 ms', '99.98%', 'Private object storage'], ['TLS certificates', pending ? 'Warning' : 'Healthy', `${pending} pending`, `${db.domains.length - pending} verified`, 'Domain verification'],
  ].map(([id, status, response, availability, description]) => ({ id, status, response, availability, description }))
  return <div className="admin-page">
    <header className="page-heading admin-heading"><div><h1>System Health</h1><p>Review sample service availability, infrastructure, and tenant provisioning metrics.</p></div><button className="secondary-button" type="button" onClick={() => setRefreshed(new Date().toLocaleTimeString())}>Refresh health</button></header>
    <AdminMetrics items={[metric('Overall status', 'Healthy', CheckCircle2), metric('API p95 latency', '98 ms', Activity), metric('Worker queue', '6 tasks', Layers), metric('Pending domains', pending, Globe)]} />
    <AdminCard heading="Service status" action={refreshed && <span className="admin-caption" role="status">Refreshed {refreshed}</span>}><AdminTable label="Service status" rows={services} columns={[column('Service', 'id'), statusColumn(), column('Response / queue', 'response'), column('Availability', 'availability'), column('Description', 'description')]} /></AdminCard>
    <div className="admin-grid two"><AdminCard heading="Infrastructure utilization">{[['CPU usage', 38], ['Memory usage', 58], ['Database storage', 46], ['Object storage', 32]].map(([label, value]) => <div className="platform-utilization" key={label}><span>{label}</span><strong>{value}%</strong><progress className="admin-progress" aria-label={label} max="100" value={value} /></div>)}</AdminCard>
      <AdminCard heading="Backup & recovery"><AdminDetails items={[[ 'Last backup', 'Today, 02:00'], ['Backup status', <Status value="Success" />], ['Restore test', 'Scheduled']]} /><p className="admin-note">System health and backup metrics are simulated.</p></AdminCard></div>
  </div>
}
