import React from 'react'
import { CalendarCheck, GraduationCap, Layers, UsersRound } from 'lucide-react'
import { AdminDetails, date } from '../AdminUI'
import { SchoolRecords, action, countStatus, metric } from '../SchoolRecords'
import { schoolGrades } from '../school-model'

export function Students({ db, showDialog, commit }) {
  const metrics = [
    metric('Total students', db.students.length, UsersRound),
    metric('Active students', countStatus(db.students, 'Active'), CalendarCheck),
    metric('Grade levels', schoolGrades.length, GraduationCap),
    metric('Sections', db.classes.length, Layers),
  ]

  function showStudent(student) {
    showDialog({
      title: student.name,
      content: <AdminDetails items={[
        ['Admission no.', student.id],
        ['Grade and section', `${student.grade} · ${student.section}`],
        ['Guardian', student.guardian || '—'],
        ['Guardian email', student.email || '—'],
        ['Admission date', date(student.joined)],
      ]} />,
    })
  }

  return <SchoolRecords type="students" db={db} showDialog={showDialog} commit={commit} metrics={metrics} rowActions={(student, editButton) => <>
    {action('Details', () => showStudent(student))}
    {editButton}
  </>} />
}
