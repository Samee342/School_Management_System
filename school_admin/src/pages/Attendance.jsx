
import React, { useState } from 'react'
import { CalendarCheck, UsersRound } from 'lucide-react'
import { AdminMetrics, AdminTable, column } from '../AdminUI'
import {
  activeStudents,
  attendanceFor,
  attendanceStatuses,
  schoolGrades,
  sections,
  snapshotDate
} from '../school-model'
import { metric } from '../SchoolRecords'

export function Attendance({ db, commit, notify }) {
  const [day, setDay] = useState(snapshotDate(db.year))
  const [grade, setGrade] = useState('Grade 6')
  const [section, setSection] = useState('A')
  const [changes, setChanges] = useState({})

  const active = activeStudents(db)

  const classStudents = active.filter(
    (row) => row.grade === grade && row.section === section
  )

  const value = (student) =>
    changes[day]?.[student.id] ?? attendanceFor(db, day, student)

  function update(entries) {
    setChanges((current) => ({
      ...current,
      [day]: { ...current[day], ...entries }
    }))
  }

  function save() {
    try {
      commit((current) => ({
        ...current,
        attendance: {
          ...current.attendance,
          [day]: {
            ...current.attendance[day],
            ...changes[day]
          }
        }
      }))

      setChanges((current) => ({ ...current, [day]: {} }))
      notify('Attendance saved in this browser.')
    } catch (error) {
      notify(error.message)
    }
  }

  return (
    <div className="admin-page">
      <header className="page-heading admin-heading">
        <div>
          <h1>Attendance</h1>
          <p>Mark daily attendance by class and review school-wide totals.</p>
        </div>

        <button
          className="primary-button"
          type="button"
          disabled={!Object.keys(changes[day] ?? {}).length}
          onClick={save}
        >
          Save attendance
        </button>
      </header>

      <AdminMetrics
        items={[
          ...['Present', 'Absent', 'Leave'].map((label) =>
            metric(
              label,
              active.filter((student) => value(student) === label).length,
              CalendarCheck
            )
          ),
          metric('Total students', active.length, UsersRound)
        ]}
      />

      <div className="admin-toolbar">
        <label>
          Date
          <input
            className="admin-control"
            type="date"
            value={day}
            onChange={(event) => {
              if (event.target.value) setDay(event.target.value)
            }}
          />
        </label>

        <select
          className="admin-control"
          aria-label="Grade"
          value={grade}
          onChange={(event) => setGrade(event.target.value)}
        >
          {schoolGrades.map((grade) => (
            <option key={grade}>{grade}</option>
          ))}
        </select>

        <select
          className="admin-control"
          aria-label="Section"
          value={section}
          onChange={(event) => setSection(event.target.value)}
        >
          {sections.map((section) => (
            <option key={section}>{section}</option>
          ))}
        </select>

        <button
          className="secondary-button admin-export"
          type="button"
          disabled={!classStudents.length}
          onClick={() =>
            update(
              Object.fromEntries(
                classStudents.map(({ id }) => [id, 'Present'])
              )
            )
          }
        >
          Mark class present
        </button>
      </div>

      <AdminTable
        label="Attendance roster"
        rows={classStudents}
        columns={[
          column('Roll no.', 'roll'),
          column('Student', 'name'),
          column('Attendance status', value, (status, student) => (
            <div
              className="attendance-options"
              role="radiogroup"
              aria-label={`Attendance for ${student.name}`}
            >
              {['Unmarked', ...attendanceStatuses].map((option) => (
                <label
                  key={option}
                  className="attendance-choice"
                  data-status={option.toLowerCase()}
                  data-selected={status === option}
                >
                  <input
                    type="radio"
                    name={`attendance-${student.id}`}
                    value={option}
                    checked={status === option}
                    onChange={() =>
                      update({ [student.id]: option })
                    }
                  />
                  <span>{option}</span>
                </label>
              ))}
            </div>
          ))
        ]}
      />
    </div>
  )
}
