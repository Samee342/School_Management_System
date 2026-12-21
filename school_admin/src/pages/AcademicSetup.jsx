import React from 'react'
import { BookOpen, GraduationCap, Layers } from 'lucide-react'
import { AdminCard, AdminDetails, column } from '../AdminUI'
import { SchoolRecords, columnsFor, metric } from '../SchoolRecords'
import { activeStudents, schoolGrades, subjects } from '../school-model'

export function AcademicSetup({ db, ...props }) {
  const students = activeStudents(db)
  const columns = [
    ...columnsFor('classes', db),
    column('Active students', (room) => students.filter(({ grade, section }) => grade === room.grade && section === room.section).length),
  ]
  const metrics = [
    metric('Grade levels', schoolGrades.length, GraduationCap),
    metric('Class sections', db.classes.length, Layers),
    metric('Subjects', subjects.length, BookOpen),
  ]

  return <SchoolRecords {...props} db={db} type="classes" columns={columns} metrics={metrics}>
    <AdminCard heading="Academic session">
      <AdminDetails items={[
        ['Active academic year', db.year],
        ['Terms', 'First Term · Second Term · Final Term'],
      ]} />
    </AdminCard>
    <AdminCard heading="Subjects">
      <div className="admin-chip-grid">{subjects.map((subject) => <span key={subject}>{subject}</span>)}</div>
    </AdminCard>
  </SchoolRecords>
}
