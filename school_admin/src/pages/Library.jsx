import React, { useState } from 'react'
import { BookOpen, CalendarCheck, Layers } from 'lucide-react'
import { AdminDirectory, AdminHeading, AdminMetrics } from '../AdminUI'
import { byId, putRecord, sum } from '../school-model'
import { schoolSections } from '../school-sections'
import { SchoolTabs, action, columnsFor, editSchoolRecord, metric, schoolFilters } from '../SchoolRecords'

export function Library({ db, commit, showDialog }) {
  const [tab, setTab] = useState('Catalog')
  const key = tab === 'Catalog' ? 'books' : 'loans'
  const edit = (row) => editSchoolRecord(key, db, showDialog, commit, row)
  return <div className="admin-page"><AdminHeading title="Library" description={schoolSections.books.description} action={schoolSections[key].action} onAction={() => edit()} />
    <AdminMetrics items={[metric('Book titles', db.books.length, BookOpen), metric('Total copies', sum(db.books, ({ copies }) => copies), Layers), metric('Issued copies', db.loans.filter(({ status }) => status !== 'Returned').length), metric('Overdue', db.loans.filter(({ status }) => status === 'Overdue').length, CalendarCheck)]} />
    <SchoolTabs choices={['Catalog', 'Loans & returns']} current={tab} onChange={setTab} />
    <AdminDirectory key={key} label={tab} rows={db[key]} columns={columnsFor(key, db)} filters={schoolFilters(key)} filename={`school-${key}`} actions={(row) => <>{action('Edit', () => edit(row))}{key === 'loans' && row.status !== 'Returned' && action('Return', () => showDialog({ title: 'Return library book', note: byId(db.books, row.book)?.title, submit: 'Record return', save: () => commit((current) => putRecord(current, 'loans', { status: 'Returned' }, row.id)) }))}</>} />
  </div>
}
