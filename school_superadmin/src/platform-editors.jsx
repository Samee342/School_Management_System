import React from 'react'
import { AdminDetails, Status, date, money } from './AdminUI'
import { changePlatform, findRecord, nextRenewal, partnerPackages, planName, planOptions, resellerName, resellerOptions, schoolOptions, schoolStatuses, ticketStatuses, userRoles } from './platform-model'

const field = (name, label, value, extra) => ({ name, label, value, ...extra })
const select = (name, label, options, value) => field(name, label, value, { options })
const integer = (name, label, value, min = 0) => field(name, label, value, { type: 'number', min, step: 1 })
const dateField = (name, label, value) => field(name, label, value, { type: 'date' })

export function describeSchool(school, db, showDialog) {
  showDialog({ title: 'School details', content: <AdminDetails items={[
    ['School', school.name], ['Tenant ID', school.id], ['Location', school.location || '—'], ['Hostname', school.domain || '—'],
    ['Billing owner', resellerName(db, school.reseller)], ['Plan', planName(db, school.plan)], ['Students', school.students],
    ['Renewal date', date(school.renewal)], ['Status', <Status value={school.status} />],
  ]} /> })
}

export function editPlatformRecord(kind, db, showDialog, commit, record = {}) {
  const submit = (values) => commit((current) => changePlatform(current, kind, values, record.id))
  const activePlans = planOptions(db).filter(([id]) => findRecord(db.plans, id).status === 'Active' || record.plan === id)
  const activeResellers = resellerOptions(db).filter(([id]) => findRecord(db.resellers, id).status === 'Active' || record.reseller === id)
  let dialog
  switch (kind) {
    case 'school':
      dialog = { title: record.id ? 'Edit school' : 'Add school', fields: [
        field('name', 'School name', record.name), field('location', 'City / district', record.location),
        select('reseller', 'Reseller or direct', [['Direct', 'Direct'], ...activeResellers], record.reseller ?? 'Direct'),
        select('plan', 'Plan', activePlans, record.plan ?? activePlans.find(([id]) => id === 'STANDARD')?.[0]),
        field('domain', 'School hostname', record.domain), integer('students', 'Student count', record.students ?? 0),
        select('status', 'Status', schoolStatuses, record.status ?? 'Active'), dateField('renewal', 'Renewal date', record.renewal ?? '2027-12-18'),
      ] }
      break
    case 'reseller':
      dialog = { title: record.id ? 'Manage reseller' : 'Add reseller', fields: [
        field('name', 'Reseller company', record.name), field('contact', 'Contact email', record.contact, { type: 'email' }),
        select('plan', 'Partner package', partnerPackages.map(({ id }) => id), record.plan ?? 'Business'),
        integer('limit', 'School license capacity', record.limit ?? 15), select('status', 'Status', ['Active', 'Suspended'], record.status ?? 'Active'),
      ] }
      break
    case 'renewal':
      dialog = { title: 'Renew subscription', content: <AdminDetails items={[[ 'School', record.name], ['Current plan', planName(db, record.plan)], ['Annual renewal amount', money(findRecord(db.plans, record.plan)?.annual ?? record.annual)]]} />,
        fields: [dateField('renewal', 'New renewal deadline', nextRenewal(record.renewal))], note: 'Save the renewal in the local demo workspace.', submit: 'Save renewal' }
      break
    case 'plan':
      dialog = { title: record.id ? 'Edit plan version' : 'Create plan', fields: [
        field('name', 'Plan name', record.name), field('annual', 'Annual price (NPR)', record.annual ?? 0, { type: 'number', min: 0, step: '.01' }),
        integer('studentLimit', 'Student limit', record.studentLimit ?? 300, 1), select('status', 'Status', ['Active', 'Archived'], record.status ?? 'Active'),
        field('modules', 'Included modules, one per line', record.modules?.join('\n'), { type: 'textarea' }),
      ], note: 'Existing contracts retain their current price until renewal or a plan change.' }
      break
    case 'domain':
      dialog = { title: record.id ? 'Manage domain' : 'Add domain', fields: [
        field('host', 'Hostname', record.host), select('school', 'School', schoolOptions(db), record.school),
        select('type', 'Domain type', ['Custom domain', 'School subdomain'], record.type ?? 'Custom domain'),
        select('dns', 'DNS ownership (demo)', ['Pending', 'Verified'], record.dns ?? 'Pending'),
        select('ssl', 'TLS status (demo)', ['Pending', 'Active'], record.ssl ?? 'Pending'),
      ], note: 'Ownership and certificate status are simulated in the browser.' }
      break
    case 'user':
      dialog = { title: record.id ? 'Manage user' : 'Invite user', fields: [
        field('name', 'Full name', record.name), field('email', 'Email address', record.email, { type: 'email' }),
        select('role', 'Role', userRoles, record.role ?? 'School Admin'), select('scope', 'Access scope', [['Platform', 'Platform'], ...resellerOptions(db), ...schoolOptions(db)], record.scope),
        select('status', 'Status', ['Invited', 'Active', 'Disabled'], record.status ?? 'Invited'),
      ], note: 'User records and invitation drafts are saved in this browser.', submit: record.id ? 'Save user' : 'Save invitation draft' }
      break
    case 'ticket':
      dialog = { title: record.id ?? 'Create ticket', fields: [
        field('subject', 'Subject', record.subject), field('requester', 'Requester', record.requester),
        select('priority', 'Priority', ['Low', 'Medium', 'High'], record.priority ?? 'Medium'),
        select('status', 'Status', ticketStatuses, record.status ?? 'Open'),
        field('note', 'Internal update', record.note, { type: 'textarea', required: false }),
      ] }
      break
    default:
      throw new Error('Unknown platform editor.')
  }
  showDialog({ ...dialog, save: submit })
}

export const configFields = (config) => [
  field('name', 'Platform name', config.name), field('email', 'Support email', config.email, { type: 'email' }),
  select('timezone', 'Timezone', ['Asia/Kathmandu', 'UTC'], config.timezone), select('currency', 'Currency', ['NPR'], config.currency),
  integer('grace', 'Grace period (days)', config.grace), integer('trial', 'Trial duration (days)', config.trial),
  field('renewalReminders', 'Renewal reminders', config.renewalReminders, { type: 'checkbox' }),
  field('maintenance', 'Maintenance mode preview', config.maintenance, { type: 'checkbox' }),
]
