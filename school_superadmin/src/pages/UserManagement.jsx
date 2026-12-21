import React from 'react'
import { CalendarClock, CheckCircle2, UsersRound } from 'lucide-react'
import { AdminCard, AdminTable, column, statusColumn } from '../AdminUI'
import { PlatformDirectory, act, metric, statuses } from '../PlatformDirectory'
import { scopeName } from '../platform-model'
import { editPlatformRecord } from '../platform-editors'

const permissions = [
  ['Super Admin', 'Manage', 'Manage', 'Manage', 'View', 'Manage'], ['Operations Admin', 'Manage', 'Scoped read', '—', 'View', 'Manage'],
  ['Finance Admin', 'View', 'View', 'Manage', 'View', 'Scoped read'], ['Support Agent', 'Metadata only', 'Metadata only', '—', '—', 'Manage'],
].map(([id, school, partner, billing, logs, support]) => ({ id, school, partner, billing, logs, support }))

export function UserManagement({ db, showDialog, commit }) {
  const edit = (kind, row) => editPlatformRecord(kind, db, showDialog, commit, row)
  const page = {
    title: 'User Management', description: 'Manage platform staff and tenant administrator memberships.', action: 'Invite user', add: () => edit('user'),
    metrics: [metric('Users', db.users.length, UsersRound), metric('Active users', db.users.filter(({ status }) => status === 'Active').length, CheckCircle2), metric('Pending invites', db.users.filter(({ status }) => status === 'Invited').length, CalendarClock)],
    rows: db.users, columns: [column('Name', 'name'), column('Email', 'email'), column('Role', 'role'), column('Scope', ({ scope }) => scopeName(db, scope)), statusColumn()],
    filters: [statuses(['Active', 'Invited', 'Disabled'])], placeholder: 'Search name, email, or role', actions: (row) => act('Manage', () => edit('user', row)),
  }

  return <PlatformDirectory id="users" page={page}>
    <AdminCard heading="Platform role permissions"><AdminTable label="Role permissions" rows={permissions} columns={[column('Role', 'id'), column('Schools', 'school'), column('Reseller contracts', 'partner'), column('Platform billing', 'billing'), column('Audit logs', 'logs'), column('Support', 'support')]} /></AdminCard>
  </PlatformDirectory>
}
