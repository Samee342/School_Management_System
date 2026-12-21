import React from 'react'
import { CalendarCheck } from 'lucide-react'
import { AdminDetails, Status } from '../AdminUI'
import { SchoolRecords, action, countStatus, metric } from '../SchoolRecords'

export function NoticesAndEvents({ db, showDialog, commit }) {
  const metrics = [
    metric('Notices and events', db.notices.length),
    metric('Published', countStatus(db.notices, 'Published'), CalendarCheck),
    metric('Drafts', countStatus(db.notices, 'Draft')),
  ]

  function previewNotice(notice) {
    showDialog({
      title: notice.title,
      content: <AdminDetails items={[
        ['Status', <Status value={notice.status} />],
        ['Content', notice.body],
      ]} />,
    })
  }

  return <SchoolRecords type="notices" db={db} showDialog={showDialog} commit={commit} metrics={metrics} rowActions={(notice, editButton) => <>
    {action('Preview', () => previewNotice(notice))}
    {editButton}
  </>} />
}
