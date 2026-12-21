import React, { useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import {
  Bell, BookOpen, BusFront, CalendarCheck, CalendarDays, ClipboardPlus, Coins,
  FileText, Globe, GraduationCap, House, Layers, LibraryBig, ReceiptText,
  Settings, UsersRound, Warehouse, Wallet, BarChart3,
} from 'lucide-react'
import { AdminDialog, AdminShell, date, useAdminStore } from './AdminUI'
import { SchoolPage } from './SchoolPages'
import { seedSchool } from './school-model'
import { currentYear, previousYear } from './school-data'
import './styles.css'
import './school-workspace.css'

const link = (id, label, icon) => ({ id, label, icon })
const groups = [
  { links: [link('overview', 'Overview', House)] },
  { label: 'Academic', links: [
    link('admissions', 'Admissions', ClipboardPlus), link('students', 'Students', UsersRound),
    link('guardians', 'Parents & Guardians', UsersRound), link('staff', 'Teachers & Staff', GraduationCap),
    link('academic', 'Academic Setup', Layers), link('attendance', 'Attendance', CalendarCheck),
    link('timetable', 'Timetable', CalendarDays), link('exams', 'Examinations', FileText),
    link('homework', 'Homework & Learning', BookOpen),
  ] },
  { label: 'Operations', links: [
    link('fees', 'Fees & Finance', Coins), link('accounts', 'Accounting', BarChart3),
    link('payroll', 'HR & Payroll', Wallet), link('library', 'Library', LibraryBig),
    link('transport', 'Transport', BusFront), link('hostel', 'Hostel', House),
    link('inventory', 'Inventory & Assets', Warehouse),
  ] },
  { label: 'Communication', links: [
    link('notices', 'Notices & Events', CalendarDays), link('documents', 'Documents & ID Cards', FileText),
    link('website', 'Website CMS', Globe), link('reports', 'Reports', ReceiptText), link('settings', 'Settings', Settings),
  ] },
]
const aliases = { teachers: 'staff', academics: 'academic', examinations: 'exams', finance: 'fees', calendar: 'notices' }

function Toolbar({ year, setYear, db }) {
  const notices = db.notices.filter(({ status }) => status === 'Published').slice(0, 3)
  const close = (event) => { event.currentTarget.closest('details').open = false }
  return <div className="topbar-actions">
    <label className="year-control"><span className="year-caption">Academic year</span><select className="year-select" aria-label="Academic year" value={year} onChange={(event) => setYear(event.target.value)}><option>{currentYear}</option><option>{previousYear}</option></select></label>
    <details className="popover notifications" name="school-menus"><summary className="icon-button" aria-label="Notifications"><Bell size={20} />{notices.length > 0 && <span className="notification-dot" />}</summary><div className="popover-panel notification-panel"><strong>Recent notices</strong><ul>{notices.map(({ id, title, date: day }) => <li key={id}>{title}<time dateTime={day}>{date(day)}</time></li>)}</ul><a href="#notices" onClick={close}>View notices</a></div></details>
    <span className="topbar-divider" /><details className="popover account" name="school-menus"><summary className="account-button"><span className="avatar" aria-hidden="true">SA</span><span className="account-name">School Admin</span></summary><div className="popover-panel"><a href="#settings" onClick={close}>School Settings</a></div></details>
  </div>
}

function SchoolWorkspace({ year, setYear }) {
  const [db, commit] = useAdminStore(`school-admin.workspace.${year}`, () => seedSchool(year))
  const [dialog, showDialog] = useState(null)
  const [notice, notify] = useState('')
  useEffect(() => {
    if (!notice) return
    const timer = window.setTimeout(() => notify(''), 3600)
    return () => window.clearTimeout(timer)
  }, [notice])

  return <>
    <AdminShell groups={groups} brand={db.settings.name} subtitle="School administration" breadcrumb="Dashboard" logo={<BookOpen className="brand-mark" size={43} aria-hidden="true" />} aliases={aliases} toolbar={() => <Toolbar year={year} setYear={setYear} db={db} />}>
      {(id) => <SchoolPage key={id} id={id} db={db} commit={commit} showDialog={showDialog} notify={notify} />}
    </AdminShell>
    {dialog && <AdminDialog dialog={dialog} onClose={() => showDialog(null)} />}
    {notice && <p className="admin-toast" role="status">{notice}</p>}
  </>
}

function App() {
  const [year, setYear] = useState(currentYear)
  return <SchoolWorkspace key={year} year={year} setYear={setYear} />
}

createRoot(document.getElementById('root')).render(<App />)
