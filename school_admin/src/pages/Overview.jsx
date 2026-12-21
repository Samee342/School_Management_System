import React from 'react'
import { CalendarCheck, Coins, GraduationCap, UsersRound } from 'lucide-react'
import { AdminCard, AdminHeading, AdminMetrics, AdminRing, AdminTable, AdminTrend, column, date, money, number, statusColumn } from '../AdminUI'
import { activeStudents, attendanceFor, snapshotDate, sum } from '../school-model'
import { yearSummary } from '../school-data'
import { editSchoolRecord } from '../SchoolRecords'

export function Overview({ db, showDialog, commit }) {
  const today = snapshotDate(db.year)
  const active = activeStudents(db)
  const attendees = (name) => active.filter((student) => attendanceFor(db, today, student) === name).length
  const present = attendees('Present')
  const absent = attendees('Absent')
  const leave = attendees('Leave')
  const late = attendees('Late')
  const percent = active.length ? (present + late) / active.length * 100 : 0
  const bills = sum(db.invoices, ({ amount }) => amount)
  const collected = sum(db.invoices, ({ paid }) => paid)
  const points = yearSummary(db.year, 0).monthlyFees.map(({ month, billed, collected: paid }) => ({
    label: month, a: month === 'Dec' ? bills : billed, b: month === 'Dec' ? collected : paid,
  }))
  const ceiling = Math.max(1000000, ...points.map(({ a, b }) => Math.ceil(Math.max(a, b) / 100000) * 100000))
  const status = [
    { label: 'Present', value: present, color: '#008f38' }, { label: 'Absent', value: absent, color: '#ea6100' },
    { label: 'Leave', value: leave, color: '#bfc2c6' }, { label: 'Late', value: late, color: '#ffd2a9' },
    { label: 'Unmarked', value: active.length - present - absent - leave - late, color: '#e6e6e8' },
  ].filter(({ label, value }) => ['Present', 'Absent', 'Leave'].includes(label) || value)
  const recent = [...db.students].sort((first, second) => second.joined.localeCompare(first.joined)).slice(0, 5)
  const events = db.notices.filter((notice) => notice.status === 'Published' && notice.date >= today).sort((a, b) => a.date.localeCompare(b.date)).slice(0, 4)

  return <div className="admin-page school-overview">
    <AdminHeading title="School overview" description={`Academic session ${db.year} · School operations at a glance.`} action="Add student" onAction={() => editSchoolRecord('students', db, showDialog, commit)} />
    <AdminMetrics items={[
      { label: 'Total students', value: number(db.students.length), icon: UsersRound },
      { label: 'Staff members', value: number(db.staff.filter(({ status }) => status === 'Active').length), icon: GraduationCap },
      { label: 'Attendance today', value: `${percent.toFixed(1)}%`, icon: CalendarCheck },
      { label: 'Fees collected', value: money(collected), icon: Coins },
    ]} />
    <div className="admin-grid split"><AdminTrend title="Monthly fee collection" points={points} first="Fees billed" second="Fees collected" max={ceiling} step={ceiling / 10} /><AdminRing title="Today’s attendance" count={`${percent.toFixed(1)}%`} label="Attendance" total={active.length} statuses={status} /></div>
    <div className="admin-grid two">
      <AdminCard heading="Recent admissions" action={<a className="text-link" href="#students">View all</a>}><AdminTable label="Recently admitted students" columns={[column('Student name', 'name'), column('Class', 'grade'), column('Admission date', 'joined', date), statusColumn()]} rows={recent} /></AdminCard>
      <AdminCard heading="Upcoming events" action={<a className="text-link" href="#notices">View all</a>}>
        {events.length ? <ul className="school-event-list">{events.map((event) => <li key={event.id}><time dateTime={event.date}>{date(event.date)}</time><div><strong>{event.title}</strong><p className="admin-caption">{event.audience} · {event.body}</p></div></li>)}</ul> : <p className="admin-caption">No upcoming events.</p>}
      </AdminCard>
    </div>
    <AdminCard heading="Quick actions"><div className="school-quick-actions">{[['Take attendance', 'attendance'], ['Create invoice', 'fees'], ['Enter marks', 'exams'], ['Publish notice', 'notices']].map(([label, id]) => <a key={id} className="secondary-button" href={`#${id}`}>{label}</a>)}</div></AdminCard>
  </div>
}
