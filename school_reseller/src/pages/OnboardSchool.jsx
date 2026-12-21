import React, { useEffect, useRef, useState } from 'react'
import { Icon } from '../Icon'
import { formatDate, formatNpr, formatNumber, getLicenseAllocation, licenseCapacity, normalizeSchoolDomain, plans, portfolioDate, shiftMonths, studentLimits } from '../portfolio'

const steps = ['School details', 'Plan & licenses', 'Domain & branding', 'Review']

const schoolFields = [
  { name: 'legalName', label: 'School legal name', placeholder: 'Sunrise Public Secondary School', span: 3 },
  { name: 'displayName', label: 'Display name', placeholder: 'Sunrise Public School', span: 3 },
  { name: 'code', label: 'School code', placeholder: 'SPS001', span: 2 },
  { name: 'email', label: 'Email', type: 'email', placeholder: 'info@school.edu.np', span: 2 },
  { name: 'phone', label: 'Phone', type: 'tel', placeholder: '+977-1-4567890', span: 2 },
  { name: 'province', label: 'Province', suggestions: ['Bagmati Province', 'Gandaki Province', 'Koshi Province', 'Lumbini Province', 'Madhesh Province', 'Karnali Province', 'Sudurpashchim Province'], placeholder: 'Bagmati Province', span: 2 },
  { name: 'district', label: 'District', placeholder: 'Kathmandu', span: 2 },
  { name: 'municipality', label: 'Municipality', placeholder: 'Kathmandu Metropolitan City', span: 2 },
  { name: 'address', label: 'Address', placeholder: 'Street address', span: 6 },
]

const contactFields = [
  { name: 'adminName', label: 'Admin contact name', placeholder: 'Full name', span: 3 },
  { name: 'adminEmail', label: 'Admin contact email', type: 'email', placeholder: 'admin@school.edu.np', span: 3 },
]

const initialDraft = { billingCycle: 'Annual', start: portfolioDate, accent: '#ea6100' }

function SchoolFields({ fields, draft, update }) {
  return (
    <div className="wizard-fields">
      {fields.map(({ name, label, type = 'text', placeholder, suggestions, span }) => (
        <label className="wizard-field" style={{ '--field-span': span }} key={name}>
          <span>{label} <b aria-hidden="true">*</b></span>
          <input className="portfolio-input" name={name} type={type} placeholder={placeholder} value={draft[name] ?? ''} onChange={(event) => update(name, event.target.value)} list={suggestions ? `${name}-options` : undefined} maxLength={name === 'address' ? 200 : 120} required />
          {suggestions && <datalist id={`${name}-options`}>{suggestions.map((suggestion) => <option key={suggestion} value={suggestion} />)}</datalist>}
        </label>
      ))}
    </div>
  )
}

function PlanFields({ allocations, draft, update }) {
  return (
    <div className="wizard-fields">
      <label className="wizard-field" style={{ '--field-span': 3 }}><span>School plan <b aria-hidden="true">*</b></span>
        <select className="portfolio-input" name="plan" value={draft.plan ?? ''} onChange={(event) => update('plan', event.target.value)} required>
          <option value="" disabled>Select a plan</option>
          {allocations.map(({ plan, available }) => <option key={plan} value={plan} disabled={!available}>{plan} · {formatNpr(plans[plan])} per year{available ? '' : ' (full)'}</option>)}
        </select>
      </label>
      <label className="wizard-field" style={{ '--field-span': 3 }}><span>Billing cycle <b aria-hidden="true">*</b></span>
        <select className="portfolio-input" name="billingCycle" value={draft.billingCycle} onChange={(event) => update('billingCycle', event.target.value)} required><option>Annual</option><option>Monthly</option></select>
      </label>
      <label className="wizard-field" style={{ '--field-span': 3 }}><span>Student licenses <b aria-hidden="true">*</b></span>
        <input className="portfolio-input" name="seats" type="number" min="1" max={studentLimits[draft.plan]} step="1" value={draft.seats ?? ''} onChange={(event) => update('seats', event.target.value)} required />
        {draft.plan && <small>{draft.plan} supports up to {formatNumber(studentLimits[draft.plan])} students.</small>}
      </label>
      <label className="wizard-field" style={{ '--field-span': 3 }}><span>Subscription start date <b aria-hidden="true">*</b></span>
        <input className="portfolio-input" name="start" type="date" value={draft.start} onChange={(event) => update('start', event.target.value)} required />
      </label>
      <label className="wizard-field" style={{ '--field-span': 3 }}>Annual retail price (NPR)
        <input className="portfolio-input" name="retailPrice" type="number" min="0.01" step="0.01" placeholder="Optional" value={draft.retailPrice ?? ''} onChange={(event) => update('retailPrice', event.target.value)} />
      </label>
    </div>
  )
}

function DomainFields({ draft, update }) {
  return (
    <div className="wizard-fields">
      <label className="wizard-field" style={{ '--field-span': 3 }}>Custom school domain
        <input className="portfolio-input" name="domain" placeholder="school.edu.np" value={draft.domain ?? ''} onChange={(event) => update('domain', event.target.value)} maxLength={253} />
        <small>Optional. New domains are saved as unverified.</small>
      </label>
      <label className="wizard-field" style={{ '--field-span': 3 }}>School brand name
        <input className="portfolio-input" name="brandName" value={draft.brandName ?? ''} placeholder={draft.displayName} maxLength={120} onChange={(event) => update('brandName', event.target.value)} />
      </label>
      <label className="wizard-field" style={{ '--field-span': 3 }}>Brand color
        <input className="portfolio-input" name="accent" type="color" value={draft.accent} onChange={(event) => update('accent', event.target.value)} />
      </label>
    </div>
  )
}

function Review({ draft }) {
  const groups = [
    { title: 'School', fields: [['Legal name', draft.legalName], ['Display name', draft.displayName], ['School code', draft.code], ['Address', `${draft.address}, ${draft.municipality}, ${draft.district}, ${draft.province}`], ['School contact', `${draft.email} · ${draft.phone}`], ['Admin contact', `${draft.adminName} · ${draft.adminEmail}`]] },
    { title: 'Subscription', fields: [['Plan', draft.plan], ['Billing cycle', draft.billingCycle], ['Student licenses', formatNumber(Number(draft.seats))], ['Start date', formatDate(draft.start)], ['Renewal date', formatDate(shiftMonths(draft.start, draft.billingCycle === 'Monthly' ? 1 : 12))], ['Annual amount', formatNpr(draft.retailPrice ? Number(draft.retailPrice) : plans[draft.plan])]] },
    { title: 'Domain & branding', fields: [['School domain', draft.domain || '—'], ['Brand name', draft.brandName || draft.displayName], ['Brand color', draft.accent]] },
  ]

  return <div className="wizard-review">{groups.map(({ title, fields }) => (
    <section key={title}><h3>{title}</h3><dl className="portfolio-details">{fields.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl></section>
  ))}</div>
}

function OnboardingSummary({ total, available, draft }) {
  return (
    <aside className="card wizard-summary" aria-label="Onboarding summary">
      <header><div className="metric-icon"><Icon name="school" size={27} /></div><h2>Onboarding summary</h2></header>
      <div className="wizard-capacity"><p>License capacity</p><strong>{total} / {licenseCapacity}</strong><progress className="license-progress" value={Math.min(total, licenseCapacity)} max={licenseCapacity} aria-label="License capacity in use" /></div>
      <dl>
        <div><dt>Available licenses</dt><dd>{available}</dd></div>
        {draft.plan && <div><dt>Selected plan</dt><dd>{draft.plan}</dd></div>}
        <div><dt>Initial status</dt><dd>Pending</dd></div>
      </dl>
    </aside>
  )
}

export function OnboardSchool({ schools, available, onSave }) {
  const [step, setStep] = useState(0)
  const [draft, setDraft] = useState(initialDraft)
  const [error, setError] = useState('')
  const heading = useRef(null)
  const allocations = getLicenseAllocation(schools)

  useEffect(() => {
    if (step > 0) heading.current.focus()
  }, [step])

  function update(name, value) {
    setDraft((current) => ({ ...current, [name]: value, ...(name === 'plan' ? { seats: studentLimits[value] } : {}) }))
    setError('')
  }

  function move(nextStep) {
    setError('')
    setStep(nextStep)
    window.scrollTo(0, 0)
  }

  function submit(event) {
    event.preventDefault()
    try {
      if (step === 0) {
        const details = Object.fromEntries([...schoolFields, ...contactFields].map(({ name }) => [name, (draft[name] ?? '').trim()]))
        if (Object.values(details).some((value) => !value)) throw new Error('Complete all required school and contact fields.')
        if (schools.some(({ name }) => name.toLowerCase() === details.displayName.toLowerCase())) throw new Error('A school with that display name already exists.')
        if (schools.some(({ code }) => code?.toLowerCase() === details.code.toLowerCase())) throw new Error('A school with that code already exists.')
        setDraft((current) => ({ ...current, ...details }))
      }
      if (step === 1 && !allocations.find(({ plan }) => plan === draft.plan)?.available) throw new Error('Choose a plan with an available license.')
      if (step === 2) {
        const domain = normalizeSchoolDomain(draft.domain ?? '')
        if (domain && schools.some((school) => school.domain === domain)) throw new Error('That domain is already in use by another school.')
        setDraft((current) => ({ ...current, domain }))
      }
      if (step === 3) {
        onSave({ ...draft, id: crypto.randomUUID(), name: draft.displayName, location: `${draft.municipality}, ${draft.district}, Nepal`, renewal: shiftMonths(draft.start, draft.billingCycle === 'Monthly' ? 1 : 12), seats: Number(draft.seats), retailPrice: draft.retailPrice ? Number(draft.retailPrice) : undefined, students: 0, status: 'Pending' })
      } else {
        move(step + 1)
      }
    } catch (failure) {
      setError(failure.message)
    }
  }

  return (
    <div className="portfolio-page onboarding-page">
      <header className="page-heading"><div><h1>Onboard school</h1><p>Add a school to your portfolio, assign its plan and licenses, and set its domain and branding.</p></div></header>
      <ol className="wizard-steps" aria-label="Onboarding steps">
        {steps.map((label, index) => <li key={label} aria-current={index === step ? 'step' : undefined} data-complete={index < step || undefined}>
          {index < step ? <button type="button" className="wizard-step" onClick={() => move(index)}><span>{index + 1}</span>{label}</button> : <span className="wizard-step"><span>{index + 1}</span>{label}</span>}
        </li>)}
      </ol>
      <form className="onboarding-form" onSubmit={submit}>
        <div className="wizard-layout">
          <section className="card wizard-panel">
            <h2 ref={heading} tabIndex={-1}>{steps[step]}</h2>
            {available === 0 ? <p className="wizard-empty">All licenses are in use. <a className="text-link" href="#licenses">View plans and licenses</a></p> : <>
              {step === 0 && <><SchoolFields fields={schoolFields} draft={draft} update={update} /><div className="wizard-contact"><h3>Admin contact</h3><SchoolFields fields={contactFields} draft={draft} update={update} /></div></>}
              {step === 1 && <PlanFields allocations={allocations} draft={draft} update={update} />}
              {step === 2 && <DomainFields draft={draft} update={update} />}
              {step === 3 && <Review draft={draft} />}
              {error && <p className="form-error wizard-error" role="alert">{error}</p>}
            </>}
          </section>
          <OnboardingSummary total={schools.length} available={available} draft={draft} />
        </div>
        <footer className="wizard-footer">
          <div><a className="secondary-button" href="#schools">Cancel</a>{step > 0 && <button className="secondary-button" type="button" onClick={() => move(step - 1)}>Back</button>}</div>
          <button className="primary-button" type="submit" disabled={!available}>{step === 3 ? 'Onboard school' : `Next: ${steps[step + 1]}`}</button>
        </footer>
      </form>
    </div>
  )
}
