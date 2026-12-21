import React from 'react'
import { Layers, UsersRound } from 'lucide-react'
import { AdminCard } from '../AdminUI'
import { SchoolRecords, metric } from '../SchoolRecords'
import { days } from '../school-model'

export function Timetable({ db, ...props }) {
  const metrics = [
    metric('Scheduled periods', db.timetable.length),
    metric('Class sections', db.classes.length, Layers),
    metric('Teachers', db.staff.filter(({ role }) => role === 'Teacher').length, UsersRound),
  ]

  return <SchoolRecords {...props} db={db} type="timetable" metrics={metrics}>
    <AdminCard heading="Weekly routine">
      <div className="admin-chip-grid">{days.map((day) => (
        <div key={day}>
          <strong>{day}</strong>
          {db.timetable.filter((row) => row.day === day).map(({ id, subject, period, grade }) => (
            <small key={id}>{period} · {grade} · {subject}</small>
          ))}
        </div>
      ))}</div>
    </AdminCard>
  </SchoolRecords>
}
