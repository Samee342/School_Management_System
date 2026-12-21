import React, { useEffect, useRef, useState } from 'react'
import { Icon } from '../Icon'
import { formatDate, formatNpr, getLicenseAllocation, licenseCapacity, plans, readLicenseRequests, saveLicenseRequest } from '../portfolio'
import '../plans-and-licenses.css'

const planDetails = {
  Basic: {
    icon: 'graduation',
    description: 'Core school management for small schools',
    studentLimit: 'Up to 500',
    features: ['Student & staff management', 'Attendance & timetable', 'Exams & report cards', 'Basic communication (notices)'],
  },
  Standard: {
    icon: 'layers',
    description: 'Complete ERP for growing schools',
    studentLimit: 'Up to 2,000',
    features: ['All Basic features', 'Fees & payments management', 'Library & inventory', 'Parent portal & mobile access'],
  },
  Professional: {
    icon: 'award',
    description: 'Advanced management for large schools',
    studentLimit: 'Up to 5,000',
    features: ['All Standard features', 'HR & payroll management', 'Advanced reporting & analytics', 'Multi-branch (campus) support'],
  },
}

function LicenseProgress({ label, used, allocated }) {
  return (
    <progress
      className="license-progress"
      aria-label={label}
      aria-valuetext={`${used} of ${allocated} licenses in use`}
      max={allocated}
      value={Math.min(used, allocated)}
    />
  )
}

function ResellerPlan({ used, available, openRequest }) {
  return (
    <section className="card reseller-plan" aria-label="Current reseller plan">
      <div className="reseller-plan-details">
        <div className="plan-icon"><Icon name="layers" size={34} /></div>
        <div>
          <p>Current reseller plan</p>
          <h2>Business Partner</h2>
          <p>Yearly contract</p>
        </div>
      </div>
      <div className="reseller-plan-usage">
        <p><strong>{used}</strong> of <strong>{licenseCapacity}</strong> allocated licenses</p>
        <div className="reseller-plan-meter">
          <LicenseProgress label="Total license utilization" used={used} allocated={licenseCapacity} />
          <strong className="license-available">{available} available</strong>
        </div>
      </div>
      <div className="reseller-plan-action">
        <button className="primary-button" type="button" onClick={openRequest}>Request more licenses</button>
      </div>
    </section>
  )
}

function PlanCard({ plan, used }) {
  const { icon, description, studentLimit, features } = planDetails[plan]

  return (
    <article className="card school-plan">
      <header className="school-plan-heading">
        <div className="plan-icon"><Icon name={icon} size={29} /></div>
        <div><h2>{plan}</h2><p>{description}</p></div>
      </header>
      <div className="school-plan-price"><span>Annual wholesale cost</span><strong>{formatNpr(plans[plan])}</strong></div>
      <ul className="school-plan-features">
        {features.map((feature) => <li key={feature}><Icon name="check" size={17} />{feature}</li>)}
      </ul>
      <dl className="school-plan-details">
        <div><dt>Student limit</dt><dd>{studentLimit}</dd></div>
        <div><dt>Schools using licenses</dt><dd>{used}</dd></div>
      </dl>
    </article>
  )
}

function Utilization({ plan, used, allocated }) {
  return (
    <div className="allocation-utilization">
      <span>{used} / {allocated} ({(used / allocated * 100).toFixed(1)}%)</span>
      <LicenseProgress label={`${plan} license utilization`} used={used} allocated={allocated} />
    </div>
  )
}

function LicenseAllocation({ allocations, totalUsed, totalAvailable }) {
  const effectiveDate = '2025-01-01'

  return (
    <section className="card allocation-panel" aria-labelledby="allocation-title">
      <header className="allocation-heading">
        <h2 id="allocation-title">License allocation ({licenseCapacity} total)</h2>
        <p>Effective date <time dateTime={effectiveDate}>{formatDate(effectiveDate)}</time></p>
      </header>
      <div className="table-scroll allocation-scroll" tabIndex={0} role="region" aria-label="License allocation table">
        <table className="allocation-table" aria-labelledby="allocation-title">
          <thead>
            <tr><th scope="col">Plan</th><th scope="col">Allocated licenses</th><th scope="col">Schools using licenses</th><th scope="col">Utilization</th><th scope="col">Available</th></tr>
          </thead>
          <tbody>
            {allocations.map(({ plan, allocated, used, available }) => (
              <tr key={plan}>
                <th scope="row">{plan}</th><td>{allocated}</td><td>{used}</td>
                <td><Utilization plan={plan} used={used} allocated={allocated} /></td>
                <td><strong className="license-available">{available}</strong>{used > allocated && <small className="allocation-overage">{used - allocated} over allocation</small>}</td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr><th scope="row">Total</th><td>{licenseCapacity}</td><td>{totalUsed}</td><td><Utilization plan="Combined" used={totalUsed} allocated={licenseCapacity} /></td><td className="license-available">{totalAvailable}</td></tr>
          </tfoot>
        </table>
      </div>
    </section>
  )
}

function RequestLicenseDialog({ onClose, onSave }) {
  const dialog = useRef(null)
  const [error, setError] = useState('')

  useEffect(() => { dialog.current.showModal() }, [])

  function submit(event) {
    event.preventDefault()
    const values = new FormData(event.currentTarget)
    try {
      onSave(saveLicenseRequest(values.get('plan'), Number(values.get('quantity'))))
      dialog.current.close()
    } catch (failure) {
      setError(failure.message)
    }
  }

  return (
    <dialog className="license-request-dialog" ref={dialog} onClose={onClose} aria-labelledby="license-request-title" aria-describedby="license-request-note">
      <header>
        <h2 id="license-request-title">Request more licenses</h2>
        <button className="icon-button" type="button" onClick={() => dialog.current.close()} aria-label="Close license request"><Icon name="close" /></button>
      </header>
      <p id="license-request-note">Requests are saved in this browser.</p>
      <form onSubmit={submit} onChange={() => setError('')}>
        <label>School plan<select name="plan" defaultValue="" required autoFocus><option value="" disabled>Select a plan</option>{Object.keys(plans).map((plan) => <option key={plan}>{plan}</option>)}</select></label>
        <label>Additional licenses<input name="quantity" type="number" defaultValue="1" min="1" step="1" required /></label>
        {error && <p className="form-error" role="alert">{error}</p>}
        <div className="form-actions"><button className="secondary-button" type="button" onClick={() => dialog.current.close()}>Cancel</button><button className="primary-button" type="submit">Save request</button></div>
      </form>
    </dialog>
  )
}

export function PlansAndLicenses({ schools }) {
  const allocations = getLicenseAllocation(schools)
  const used = schools.length
  const available = Math.max(licenseCapacity - used, 0)
  const [requestOpen, setRequestOpen] = useState(false)
  const [requests, setRequests] = useState(readLicenseRequests)
  const [announcement, setAnnouncement] = useState('')

  function recordRequest(updated) {
    setRequests(updated)
    setAnnouncement(`${updated[0].plan} license request saved to this browser.`)
  }

  return (
    <div className="plans-page">
      <header className="page-heading"><div><h1>Plans &amp; Licenses</h1><p>Manage your reseller plan, license allocation, and available plans for your schools.</p></div></header>
      <ResellerPlan used={used} available={available} openRequest={() => setRequestOpen(true)} />
      <div className="school-plans" aria-label="School plans">{allocations.map(({ plan, used: planUsed }) => <PlanCard key={plan} plan={plan} used={planUsed} />)}</div>
      <LicenseAllocation allocations={allocations} totalUsed={used} totalAvailable={available} />
      {requests.length > 0 && <section className="card panel">
        <div className="panel-heading"><h2>Saved license requests</h2></div>
        <ul className="section-list">{requests.map(({ id, plan, quantity, date }) => <li key={id}><strong>{plan} · {quantity} {quantity === 1 ? 'license' : 'licenses'}</strong><time dateTime={date}>{formatDate(date)}</time></li>)}</ul>
      </section>}
      <span className="visually-hidden" role="status">{announcement}</span>
      {requestOpen && <RequestLicenseDialog onClose={() => setRequestOpen(false)} onSave={recordRequest} />}
    </div>
  )
}
