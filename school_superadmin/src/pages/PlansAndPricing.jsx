import React from 'react'
import { CheckCircle2 } from 'lucide-react'
import { AdminCard, AdminDetails, AdminHeading, AdminTable, Status, column, money, number } from '../AdminUI'
import { act } from '../PlatformDirectory'
import { editPlatformRecord } from '../platform-editors'
import { partnerPackages } from '../platform-model'

export function PlansAndPricing({ db, showDialog, commit }) {
  const edit = (plan) => editPlatformRecord('plan', db, showDialog, commit, plan)
  return <div className="admin-page"><AdminHeading title="Plans & Pricing" description="Version school plans and manage available modules and usage limits." action="Create plan" onAction={() => edit()} />
    <div className="admin-grid three">{db.plans.map((plan) => <AdminCard key={plan.id} heading={plan.name} action={<Status value={plan.status} />} className="platform-plan">
      <p className="admin-caption">Annual school license · Revision {plan.revision}</p><strong className="platform-plan-price">{money(plan.annual)}</strong><p className="admin-caption">per school / year</p>
      <ul>{plan.modules.map((module, index) => <li key={`${index}-${module}`}><CheckCircle2 size={15} aria-hidden="true" />{module}</li>)}</ul>
      <AdminDetails items={[[ 'Student limit', number(plan.studentLimit)], ['Assigned schools', db.schools.filter(({ plan: id }) => id === plan.id).length]]} />
      {act('Edit plan version', () => edit(plan))}
    </AdminCard>)}</div>
    <AdminCard heading="Reseller license packages"><AdminTable label="Reseller license packages" rows={partnerPackages} columns={[column('Partner package', 'id'), column('Annual license (sample)', 'annual', money), column('School limit', 'limit'), column('Business model', () => 'Wholesale allocation')]} /></AdminCard>
  </div>
}
