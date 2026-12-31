import React from 'react'
import { Coins, Layers } from 'lucide-react'
import { money } from '../../AdminUI'
import { SchoolRecords, metric } from '../../SchoolRecords'
import { sum } from '../../school-model'

export function InventoryAndAssets({ db, ...props }) {
  const metrics = [
    metric('Item types', db.inventory.length),
    metric('Stock value', money(sum(db.inventory, ({ stock, cost }) => stock * cost)), Coins),
    metric('Low stock items', db.inventory.filter(({ stock }) => stock < 15).length, Layers),
  ]

  return <SchoolRecords {...props} type="inventory" db={db} metrics={metrics} />
}
