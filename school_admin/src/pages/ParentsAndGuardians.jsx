import React from 'react'
import { CalendarCheck, GraduationCap, UsersRound } from 'lucide-react'
import { AdminDirectory, AdminHeading, AdminMetrics, column, statusColumn } from '../AdminUI'
import { activeStudents, schoolGrades } from '../school-model'
import { gradeFilter, metric } from '../SchoolRecords'

export function ParentsAndGuardians({ db }) {
  const rows = db.students.filter((student) => student.guardian || student.email)
  return <div className="admin-page"><AdminHeading title="Parents & Guardians" description="Review family contacts linked to enrolled students." /><AdminMetrics items={[metric('Guardian links', rows.length, UsersRound), metric('Active students', activeStudents(db).length, CalendarCheck), metric('Grade levels', schoolGrades.length, GraduationCap)]} />
    <AdminDirectory label="Guardian links" rows={rows} columns={[column('Guardian', 'guardian'), column('Student', 'name'), column('Grade', 'grade'), column('Section', 'section'), column('Email', 'email'), statusColumn('Student status')]} filters={[gradeFilter]} placeholder="Search guardian, student, or email" filename="school-guardians" />
  </div>
}
