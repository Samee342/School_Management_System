import React from 'react'
import { Layers, UsersRound } from 'lucide-react'
import { SchoolRecords, metric } from '../SchoolRecords'
import { sum } from '../school-model'

export function Hostel({ db, ...props }) {
  const metrics = [
    metric('Rooms', db.hostel.length),
    metric('Occupied beds', sum(db.hostel, ({ occupied }) => occupied), UsersRound),
    metric('Available beds', sum(db.hostel, ({ beds, occupied }) => beds - occupied), Layers),
  ]

  return <SchoolRecords {...props} type="hostel" db={db} metrics={metrics} />
}
