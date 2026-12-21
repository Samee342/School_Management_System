import React from 'react'
import { CalendarCheck } from 'lucide-react'
import { SchoolRecords, countStatus, metric } from '../SchoolRecords'

export function HomeworkAndLearning({ db, ...props }) {
  const metrics = [
    metric('Assignments', db.homework.length),
    metric('Published', countStatus(db.homework, 'Published'), CalendarCheck),
    metric('Drafts', countStatus(db.homework, 'Draft')),
  ]

  return <SchoolRecords {...props} type="homework" db={db} metrics={metrics} />
}
