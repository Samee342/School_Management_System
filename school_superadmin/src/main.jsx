import React, { useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import {
  Activity, BarChart3, Bell, CalendarDays, Globe, Headset, Hexagon, House, Landmark,
  Layers, ReceiptText, Settings, Tag, UserRound, UsersRound,
} from 'lucide-react'
import { AdminDialog, AdminShell, useAdminStore } from './AdminUI'
import { PlatformPage } from './PlatformPages'
import { formatMonth, revenue } from './dashboard-data'
import { seedPlatform } from './platform-model'
import './styles.css'
import './platform-workspace.css'

const link = (id, label, icon) => ({ id, label, icon })
const groups = [{ links: [
  link('overview', 'Overview', House), link('schools', 'Schools', Landmark),
  link('resellers', 'Resellers', UsersRound), link('subscriptions', 'Subscriptions', Layers),
  link('plans', 'Plans & Pricing', Tag), link('domains', 'Domains', Globe),
  link('users', 'User Management', UserRound), link('revenue', 'Revenue', BarChart3),
  link('health', 'System Health', Activity), link('audit', 'Audit Logs', ReceiptText),
  link('support', 'Support', Headset), link('settings', 'Settings', Settings),
] }]

function chartPoints(period) {
  if (period === 'month') return [325000, 370000, 415000, 465000].map((a, index) => ({ label: `Week ${index + 1}`, a, b: [290000, 330000, 365000, 420000][index] }))
  return (period === 'quarter' ? revenue.slice(-3) : revenue).map(({ month, billed, collected }) => ({ label: formatMonth(`${month}-01`), a: billed, b: collected }))
}

function Toolbar({ period, setPeriod, db }) {
  const pending = db.domains.filter(({ dns }) => dns === 'Pending').length
  const tickets = db.tickets.filter(({ status }) => status !== 'Resolved').length
  const messages = [[`${pending} domains awaiting verification`, '#domains'], ...(db.config.renewalReminders ? [['Upcoming school renewals', '#subscriptions']] : []), [`${tickets} open support requests`, '#support']]
  const close = (event) => { event.currentTarget.closest('details').open = false }

  return <div className="topbar-actions">
    <label className="date-control"><span className="date-caption">Period</span><select className="date-button platform-period" aria-label="Period" value={period} onChange={(event) => setPeriod(event.target.value)}><option value="month">This month</option><option value="quarter">This quarter</option><option value="year">This year</option></select></label>
    <details className="popover notifications" name="platform-menus"><summary className="icon-button" aria-label="Notifications"><Bell size={20} aria-hidden="true" />{Boolean(pending || tickets) && <span className="notification-dot" />}</summary><div className="popover-panel notification-panel"><strong>Platform notifications</strong><ul>{messages.map(([label, href]) => <li key={href}><a href={href} onClick={close}>{label}</a></li>)}</ul></div></details>
    <span className="topbar-divider" /><details className="popover account" name="platform-menus"><summary className="account-button"><span className="avatar" aria-hidden="true">SA</span><span className="account-name">Super Admin</span></summary><div className="popover-panel"><a href="#settings" onClick={close}>Platform Settings</a></div></details>
  </div>
}

function App() {
  const [db, commit] = useAdminStore('hive-superadmin.workspace', seedPlatform)
  const [period, setPeriod] = useState('month')
  const [dialog, showDialog] = useState(null)
  const [notice, notify] = useState('')
  const points = chartPoints(period)

  useEffect(() => {
    if (!notice) return
    const timer = window.setTimeout(() => notify(''), 3600)
    return () => window.clearTimeout(timer)
  }, [notice])

  return <>
    <AdminShell groups={groups} brand={db.config.name} subtitle="Platform administration" breadcrumb="Platform" logo={<span className="brand-mark" aria-hidden="true"><Hexagon /><Hexagon /><Hexagon /></span>} toolbar={() => <Toolbar period={period} setPeriod={setPeriod} db={db} />}>
      {(id) => <>
        {db.config.maintenance && <p className="admin-note platform-maintenance" role="status"><CalendarDays size={16} />Maintenance mode preview is enabled.</p>}
        <PlatformPage key={id} id={id} db={db} points={points} showDialog={showDialog} commit={commit} notify={notify} />
      </>}
    </AdminShell>
    {dialog && <AdminDialog dialog={dialog} onClose={() => showDialog(null)} />}
    {notice && <p className="admin-toast" role="status">{notice}</p>}
  </>
}

createRoot(document.getElementById('root')).render(<App />)
