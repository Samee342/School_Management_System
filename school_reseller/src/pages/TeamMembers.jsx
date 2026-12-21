import React, { useState } from 'react'
import { PortfolioMetrics, SearchField } from '../PortfolioControls'
import { WorkspaceAction, WorkspaceCard, WorkspaceFormDialog, WorkspaceHeading, WorkspaceStatus, WorkspaceTable, useWorkspaceData } from '../WorkspaceControls'
import { rolePermissions, teamSamples } from '../workspace-data'

const roles = Object.keys(rolePermissions)

export function TeamMembers() {
  const [members, saveMembers] = useWorkspaceData('team', teamSamples)
  const [search, setSearch] = useState('')
  const [inviting, setInviting] = useState(false)
  const [selectedEmail, setSelectedEmail] = useState('')
  const [notice, setNotice] = useState('')
  const active = members.filter(({ status }) => status === 'Active').length
  const selected = members.find(({ email }) => email === selectedEmail)
  const visible = members.filter(({ name, email, role }) => `${name} ${email} ${role}`.toLowerCase().includes(search.trim().toLowerCase()))

  function invite({ name, email, role }) {
    const normalizedEmail = email.toLowerCase()
    saveMembers((current) => {
      if (current.some((member) => member.email.toLowerCase() === normalizedEmail)) throw new Error('This email address is already on the team.')
      return [{ name, email: normalizedEmail, role, seen: '—', status: 'Draft' }, ...current]
    })
    setSearch('')
    setNotice(`Invitation draft saved for ${name}.`)
  }

  function manage({ role }) {
    saveMembers((current) => current.map((member) => member.email === selectedEmail ? { ...member, role } : member))
    setNotice(`Role saved for ${selected.name}.`)
  }

  return (
    <div className="portfolio-page workspace-page">
      <WorkspaceHeading title="Team Members" description="Invite staff and manage reseller workspace roles."><WorkspaceAction icon="plus" onClick={() => setInviting(true)}>Invite member</WorkspaceAction></WorkspaceHeading>
      <PortfolioMetrics label="Team totals" cards={[{ title: 'Team members', value: members.length, icon: 'users' }, { title: 'Active members', value: active, icon: 'verified' }, { title: 'Pending invitations', value: members.length - active, icon: 'calendar' }]} />
      <div className="workspace-toolbar"><SearchField value={search} onChange={setSearch} placeholder="Search team members" /></div>
      <WorkspaceTable label="Team members" columns={['Member', 'Email', 'Role', 'Last active', 'Status', 'Action']} rows={visible.map(({ name, email, role, seen, status }) => ({ id: email, cells: [name, email, role, seen, <WorkspaceStatus status={status} />, <button className="renew-button" type="button" onClick={() => setSelectedEmail(email)}>Manage</button>] }))} />
      <WorkspaceCard title="Role permissions"><WorkspaceTable label="Role permissions" columns={['Role', 'School onboarding', 'Billing', 'Branding', 'Team access']} rows={Object.entries(rolePermissions).map(([role, rights]) => ({ id: role, cells: [role, ...rights] }))} /></WorkspaceCard>
      <span className="visually-hidden" role="status">{notice}</span>
      {inviting && <WorkspaceFormDialog title="Invite team member" note="Save an invitation draft and its intended role in this browser." fields={[
        { name: 'name', label: 'Full name', required: true }, { name: 'email', label: 'Work email', type: 'email', required: true }, { name: 'role', label: 'Role', options: roles, required: true },
      ]} onClose={() => setInviting(false)} onSave={invite} submitLabel="Save invitation draft" />}
      {selected && <WorkspaceFormDialog title={`Manage ${selected.name}`} note={selected.email} fields={[
        { name: 'role', label: 'Role', value: selected.role, options: roles, required: true },
      ]} onClose={() => setSelectedEmail('')} onSave={manage} submitLabel="Save role" />}
    </div>
  )
}
