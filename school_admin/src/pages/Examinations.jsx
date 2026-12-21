import React, { useState } from 'react'
import { CalendarCheck } from 'lucide-react'
import { AdminCard, AdminHeading, AdminMetrics, AdminTable, Status, column } from '../AdminUI'
import { activeStudents, byId, putRecord } from '../school-model'
import { schoolSections } from '../school-sections'
import { action, columnsFor, editSchoolRecord, metric } from '../SchoolRecords'

export function Examinations({ db, commit, showDialog, notify }) {
  const [examId, setExam] = useState(db.exams[0]?.id ?? '')
  const [edits, setEdits] = useState({})
  const exam = byId(db.exams, examId) ?? db.exams[0]
  const students = activeStudents(db).filter(({ grade }) => grade === exam?.grade)
  const marks = { ...db.marks[exam?.id], ...edits[exam?.id] }
  const editExam = (row) => editSchoolRecord('exams', db, showDialog, commit, row)

  function save(publish) {
    try {
      const updates = Object.entries(edits[exam.id] ?? {})
      if (updates.some(([, result]) => result !== '' && (!Number.isFinite(Number(result)) || Number(result) < 0 || Number(result) > exam.full))) throw new Error('Scores must fit within the full marks.')
      if (publish && students.some(({ id }) => marks[id] == null || marks[id] === '')) throw new Error('Enter marks for every student before publication.')
      commit((current) => {
        if (byId(current.exams, exam.id)?.status === 'Published') throw new Error('This exam has already been published.')
        const scores = { ...current.marks[exam.id] }
        for (const [id, score] of updates) { if (score === '') delete scores[id]; else scores[id] = Number(score) }
        const next = { ...current, marks: { ...current.marks, [exam.id]: scores } }
        return publish ? putRecord(next, 'exams', { status: 'Published' }, exam.id) : next
      })
      setEdits((current) => ({ ...current, [exam.id]: {} }))
      notify(publish ? 'Results published in the demo workspace.' : 'Marks saved in this browser.')
    } catch (error) { if (publish) throw error; notify(error.message) }
  }

  return <div className="admin-page"><AdminHeading title="Examinations" description={schoolSections.exams.description} action="Create exam" onAction={() => editExam()} />
    <AdminMetrics items={[metric('Exam series', db.exams.length), metric('Published results', db.exams.filter(({ status }) => status === 'Published').length, CalendarCheck), metric('Draft exams', db.exams.filter(({ status }) => status === 'Draft').length)]} />
    <AdminCard heading="Exam schedules"><AdminTable label="Exam schedules" rows={db.exams} columns={columnsFor('exams', db)} actions={(row) => action('Manage', () => editExam(row))} /></AdminCard>
    {exam && <AdminCard heading="Marks entry"><div className="admin-toolbar admin-card-toolbar"><select className="admin-control" aria-label="Exam" value={exam.id} onChange={(event) => setExam(event.target.value)}>{db.exams.map((exam) => <option key={exam.id} value={exam.id}>{exam.name} · {exam.grade} · {exam.subject}</option>)}</select><button className="secondary-button admin-export" type="button" disabled={exam.status === 'Published'} onClick={() => save(false)}>Save marks</button><button className="primary-button" type="button" disabled={exam.status === 'Published'} onClick={() => showDialog({ title: 'Publish results', note: 'Publish the selected exam results in this demo workspace.', submit: 'Publish results', save: () => save(true) })}>Publish results</button></div>
      <AdminTable label="Marks entry" rows={students} columns={[column('Student', 'name'), column('Grade', 'grade'), column(`Score / ${exam.full}`, (row) => marks[row.id] ?? '', (score, row) => <input className="admin-control admin-score" aria-label={`Score for ${row.name}`} type="number" min="0" max={exam.full} value={score} disabled={exam.status === 'Published'} onChange={(event) => { const value = event.target.value; setEdits((current) => ({ ...current, [exam.id]: { ...current[exam.id], [row.id]: value } })) }} />), column('Result', (row) => marks[row.id] == null || marks[row.id] === '' ? '' : Number(marks[row.id]) >= exam.pass ? 'Passed' : 'Failed', (result) => result ? <Status value={result} /> : '—')]} />
    </AdminCard>}
  </div>
}
