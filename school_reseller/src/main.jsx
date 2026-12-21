import React, { useEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { Icon } from './Icon'
import { ResellerPage } from './ResellerPages'
import {
  addSchool, formatDate, getPortfolio, getRevenueView,
  periods, readPortfolioSchools, saveSubscriptionRenewal,
} from './portfolio'
import './styles.css'
import './portfolio-pages.css'
import './workspace-pages.css'

const navigation = [
  { id: 'overview', label: 'Overview', icon: 'home' },
  { id: 'schools', label: 'My Schools', icon: 'school' },
  { id: 'onboard', label: 'Onboard School', icon: 'onboard' },
  { id: 'subscriptions', label: 'Subscriptions', icon: 'layers' },
  { id: 'licenses', label: 'Plans & Licenses', icon: 'tag' },
  { id: 'invoices', label: 'Invoices & Payments', icon: 'invoice' },
  { id: 'earnings', label: 'Earnings', icon: 'chart' },
  { id: 'branding', label: 'White-label Branding', icon: 'palette' },
  { id: 'domains', label: 'Custom Domains', icon: 'globe' },
  { id: 'team', label: 'Team Members', icon: 'users' },
  { id: 'support', label: 'Support', icon: 'support' },
  { id: 'settings', label: 'Settings', icon: 'settings' },
]

const readRoute = () => location.hash.slice(1)
const mobileSidebarQuery = '(max-width: 720px)'

function Sidebar({ section, drawerOpen, closeDrawer, closeButtonRef }) {
  return (
    <>
      {drawerOpen && <button className="drawer-backdrop" type="button" tabIndex={-1} aria-label="Close sidebar" onClick={closeDrawer} />}
      <aside className={`sidebar${drawerOpen ? ' sidebar-open' : ''}`} id="partner-sidebar" role={drawerOpen ? 'dialog' : undefined} aria-modal={drawerOpen || undefined} aria-label="Partner sidebar">
        <button ref={closeButtonRef} className="icon-button sidebar-close" type="button" aria-label="Close sidebar" onClick={closeDrawer}><Icon name="close" size={20} /></button>
        <a className="brand" href="#overview" onClick={closeDrawer}>
          <span className="brand-mark" aria-hidden="true" />
          <strong>Reseller Portal</strong>
          <span>Partner workspace</span>
        </a>
        <nav className="main-nav" aria-label="Partner workspace">
          {navigation.map(({ id, label, icon }) => (
            <a key={id} href={`#${id}`} aria-current={id === section.id ? 'page' : undefined} onClick={closeDrawer}>
              <Icon name={icon} size={19} />{label}
            </a>
          ))}
        </nav>
      </aside>
    </>
  )
}

function closePopover(event) {
  event.currentTarget.closest('details').open = false
}

function TopBar({ section, period, setPeriod, upcoming, sidebarExpanded, toggleSidebar, sidebarButtonRef }) {
  const sidebarAction = sidebarExpanded ? 'Close sidebar' : 'Open sidebar'

  return (
    <header className="topbar">
      <div className="topbar-start">
        <button ref={sidebarButtonRef} className="icon-button sidebar-toggle" type="button" aria-label={sidebarAction} title={sidebarAction} aria-expanded={sidebarExpanded} aria-controls="partner-sidebar" onClick={toggleSidebar}>
          <Icon name={sidebarExpanded ? 'sidebar-close' : 'menu'} size={21} />
        </button>
        <nav className="breadcrumbs" aria-label="Breadcrumb"><a href="#overview">Partner</a><span aria-hidden="true">/</span><span aria-current="page">{section.label}</span></nav>
      </div>
      <div className="topbar-actions">
        {['overview', 'schools', 'subscriptions', 'earnings'].includes(section.id) && <label className="period-control">
          <span>Period</span><select className="period-select" aria-label="Period" value={period} onChange={(event) => setPeriod(event.target.value)}>
            {periods.map(({ id, label }) => <option key={id} value={id}>{label}</option>)}
          </select>
        </label>}
        <span className="topbar-divider" />
        <details className="popover notifications" name="partner-header-menu">
          <summary className="icon-button" aria-label="Notifications"><Icon name="bell" size={21} />{upcoming.length > 0 && <span className="notification-dot" />}</summary>
          <div className="popover-panel notification-panel">
            <strong>Upcoming renewals</strong>
            <ul>{upcoming.slice(0, 3).map(({ id, name, renewal }) => <li key={id}>{name}<time dateTime={renewal}>{formatDate(renewal)}</time></li>)}</ul>
            <a href="#subscriptions" onClick={closePopover}>View subscriptions</a>
          </div>
        </details>
        <span className="topbar-divider" />
        <details className="popover account" name="partner-header-menu">
          <summary className="account-button" aria-label="Reseller Admin account"><span className="avatar" aria-hidden="true">RA</span><span className="account-name">Reseller Admin</span><Icon name="chevron" size={15} /></summary>
          <div className="popover-panel"><a href="#settings" onClick={closePopover}>Settings</a></div>
        </details>
      </div>
    </header>
  )
}

function App() {
  const [route, setRoute] = useState(readRoute)
  const [period, setPeriod] = useState(periods[0].id)
  const [mobileSidebar, setMobileSidebar] = useState(() => typeof window !== 'undefined' && window.matchMedia(mobileSidebarQuery).matches)
  const [desktopSidebarOpen, setDesktopSidebarOpen] = useState(true)
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [schools, setSchools] = useState(readPortfolioSchools)
  const [announcement, setAnnouncement] = useState('')
  const sidebarButton = useRef(null)
  const closeButton = useRef(null)
  const wasDrawerOpen = useRef(false)
  const [sectionId, query] = route.split('?', 2)
  const section = navigation.find(({ id }) => id === sectionId) ?? navigation[0]
  const subscriptionQuery = new URLSearchParams(query).get('school') ?? ''
  const portfolio = getPortfolio(schools)
  const sidebarExpanded = mobileSidebar ? drawerOpen : desktopSidebarOpen

  useEffect(() => {
    const media = window.matchMedia(mobileSidebarQuery)
    function syncViewport(event) {
      setMobileSidebar(event.matches)
      setDrawerOpen(false)
    }
    function syncSection() {
      setRoute(readRoute())
      setDrawerOpen(false)
      window.scrollTo(0, 0)
    }
    const syncSchools = () => setSchools(readPortfolioSchools())
    media.addEventListener('change', syncViewport)
    window.addEventListener('hashchange', syncSection)
    window.addEventListener('storage', syncSchools)
    return () => {
      media.removeEventListener('change', syncViewport)
      window.removeEventListener('hashchange', syncSection)
      window.removeEventListener('storage', syncSchools)
    }
  }, [])

  useEffect(() => {
    if (!drawerOpen) {
      if (wasDrawerOpen.current) sidebarButton.current?.focus()
      wasDrawerOpen.current = false
      return
    }

    wasDrawerOpen.current = true
    closeButton.current?.focus()
    function closeOnEscape(event) {
      if (event.key === 'Escape') setDrawerOpen(false)
    }
    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [drawerOpen])

  function toggleSidebar() {
    if (mobileSidebar) setDrawerOpen((open) => !open)
    else setDesktopSidebarOpen((open) => !open)
  }

  function onboard(school) {
    addSchool(school)
    setSchools(readPortfolioSchools())
    setAnnouncement(`${school.name} was onboarded.`)
    location.hash = 'schools'
  }

  function renew(school) {
    const updated = saveSubscriptionRenewal(school.id, school)
    setSchools(updated)
    setAnnouncement(`Subscription for ${school.name} saved.`)
  }

  return (
    <div className={`app-shell${desktopSidebarOpen ? '' : ' sidebar-collapsed'}`}>
      <Sidebar section={section} drawerOpen={drawerOpen} closeDrawer={() => setDrawerOpen(false)} closeButtonRef={closeButton} />
      <div className="workspace" inert={drawerOpen || undefined}>
        <TopBar section={section} period={period} setPeriod={setPeriod} upcoming={portfolio.upcoming} sidebarExpanded={sidebarExpanded} toggleSidebar={toggleSidebar} sidebarButtonRef={sidebarButton} />
        <main className="main-content">
          <ResellerPage key={section.id === 'subscriptions' ? subscriptionQuery : section.id} id={section.id} schools={schools} portfolio={portfolio} revenue={getRevenueView(period)} period={period} initialQuery={subscriptionQuery} available={portfolio.available} onSave={onboard} onRenew={renew} />
        </main>
      </div>
      <span className="visually-hidden" role="status">{announcement}</span>
    </div>
  )
}

createRoot(document.getElementById('root')).render(<App />)
