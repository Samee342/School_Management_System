import React, { useState } from 'react'
import { FieldSelect, PortfolioDialog, PortfolioMetrics, SearchField } from '../PortfolioControls'
import { WorkspaceAction, WorkspaceCard, WorkspaceFormDialog, WorkspaceHeading, WorkspaceStatus, WorkspaceTable, useWorkspaceData } from '../WorkspaceControls'
import { ticketSamples } from '../workspace-data'

const statuses = ['Open', 'In progress', 'Resolved']
const statusOptions = statuses.map((status) => [status, status])
const guides = {
  'School provisioning guide': 'Open Onboard School, enter the school and administrator details, and select a plan with an available license. Review the record and save it. Find the pending record in Subscriptions when you are ready to activate it locally.',
  'Domain verification guide': 'Add the hostname in Custom Domains. Your platform provider generates the DNS ownership record and CNAME target. Apply the values from your provider to complete production verification.',
}

export function Support({ schools }) {
  const [tickets, saveTickets] = useWorkspaceData('tickets', ticketSamples)
  const [search, setSearch] = useState('')
  const [status, setStatus] = useState('')
  const [creating, setCreating] = useState('')
  const [selectedId, setSelectedId] = useState('')
  const [guide, setGuide] = useState('')
  const [notice, setNotice] = useState('')
  const selected = tickets.find(({ id }) => id === selectedId)
  const visible = tickets.filter((ticket) => (!status || ticket.status === status) && `${ticket.id} ${ticket.subject} ${ticket.school}`.toLowerCase().includes(search.trim().toLowerCase()))

  function createTicket(values) {
    const id = `TKT-${crypto.randomUUID().slice(0, 8).toUpperCase()}`
    saveTickets((current) => [{ ...values, id, status: 'Open', updated: 'Today' }, ...current])
    setSearch('')
    setStatus('')
    setNotice(`Ticket ${id} saved in this browser.`)
  }

  function changeStatus({ status }) {
    saveTickets((current) => current.map((ticket) => ticket.id === selectedId ? { ...ticket, status, updated: 'Today' } : ticket))
    setNotice(`Ticket ${selectedId} updated.`)
  }

  return (
    <div className="portfolio-page workspace-page">
      <WorkspaceHeading title="Support" description="Track school requests and manage support tickets."><WorkspaceAction icon="plus" onClick={() => setCreating('ticket')}>New ticket</WorkspaceAction></WorkspaceHeading>
      <PortfolioMetrics label="Support totals" cards={[
        { title: 'Total tickets', value: tickets.length, icon: 'invoice' }, ...statuses.map((status, index) => ({ title: status, value: tickets.filter((ticket) => ticket.status === status).length, icon: ['calendar', 'reset', 'verified'][index] })),
      ]} />
      <div className="workspace-toolbar"><SearchField value={search} onChange={setSearch} placeholder="Search tickets" /><FieldSelect label="Status" value={status} onChange={setStatus} options={statusOptions} emptyLabel="All statuses" /></div>
      <WorkspaceTable label="Support tickets" columns={['Ticket', 'Subject', 'School', 'Priority', 'Updated', 'Status', 'Action']} rows={visible.map((ticket) => ({ id: ticket.id, cells: [ticket.id, ticket.subject, ticket.school, ticket.priority, ticket.updated, <WorkspaceStatus status={ticket.status} />, <button className="renew-button" type="button" onClick={() => setSelectedId(ticket.id)}>View</button>] }))} />
      <div className="workspace-grid workspace-grid-equal">
        <WorkspaceCard title="Knowledge base"><ul className="section-list">{Object.keys(guides).map((title) => <li key={title}><strong>{title}</strong><button type="button" className="workspace-link" onClick={() => setGuide(title)}>Read guide</button></li>)}</ul></WorkspaceCard>
        <WorkspaceCard title="Platform support"><p className="workspace-caption">For account, billing, and technical escalations.</p><button className="secondary-button" type="button" onClick={() => setCreating('platform')}>Draft support request</button></WorkspaceCard>
      </div>
      <span className="visually-hidden" role="status">{notice}</span>
      {creating && <WorkspaceFormDialog title={creating === 'platform' ? 'Draft platform support request' : 'New support ticket'} note="This ticket is saved in the local workspace." fields={[
        { name: 'subject', label: 'Subject', required: true }, { name: 'school', label: 'School', options: ['Workspace', ...schools.map(({ name }) => name)], value: 'Workspace', required: true },
        { name: 'priority', label: 'Priority', options: ['Low', 'Medium', 'High'], value: 'Medium', required: true }, { name: 'description', label: 'Describe the issue', type: 'textarea', required: true, maxLength: 1200 },
      ]} onClose={() => setCreating('')} onSave={createTicket} submitLabel="Save ticket" />}
      {selected && <WorkspaceFormDialog title={`${selected.id} · ${selected.subject}`} note={selected.description ?? `${selected.school} · ${selected.priority} priority`} fields={[
        { name: 'status', label: 'Status', options: statuses, value: selected.status, required: true },
      ]} onClose={() => setSelectedId('')} onSave={changeStatus} submitLabel="Save status" />}
      {guide && <PortfolioDialog title={guide} onClose={() => setGuide('')}><p className="portfolio-dialog-note">{guides[guide]}</p></PortfolioDialog>}
    </div>
  )
}
