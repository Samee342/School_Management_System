import React from 'react'
import { Activity, CheckCircle2 } from 'lucide-react'
import { column, statusColumn } from '../AdminUI'
import { PlatformDirectory, metric, statuses } from '../PlatformDirectory'

export function AuditLogs({ db }) {
  const page = {
    title: 'Audit Logs', description: 'Review platform provisioning, security, and administrative activity.',
    metrics: [metric('Recorded events', db.audit.length), metric('Successful actions', db.audit.filter(({ result }) => result === 'Success').length, CheckCircle2), metric('Failed actions', db.audit.filter(({ result }) => result === 'Failed').length, Activity)],
    rows: db.audit, columns: [column('Timestamp (UTC)', 'time'), column('Actor', 'actor'), column('Action', 'action', (value) => <code>{value}</code>), column('Target ID', 'target'), statusColumn('Result', 'result')],
    filters: [statuses(['Success', 'Failed'], 'result')], placeholder: 'Search actor, action, or target', note: 'These entries record sample activity and changes made in this browser.',
  }

  return <PlatformDirectory id="audit" page={page} />
}
