import React, { useState } from 'react'
import { PortfolioDialog } from '../PortfolioControls'
import { WorkspaceCard, WorkspaceHeading, WorkspaceInput, WorkspaceStatus, useWorkspaceData } from '../WorkspaceControls'
import { licenseCapacity } from '../portfolio'
import { workspaceDefaults } from '../workspace-data'

const profileFields = [
  { name: 'name', label: 'Company name', required: true },
  { name: 'registration', label: 'Business registration number' },
  { name: 'email', label: 'Contact email', type: 'email' },
  { name: 'phone', label: 'Contact phone', type: 'tel' },
  { name: 'address', label: 'Registered address', type: 'textarea' },
  { name: 'timezone', label: 'Timezone', options: ['Asia/Kathmandu', 'UTC'] },
  { name: 'language', label: 'Default language', options: ['English', 'Nepali'] },
]

const notificationFields = [
  ['renewals', 'Subscription renewal alerts', 'Upcoming school expiry reminders'],
  ['payments', 'Payment reminders', 'Unpaid invoices and payment updates'],
  ['support', 'Support ticket updates', 'New messages and status changes'],
]

export function Settings() {
  const [settings, saveSettings] = useWorkspaceData('settings', workspaceDefaults)
  const [dialog, setDialog] = useState('')
  const [notice, setNotice] = useState('')
  const [error, setError] = useState('')

  function save(event) {
    event.preventDefault()
    const values = new FormData(event.currentTarget)
    const profile = Object.fromEntries(profileFields.map(({ name }) => [name, String(values.get(name) ?? '').trim()]))
    try {
      if (!profile.name) throw new Error('Enter a company name.')
      saveSettings({ ...profile, ...Object.fromEntries(notificationFields.map(([name]) => [name, values.has(name)])) })
      setError('')
      setNotice('Workspace settings saved in this browser.')
    } catch (failure) {
      setNotice('')
      setError(failure.message)
    }
  }

  return (
    <div className="portfolio-page workspace-page">
      <WorkspaceHeading title="Settings" description="Manage your partner profile, notification preferences, and account information."><button type="submit" form="settings-form" className="primary-button">Save changes</button></WorkspaceHeading>
      <div className="workspace-grid workspace-grid-split">
        <form id="settings-form" className="workspace-stack" onSubmit={save} onChange={() => { setNotice(''); setError('') }}>
          <WorkspaceCard title="Organization profile"><div className="workspace-form-grid">{profileFields.map((field) => <WorkspaceInput key={field.name} field={{ ...field, value: settings[field.name] }} />)}</div></WorkspaceCard>
          <WorkspaceCard title="Notifications">
            <div className="settings-toggles">{notificationFields.map(([name, label, description]) => <label key={name}><span><strong>{label}</strong><small>{description}</small></span><span><input type="checkbox" name={name} defaultChecked={settings[name]} /> Enabled</span></label>)}</div>
          </WorkspaceCard>
          {notice && <p className="workspace-notice" role="status">{notice}</p>}
          {error && <p className="form-error" role="alert">{error}</p>}
        </form>
        <div className="workspace-stack">
          <WorkspaceCard title="Account security">
            <dl className="workspace-lines"><div><dt>Two-factor authentication</dt><dd>Managed by your identity provider</dd></div><div><dt>Password</dt><dd><button className="workspace-link" type="button" onClick={() => setDialog('Password settings')}>View settings</button></dd></div><div><dt>Active sessions</dt><dd><button className="workspace-link" type="button" onClick={() => setDialog('Account sessions')}>View sessions</button></dd></div></dl>
          </WorkspaceCard>
          <WorkspaceCard title="Reseller contract">
            <p className="workspace-caption">Current partner plan</p><h3 className="contract-title">Business Partner</h3>
            <dl className="workspace-lines"><div><dt>Subscription cycle</dt><dd>Annual</dd></div><div><dt>License capacity</dt><dd>{licenseCapacity} schools</dd></div><div><dt>Renewal status</dt><dd><WorkspaceStatus status="Active" /></dd></div></dl>
            <a className="secondary-button" href="#licenses">Manage license plan</a>
          </WorkspaceCard>
        </div>
      </div>
      {dialog && <PortfolioDialog title={dialog} onClose={() => setDialog('')}><p className="portfolio-dialog-note">{dialog === 'Password settings' ? 'Open your identity provider account to manage your password.' : 'Your identity provider lists the sessions signed in to your account.'}</p></PortfolioDialog>}
    </div>
  )
}
