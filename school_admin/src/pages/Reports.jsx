import React from 'react'
import { Download } from 'lucide-react'
import { AdminCard, AdminHeading, AdminTable, column, exportRecords } from '../AdminUI'
import { activeStudents, attendanceFor, byId, schoolGrades, snapshotDate } from '../school-model'
import { columnsFor, invoiceColumns } from '../SchoolRecords'

export function Reports({ db }) {
  const today = snapshotDate(db.year)
  const marksRows = db.exams.flatMap((exam) => Object.entries(db.marks[exam.id] ?? {}).map(([id, score]) => ({ exam: exam.name, student: byId(db.students, id)?.name, score })))
  const reports = [
    ['Student register', 'Current learner roster and class coverage.', columnsFor('students', db), db.students],
    ['Attendance report', 'Present, absent, and leave records for the demo date.', [column('Student', 'name'), column('Grade', 'grade'), column('Section', 'section'), column('Attendance', (student) => attendanceFor(db, today, student))], activeStudents(db)],
    ['Fee collection', 'Invoices, collected fees, and outstanding balances.', invoiceColumns(db), db.invoices],
    ['Examination marks', 'Recorded exam marks by learner.', [column('Exam', 'exam'), column('Student', 'student'), column('Score', 'score')], marksRows],
    ['Staff register', 'Employee profiles and role assignments.', columnsFor('staff', db), db.staff],
    ['Inventory report', 'Current stock quantities and values.', columnsFor('inventory', db), db.inventory],
  ]
  const summary = schoolGrades.map((grade) => {
    const students = activeStudents(db).filter((student) => student.grade === grade)
    return { id: grade, total: students.length, present: students.filter((student) => attendanceFor(db, today, student) === 'Present').length, absent: students.filter((student) => attendanceFor(db, today, student) === 'Absent').length }
  })
  return <div className="admin-page"><AdminHeading title="Reports" description="Export school-scoped demo reports and academic summaries." />
    <div className="admin-grid two">{reports.map(([label, description, columns, rows]) => <AdminCard key={label} heading={label} action={<button className="secondary-button admin-small" type="button" onClick={() => exportRecords(`school-${label.toLowerCase().replaceAll(' ', '-')}`, columns, rows)}><Download size={15} />Download CSV</button>}><p className="admin-caption">{description}</p></AdminCard>)}</div>
    <AdminCard heading="School summary"><AdminTable label="School summary" rows={summary} columns={[column('Grade', 'id'), column('Students', 'total'), column('Present', 'present'), column('Absent', 'absent')]} /></AdminCard>
  </div>
}
