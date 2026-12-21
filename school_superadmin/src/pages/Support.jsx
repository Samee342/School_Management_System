import React from 'react'
import { CalendarClock } from 'lucide-react'
import { column, statusColumn } from '../AdminUI'
import { PlatformDirectory, act, metric, statuses } from '../PlatformDirectory'
import { ticketStatuses } from '../platform-model'
import { editPlatformRecord } from '../platform-editors'

export function Support({ db, showDialog, commit }) {
  const edit = (kind, row) => editPlatformRecord(kind, db, showDialog, commit, row)
  const page = {
    title: 'Support', description: 'Manage technical and commercial requests from schools and resellers.', action: 'New ticket', add: () => edit('ticket'),
    metrics: [metric('Total tickets', db.tickets.length), ...ticketStatuses.map((status) => metric(status, db.tickets.filter((ticket) => ticket.status === status).length, CalendarClock))],
    rows: db.tickets, columns: [column('Ticket', 'id'), column('Subject', 'subject'), column('Requester', 'requester'), statusColumn('Priority', 'priority'), statusColumn(), column('Updated', 'updated')],
    filters: [statuses(ticketStatuses)], placeholder: 'Search ticket, subject, or requester', actions: (row) => act('View', () => edit('ticket', row)),
  }

  return <PlatformDirectory id="support" page={page} />
}
