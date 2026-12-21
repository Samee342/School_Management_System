import React, { useState } from 'react'
import { Icon } from '../Icon'
import { PortfolioDialog, PortfolioMetrics, SearchField } from '../PortfolioControls'
import { WorkspaceAction, WorkspaceCard, WorkspaceFormDialog, WorkspaceHeading, WorkspaceStatus, WorkspaceTable, useWorkspaceData } from '../WorkspaceControls'
import { normalizeSchoolDomain } from '../portfolio'

const defaultDomains = []
const resellerDomain = { hostname: 'portal.reseller.example', owner: 'Reseller workspace', type: 'Reseller', verified: true }

function DomainRecords({ domain }) {
  return <div className="workspace-grid workspace-grid-equal dns-records">
    <div><h3>1. Verify ownership</h3><p>Add the TXT record provided by your platform.</p><code>{domain ? `_erp-verify.${domain}` : '_erp-verify.example.edu.np'}</code></div>
    <div><h3>2. Point the hostname</h3><p>After verification, configure the CNAME target provided by your platform.</p><code>tenant.erp.example</code></div>
  </div>
}

export function Domains({ schools }) {
  const [customDomains, saveDomains, refreshDomains] = useWorkspaceData('domains', defaultDomains)
  const [search, setSearch] = useState('')
  const [adding, setAdding] = useState(false)
  const [selected, select] = useState(null)
  const [notice, setNotice] = useState('')
  const schoolDomains = schools.filter(({ domain }) => domain).map(({ domain, name, domainVerified }) => ({ hostname: domain, owner: name, type: 'School', verified: domainVerified }))
  const assignedDomains = [resellerDomain, ...schoolDomains]
  const allDomains = [...assignedDomains, ...customDomains.filter(({ hostname }) => !assignedDomains.some((domain) => domain.hostname === hostname))]
  const visible = allDomains.filter(({ hostname, owner }) => `${hostname} ${owner}`.toLowerCase().includes(search.trim().toLowerCase()))
  const verified = allDomains.filter((domain) => domain.verified).length

  function addDomain({ hostname, owner }) {
    const domain = normalizeSchoolDomain(hostname)
    saveDomains((current) => {
      if ([...assignedDomains, ...current].some(({ hostname }) => hostname === domain)) throw new Error('That hostname is already registered.')
      return [{ hostname: domain, owner, type: owner === 'Reseller workspace' ? 'Reseller' : 'School', verified: false }, ...current]
    })
    setSearch('')
    setNotice(`${domain} saved for verification.`)
  }

  return (
    <div className="portfolio-page workspace-page">
      <WorkspaceHeading title="Custom Domains" description="Connect reseller and school domains with ownership verification."><WorkspaceAction onClick={() => setAdding(true)} icon="plus">Add domain</WorkspaceAction></WorkspaceHeading>
      <PortfolioMetrics label="Domain totals" cards={[{ title: 'Connected domains', value: allDomains.length, icon: 'globe' }, { title: 'Verified', value: verified, icon: 'verified' }, { title: 'Pending verification', value: allDomains.length - verified, icon: 'calendar' }]} />
      <div className="workspace-toolbar"><SearchField value={search} onChange={setSearch} placeholder="Search domains" /><button className="secondary-button toolbar-action" type="button" onClick={() => { refreshDomains(); setNotice('Local domain records refreshed.') }}><Icon name="reset" size={17} />Refresh status</button></div>
      <WorkspaceTable label="Custom domains" columns={['Hostname', 'Assigned to', 'Type', 'DNS status', 'SSL status', 'Action']} rows={visible.map((domain) => ({ id: domain.hostname, cells: [domain.hostname, domain.owner, domain.type, <WorkspaceStatus status={domain.verified ? 'Verified' : 'Pending'} />, <WorkspaceStatus status={domain.verified ? 'Active' : 'Pending'} />, <button type="button" className="renew-button" onClick={() => select(domain)}>{domain.verified ? 'Manage' : 'Review DNS'}</button>] }))} />
      <WorkspaceCard title="Connect a domain"><DomainRecords /><p className="workspace-notice">These records are examples. Your platform provides the production values during provisioning.</p></WorkspaceCard>
      <span role="status" className="visually-hidden">{notice}</span>
      {adding && <WorkspaceFormDialog title="Add custom domain" note="Domains are saved locally with pending verification." fields={[
        { name: 'hostname', label: 'Hostname', required: true, maxLength: 253 },
        { name: 'owner', label: 'Assigned to', value: 'Reseller workspace', options: ['Reseller workspace', ...schools.map(({ name }) => name)], required: true },
      ]} onClose={() => setAdding(false)} onSave={addDomain} submitLabel="Save domain" />}
      {selected && <PortfolioDialog title={selected.hostname} onClose={() => select(null)}><p className="portfolio-dialog-note">{selected.owner} · {selected.type} domain</p><WorkspaceStatus status={selected.verified ? 'Verified' : 'Pending'} />{!selected.verified && <><DomainRecords domain={selected.hostname} /><p className="workspace-notice">Ask your platform provider for the exact DNS records to verify this domain.</p></>}</PortfolioDialog>}
    </div>
  )
}
