import React from 'react'
import { CalendarClock, CheckCircle2, Landmark } from 'lucide-react'
import { column, date, number, statusColumn } from '../AdminUI'
import { PlatformDirectory, act, metric, statuses } from '../PlatformDirectory'
import { planName, planOptions, platformCounts, resellerName, resellerOptions, schoolStatuses } from '../platform-model'
import { describeSchool, editPlatformRecord } from '../platform-editors'

function schoolColumns(db) {
  return [column('School', 'name', (name, row) => <><strong>{name}</strong><small>{row.id}{row.location && ` · ${row.location}`}</small><small>{row.domain}</small></>), column('Reseller', ({ reseller }) => resellerName(db, reseller)), column('Plan', ({ plan }) => planName(db, plan)), column('Students', 'students', number), column('Renewal', 'renewal', date), statusColumn()]
}

export function Schools({ db, showDialog, commit }) {
  const c = platformCounts(db)
  const edit = (kind, row) => editPlatformRecord(kind, db, showDialog, commit, row)
  const planFilter = { key: 'plan', label: 'plans', options: planOptions(db) }
  const resellerFilter = { key: 'reseller', label: 'resellers', options: [['Direct', 'Direct'], ...resellerOptions(db)] }
  const page = {
    title: 'Schools', description: 'Provision and manage isolated school workspaces.', action: 'Add school', add: () => edit('school'),
    metrics: [metric('Total schools', c.total, Landmark), metric('Active schools', c.active, CheckCircle2), metric('Grace period', c.grace, CalendarClock), metric('Suspended', c.suspended)],
    rows: db.schools, columns: schoolColumns(db), filters: [statuses(schoolStatuses), planFilter, resellerFilter], placeholder: 'Search school, ID, or hostname', searchBy: (row) => `${row.id} ${row.domain} ${row.location}`,
    actions: (row) => <>{act('Details', () => describeSchool(row, db, showDialog))}{act('Edit', () => edit('school', row))}</>,
  }

  return <PlatformDirectory id="schools" page={page} />
}
