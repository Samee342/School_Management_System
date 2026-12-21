import React from 'react'
import { Layers, UsersRound } from 'lucide-react'
import { SchoolRecords, metric } from '../SchoolRecords'
import { sum } from '../school-model'

export function Transport({ db, ...props }) {
  const metrics = [
    metric('Routes', db.transport.length),
    metric('Assigned students', sum(db.transport, ({ assigned }) => assigned), UsersRound),
    metric('Available seats', sum(db.transport, ({ capacity, assigned }) => capacity - assigned), Layers),
  ]

  return <SchoolRecords {...props} type="transport" db={db} metrics={metrics} />
}
