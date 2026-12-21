import React from 'react'
import { AdminCard, AdminDetails, AdminField, AdminHeading, formValues } from '../AdminUI'
import { act } from '../PlatformDirectory'
import { configFields } from '../platform-editors'
import { changePlatform, seedPlatform } from '../platform-model'

export function PlatformSettings({ db, commit, showDialog, notify }) {
  const fields = configFields(db.config)
  function save(event) {
    event.preventDefault()
    try { const values = formValues(event.currentTarget, fields); commit((current) => changePlatform(current, 'settings', values)); notify('Platform settings saved.') } catch (error) { notify(error.message) }
  }
  return <div className="admin-page"><AdminHeading title="Platform Settings" description="Manage platform defaults, demo security settings, and commercial policies." />
    <div className="admin-grid two"><div className="admin-stack">
      <AdminCard heading="Platform profile"><form key={JSON.stringify(db.config)} onSubmit={save}><div className="admin-form-grid">{fields.map((field) => <AdminField field={field} key={field.name} />)}</div><div className="admin-form-actions"><button className="primary-button" type="submit">Save settings</button></div></form></AdminCard>
      <AdminCard heading="Data management"><p className="admin-caption">Restore the sample records stored in this browser.</p>{act('Reset demo data', () => showDialog({ title: 'Reset demo data', note: 'Replace the local platform records and settings with the original sample data?', submit: 'Reset demo data', save: () => { commit(() => seedPlatform(false)); notify('Sample platform data restored.') } }))}</AdminCard>
    </div><div className="admin-stack">
      <AdminCard heading="Platform security"><AdminDetails items={[[ 'Privileged-account MFA', 'Planned'], ['Tenant isolation', 'Schema-per-school'], ['Support access', 'Ticketed approval'], ['Backup policy', 'Daily']]} /><p className="admin-note">These are design requirements for a production deployment.</p></AdminCard>
      <AdminCard heading="Product information"><AdminDetails items={[[ 'Product', 'Hive School ERP'], ['Workspace', 'White-label multi-tenant SaaS'], ['Prototype release', 'v1.0'], ['Target backend', 'Django + PostgreSQL'], ['Frontend', 'React']]} /></AdminCard>
    </div></div>
  </div>
}
