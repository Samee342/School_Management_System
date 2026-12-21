import React from 'react'
import { CalendarCheck } from 'lucide-react'
import { AdminDetails, Status, date } from '../AdminUI'
import { SchoolRecords, action, countStatus, metric } from '../SchoolRecords'
import { byId } from '../school-model'

export function DocumentsAndIdCards({ db, showDialog, commit }) {
  const metrics = [
    metric('Documents', db.documents.length),
    metric('Generated', countStatus(db.documents, 'Generated'), CalendarCheck),
    metric('Drafts', countStatus(db.documents, 'Draft')),
  ]

  function previewDocument(document) {
    showDialog({
      title: 'Document preview',
      content: <AdminDetails items={[
        ['Document type', document.type],
        ['Student', byId(db.students, document.student)?.name],
        ['Date', date(document.date)],
        ['Status', <Status value={document.status} />],
      ]} />,
    })
  }

  return <SchoolRecords type="documents" db={db} showDialog={showDialog} commit={commit} metrics={metrics} rowActions={(document, editButton) => <>
    {action('Preview', () => previewDocument(document))}
    {editButton}
  </>} />
}
