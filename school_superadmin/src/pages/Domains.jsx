import React from 'react'
import { CalendarClock, CheckCircle2, Globe } from 'lucide-react'
import { column, statusColumn } from '../AdminUI'
import { PlatformDirectory, act, metric, statuses } from '../PlatformDirectory'
import { schoolName } from '../platform-model'
import { editPlatformRecord } from '../platform-editors'

export function Domains({ db, showDialog, commit }) {
  const edit = (kind, row) => editPlatformRecord(kind, db, showDialog, commit, row)
  const verified = db.domains.filter(({ dns }) => dns === 'Verified').length
  const page = {
    title: 'Domains', description: 'Manage tenant hostnames, DNS ownership, and TLS status.', action: 'Add domain', add: () => edit('domain'),
    metrics: [metric('Total domains', db.domains.length, Globe), metric('Verified domains', verified, CheckCircle2), metric('Pending verification', db.domains.length - verified, CalendarClock)],
    rows: db.domains, columns: [column('Hostname', 'host'), column('School', ({ school }) => schoolName(db, school)), column('Type', 'type'), statusColumn('DNS ownership', 'dns'), statusColumn('TLS certificate', 'ssl')], filters: [statuses(['Verified', 'Pending'], 'dns')], placeholder: 'Search hostname or school',
    actions: (row) => act(row.dns === 'Verified' ? 'Manage' : 'Verify', () => edit('domain', row)), note: 'Hostnames and verification statuses are examples. Changes are saved in this browser.',
  }

  return <PlatformDirectory id="domains" page={page} />
}
