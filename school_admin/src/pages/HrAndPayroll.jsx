import React from 'react'
import { CalendarCheck, Coins, UsersRound } from 'lucide-react'
import { column, money } from '../AdminUI'
import { SchoolRecords, columnsFor, countStatus, metric } from '../SchoolRecords'
import { sum } from '../school-model'

export function HrAndPayroll({ db, ...props }) {
  const columns = [
    ...columnsFor('payroll', db),
    column('Net pay', ({ gross, deduction }) => gross - deduction, money),
  ]
  const metrics = [
    metric('Staff members', db.staff.length, UsersRound),
    metric('Gross payroll', money(sum(db.payroll, ({ gross }) => gross)), Coins),
    metric('Approved runs', countStatus(db.payroll, 'Approved'), CalendarCheck),
  ]

  return <SchoolRecords {...props} type="payroll" db={db} columns={columns} metrics={metrics} />
}
