import React from 'react'
import { CalendarCheck } from 'lucide-react'
import { AdminDetails, Status } from '../AdminUI'
import { SchoolRecords, action, countStatus, metric } from '../SchoolRecords'

export function WebsiteCms({ db, showDialog, commit }) {
  const metrics = [
    metric('Website pages', db.pages.length),
    metric('Published', countStatus(db.pages, 'Published'), CalendarCheck),
    metric('Drafts', countStatus(db.pages, 'Draft')),
  ]

  function previewPage(page) {
    showDialog({
      title: page.title,
      content: <AdminDetails items={[
        ['Status', <Status value={page.status} />],
        ['Content', page.body],
      ]} />,
    })
  }

  return <SchoolRecords type="pages" db={db} showDialog={showDialog} commit={commit} metrics={metrics} rowActions={(page, editButton) => <>
    {action('Preview', () => previewPage(page))}
    {editButton}
  </>} />
}
