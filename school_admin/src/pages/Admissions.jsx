import React from 'react'
import { CalendarCheck, UsersRound } from 'lucide-react'
import { SchoolRecords, action, countStatus, metric } from '../SchoolRecords'
import { enrollApplication, sections, snapshotDate } from '../school-model'

export function Admissions({ db, showDialog, commit }) {
  const { admissions } = db
  const metrics = [
    metric('Applications', admissions.length),
    metric('Under review', countStatus(admissions, 'Under review')),
    metric('Accepted', countStatus(admissions, 'Accepted'), CalendarCheck),
    metric('Enrolled', countStatus(admissions, 'Enrolled'), UsersRound),
  ]

  function enroll(application) {
    showDialog({
      title: `Enroll ${application.name}`,
      fields: [
        { name: 'section', label: 'Section', options: sections, value: 'A' },
        { name: 'joined', label: 'Admission date', type: 'date', value: snapshotDate(db.year) },
      ],
      submit: 'Enroll student',
      save: (values) => commit((current) => enrollApplication(current, application.id, values)),
    })
  }

  return <SchoolRecords type="admissions" db={db} showDialog={showDialog} commit={commit} metrics={metrics} rowActions={(application, editButton) => <>
    {editButton}
    {application.status === 'Accepted' && action('Enroll', () => enroll(application))}
  </>} />
}
