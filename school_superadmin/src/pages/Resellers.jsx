import React from 'react'
import { Landmark, Layers, Tag, UsersRound } from 'lucide-react'
import { column, date, statusColumn } from '../AdminUI'
import { PlatformDirectory, act, metric, statuses } from '../PlatformDirectory'
import { licenseUsed, platformCounts } from '../platform-model'
import { editPlatformRecord } from '../platform-editors'

export function Resellers({ db, showDialog, commit }) {
  const c = platformCounts(db)
  const edit = (kind, row) => editPlatformRecord(kind, db, showDialog, commit, row)
  const page = {
    title: 'Resellers', description: 'Manage white-label partners and their school license allocations.', action: 'Add reseller', add: () => edit('reseller'),
    metrics: [metric('Active resellers', c.resellers, UsersRound), metric('Partner schools', db.schools.filter(({ reseller }) => reseller !== 'Direct').length, Landmark), metric('License capacity', db.resellers.reduce((total, { limit }) => total + limit, 0), Tag), metric('Direct schools', db.schools.filter(({ reseller }) => reseller === 'Direct').length, Layers)],
    rows: db.resellers, columns: [column('Reseller', 'name'), column('Contact', 'contact'), column('Partner plan', 'plan'), column('School licenses', ({ id, limit }) => `${licenseUsed(db, id)} / ${limit}`), statusColumn(), column('Joined', 'joined', date)], filters: [statuses(['Active', 'Suspended'])], placeholder: 'Search reseller or contact', actions: (row) => act('Manage', () => edit('reseller', row)),
  }

  return <PlatformDirectory id="resellers" page={page} />
}
