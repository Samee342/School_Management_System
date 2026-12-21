import React from 'react'
import { CalendarClock, CheckCircle2, Layers } from 'lucide-react'
import { column, date, money, statusColumn } from '../AdminUI'
import { PlatformDirectory, act, metric, statuses } from '../PlatformDirectory'
import { planName, planOptions, platformCounts, resellerName, schoolStatuses } from '../platform-model'
import { editPlatformRecord } from '../platform-editors'

export function Subscriptions({ db, showDialog, commit }) {
  const c = platformCounts(db)
  const edit = (kind, row) => editPlatformRecord(kind, db, showDialog, commit, row)
  const planFilter = { key: 'plan', label: 'plans', options: planOptions(db) }
  const page = {
    title: 'Subscriptions', description: 'Manage school contracts, renewal deadlines, and subscription status.',
    metrics: [metric('All subscriptions', c.total, Layers), metric('Active', c.active, CheckCircle2), metric('Grace period', c.grace, CalendarClock), metric('Suspended', c.suspended)],
    rows: db.schools, columns: [column('School', 'name'), column('Subscription ID', ({ id }) => `SUB-${id.startsWith('SCH-') ? id.slice(4) : id.slice(0, 8)}`), column('Plan', ({ plan }) => planName(db, plan)), column('Billing owner', ({ reseller }) => resellerName(db, reseller)), column('Annual amount', 'annual', money), column('Renewal', 'renewal', date), statusColumn()],
    filters: [statuses(schoolStatuses), planFilter], placeholder: 'Search school or subscription ID', actions: (row) => act('Renew', () => edit('renewal', row)),
  }

  return <PlatformDirectory id="subscriptions" page={page} />
}
