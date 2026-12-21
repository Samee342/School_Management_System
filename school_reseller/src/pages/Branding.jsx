import React, { useState } from 'react'
import { Icon } from '../Icon'
import { WorkspaceCard, WorkspaceHeading, useWorkspaceData } from '../WorkspaceControls'
import { brandDefaults } from '../workspace-data'

function BrandPreview({ brand }) {
  return (
    <div className="brand-preview" style={{ '--preview-primary': brand.primary, '--preview-sidebar': brand.sidebar }}>
      <header>{brand.logo ? <img src={brand.logo} alt="" /> : <Icon name="school" size={23} />}<strong>{brand.name || 'School portal'}</strong></header>
      <div className="brand-preview-body">
        <div className="brand-preview-nav"><strong>Overview</strong><span>Schools</span><span>Subscriptions</span><span>Settings</span></div>
        <div className="brand-preview-content">
          <h3>School overview</h3><p>{brand.welcome}</p>
          <div className="workspace-grid workspace-grid-equal"><div className="brand-preview-tile">Students<strong>1,284</strong></div><div className="brand-preview-tile">Attendance<strong>96.4%</strong></div></div>
          <div className="brand-preview-tile">Monthly collection<div className="brand-preview-progress"><span /></div></div>
        </div>
      </div>
    </div>
  )
}

export function Branding() {
  const [saved, saveBrand] = useWorkspaceData('branding', brandDefaults)
  const [draft, setDraft] = useState(saved)
  const [notice, setNotice] = useState('')
  const [error, setError] = useState('')
  const [reading, setReading] = useState(false)

  function update(event) {
    const { name, value } = event.currentTarget
    setDraft((current) => ({ ...current, [name]: value }))
    setNotice('')
    setError('')
  }

  function loadLogo(event) {
    const file = event.currentTarget.files[0]
    if (!file) return
    setNotice('')
    if (!['image/png', 'image/jpeg', 'image/webp'].includes(file.type) || file.size > 2 * 1024 * 1024) {
      setError('Choose a PNG, JPEG, or WebP image up to 2 MB.')
      event.currentTarget.value = ''
      return
    }
    setReading(true)
    setError('')
    const reader = new FileReader()
    reader.onload = () => setDraft((current) => ({ ...current, logo: reader.result, logoName: file.name }))
    reader.onerror = () => setError('The logo could not be read.')
    reader.onloadend = () => setReading(false)
    reader.readAsDataURL(file)
  }

  function save(event) {
    event.preventDefault()
    try {
      if (!draft.name.trim()) throw new Error('Enter a company display name.')
      saveBrand({ ...draft, name: draft.name.trim() })
      setNotice('Branding saved in this browser.')
      setError('')
    } catch (failure) {
      setError(failure.message)
    }
  }

  return (
    <div className="portfolio-page workspace-page">
      <WorkspaceHeading title="White-label Branding" description="Customize the brand shown to your partner schools."><button className="primary-button" type="submit" form="branding-form" disabled={reading}>Save branding</button></WorkspaceHeading>
      <div className="workspace-grid workspace-grid-equal">
        <WorkspaceCard title="Brand identity">
          <form id="branding-form" className="workspace-form-grid" onSubmit={save}>
            <label className="workspace-field workspace-field-wide">Company display name<input className="portfolio-input" name="name" value={draft.name} onChange={update} maxLength={100} required /></label>
            <div className="workspace-logo workspace-field-wide"><span>Company logo</span><div className="workspace-channel">
              <div className="metric-icon">{draft.logo ? <img src={draft.logo} alt="Company logo" /> : <Icon name="palette" size={21} />}</div>
              <div><strong>{draft.logoName || 'Choose a logo'}</strong><p>PNG, JPEG, or WebP · Up to 2 MB</p></div>
              <label className="secondary-button upload-label">Upload<input type="file" accept="image/png,image/jpeg,image/webp" onChange={loadLogo} disabled={reading} /></label>
            </div></div>
            <label className="workspace-field">Primary color<span className="workspace-color"><input className="portfolio-input" name="primary" type="color" value={draft.primary} onChange={update} />{draft.primary.toUpperCase()}</span></label>
            <label className="workspace-field">Sidebar color<span className="workspace-color"><input className="portfolio-input" name="sidebar" type="color" value={draft.sidebar} onChange={update} />{draft.sidebar.toUpperCase()}</span></label>
            <label className="workspace-field">Support email<input className="portfolio-input" name="email" type="email" value={draft.email} onChange={update} /></label>
            <label className="workspace-field">Support phone<input className="portfolio-input" name="phone" type="tel" value={draft.phone} onChange={update} /></label>
            <label className="workspace-field workspace-field-wide">Login welcome message<textarea className="portfolio-input" name="welcome" rows="3" maxLength={240} value={draft.welcome} onChange={update} /></label>
            {notice && <p className="workspace-field-wide workspace-notice" role="status">{notice}</p>}
            {error && <p className="workspace-field-wide form-error" role="alert">{error}</p>}
          </form>
        </WorkspaceCard>
        <WorkspaceCard title="Live brand preview"><BrandPreview brand={draft} /><p className="workspace-caption">School portal preview using these brand defaults.</p></WorkspaceCard>
      </div>
    </div>
  )
}
