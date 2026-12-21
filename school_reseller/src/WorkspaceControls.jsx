import React, { useEffect, useState } from 'react'
import { Icon } from './Icon'
import { PortfolioDialog } from './PortfolioControls'
import { readWorkspaceData, saveWorkspaceData } from './workspace-data'

export function useWorkspaceData(key, initial) {
  const [data, setData] = useState(() => readWorkspaceData(key, initial))
  const refresh = () => setData(readWorkspaceData(key, initial))

  useEffect(() => {
    function sync(event) {
      if (event.key === `school-reseller.${key}` || event.key === null) setData(readWorkspaceData(key, initial))
    }
    window.addEventListener('storage', sync)
    return () => window.removeEventListener('storage', sync)
  }, [key, initial])

  function save(update) {
    const next = typeof update === 'function' ? update(readWorkspaceData(key, initial)) : update
    setData(saveWorkspaceData(key, next))
  }

  return [data, save, refresh]
}

export function WorkspaceHeading({ title, description, children }) {
  return <header className="page-heading"><div><h1>{title}</h1><p>{description}</p></div>{children}</header>
}

export function WorkspaceCard({ title, children }) {
  return <section className="card workspace-card"><h2>{title}</h2>{children}</section>
}

export function WorkspaceTable({ label, columns, rows }) {
  return (
    <div className="card workspace-table table-scroll" tabIndex={0} role="region" aria-label={`${label} table`}>
      <table className="portfolio-table" aria-label={label}>
        <thead><tr>{columns.map((column) => <th scope="col" key={column}>{column}</th>)}</tr></thead>
        <tbody>
          {rows.map(({ id, cells }) => <tr key={id}><th scope="row">{cells[0]}</th>{cells.slice(1).map((cell, index) => <td key={columns[index + 1]}>{cell}</td>)}</tr>)}
          {!rows.length && <tr><td colSpan={columns.length} className="portfolio-empty">No matching records.</td></tr>}
        </tbody>
      </table>
    </div>
  )
}

export function WorkspaceStatus({ status }) {
  return <span className="portfolio-badge workspace-status" data-status={status}>{status}</span>
}

export function WorkspaceInput({ field }) {
  const { type = 'text', options, label, name, value, required, min, step, maxLength = 200 } = field
  return (
    <label className={`workspace-field${type === 'textarea' ? ' workspace-field-wide' : ''}`}>
      <span>{label}{required && <b aria-hidden="true"> *</b>}</span>
      {options ? <select className="portfolio-input" name={name} defaultValue={value ?? ''} required={required}>
        {value === undefined && <option value="" disabled>Select {label.toLowerCase()}</option>}
        {options.map((option) => <option key={option}>{option}</option>)}
      </select> : type === 'textarea' ? <textarea className="portfolio-input" name={name} rows="3" defaultValue={value} required={required} maxLength={maxLength} /> :
        <input className="portfolio-input" name={name} type={type} defaultValue={value} required={required} min={min} step={step} maxLength={maxLength} />}
    </label>
  )
}

export function WorkspaceFormDialog({ title, note, fields, submitLabel, onClose, onSave }) {
  const [error, setError] = useState('')

  function submit(event) {
    event.preventDefault()
    const values = Object.fromEntries([...new FormData(event.currentTarget)].map(([name, value]) => [name, String(value).trim()]))
    if (fields.some(({ name, required }) => required && !values[name])) {
      setError('Complete the required fields.')
      return
    }
    try {
      onSave(values)
      onClose()
    } catch (failure) {
      setError(failure.message)
    }
  }

  return (
    <PortfolioDialog title={title} onClose={onClose}>
      {note && <p className="portfolio-dialog-note">{note}</p>}
      <form className="workspace-form" onSubmit={submit} onChange={() => setError('')}>
        {fields.map((field) => <WorkspaceInput key={field.name} field={field} />)}
        {error && <p className="form-error" role="alert">{error}</p>}
        <div className="form-actions"><button className="secondary-button" type="button" onClick={onClose}>Cancel</button><button className="primary-button" type="submit">{submitLabel}</button></div>
      </form>
    </PortfolioDialog>
  )
}

export function WorkspaceAction({ children, icon, onClick }) {
  return <button className="primary-button" type="button" onClick={onClick}>{icon && <Icon name={icon} size={18} />}{children}</button>
}
