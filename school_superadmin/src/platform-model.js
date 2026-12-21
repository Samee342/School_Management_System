import { readAddedSchools } from './dashboard-data.js'

export const platformDate = '2026-12-18'
export const schoolStatuses = ['Active', 'Grace period', 'Suspended']
export const userRoles = ['Super Admin', 'Operations Admin', 'Finance Admin', 'Support Agent', 'Reseller Admin', 'School Admin']
export const ticketStatuses = ['Open', 'In progress', 'Resolved']
export const partnerPackages = [
  { id: 'Starter', annual: 75000, limit: 5 },
  { id: 'Business', annual: 150000, limit: 15 },
  { id: 'Professional', annual: 300000, limit: 40 },
]

const names = ['Sunrise', 'Himalaya', 'Global', 'Mount View', 'Riverdale', 'Everest', 'Lotus', 'Pioneer', 'Greenfield', 'Bright Future', 'Horizon', 'Bluebird', 'Silver Oak', 'Maple', 'Valley', 'Springdale', 'Nawa Pratibha', 'Pragati', 'Summit', 'Orchid', 'Golden Gate', 'Unity', 'Cedar', 'New Vision', 'Shining Star', 'Harmony', 'Willow', 'Meridian', 'Aspire', 'Discovery', 'West Point']
const cities = ['Kathmandu', 'Pokhara', 'Banke', 'Lalitpur', 'Dang', 'Kaski', 'Bhaktapur', 'Chitwan', 'Surkhet', 'Salyan', 'Rupandehi', 'Kailali']
const resellerNames = ['EduConnect Solutions', 'BrightSoft Solutions', 'Edutech Nepal', 'NextGen Edu Services', 'Summit Digital', 'Lotus Technologies', 'Nexus Learning', 'Karnali Digital', 'Lumbini Tech', 'Pioneer IT', 'Horizon Software', 'Valley Systems', 'Bluebird Digital', 'Terai IT Partners', 'CloudBridge Nepal', 'Evergreen Tech', 'Pragati Digital', 'Mero School Tech']

export function findRecord(rows, id) { return rows.find((row) => row.id === id) }
export const schoolName = (db, id) => findRecord(db.schools, id)?.name ?? id
export const resellerName = (db, id) => findRecord(db.resellers, id)?.name ?? id
export const planName = (db, id) => findRecord(db.plans, id)?.name ?? id
export const scopeName = (db, id) => findRecord(db.schools, id)?.name ?? resellerName(db, id)
export const schoolOptions = (db) => db.schools.map(({ id, name }) => [id, name])
export const resellerOptions = (db) => db.resellers.map(({ id, name }) => [id, name])
export const planOptions = (db) => db.plans.map(({ id, name }) => [id, name])
export const licenseUsed = (db, reseller, excluded) => db.schools.filter((school) => school.reseller === reseller && school.id !== excluded).length

const pad = (number, width = 2) => String(number).padStart(width, '0')

export function seedPlatform(includeLegacy = true) {
  const resellers = resellerNames.map((name, index) => {
    const { id: plan, limit } = partnerPackages[index % partnerPackages.length]
    return { id: `R-${pad(index + 1, 3)}`, name, contact: `contact${index + 1}@partner.example`, plan, limit, status: 'Active', joined: `2026-04-${pad(index + 1)}` }
  })
  const plans = [
    { id: 'BASIC', name: 'Basic', annual: 25000, studentLimit: 300, modules: ['Student records', 'Attendance', 'Examinations', 'Fees'], status: 'Active', revision: 1 },
    { id: 'STANDARD', name: 'Standard', annual: 50000, studentLimit: 1000, modules: ['All Basic features', 'Parent portal', 'Accounting', 'Library'], status: 'Active', revision: 1 },
    { id: 'PREMIUM', name: 'Premium', annual: 100000, studentLimit: 2500, modules: ['All Standard features', 'Payroll', 'Transport & hostel', 'Advanced reports'], status: 'Active', revision: 1 },
  ]
  const suffixes = ['Public School', 'Secondary School', 'Academy', 'Learning Center']
  const assigned = new Map()
  const schools = Array.from({ length: 124 }, (_, index) => {
    const plan = plans[index % plans.length]
    const cycle = index % resellers.length
    const partner = [...resellers.slice(cycle), ...resellers.slice(0, cycle)].find(({ id, limit }) => (assigned.get(id) ?? 0) < limit)
    const reseller = index % 4 === 0 ? 'Direct' : partner.id
    if (reseller !== 'Direct') assigned.set(reseller, (assigned.get(reseller) ?? 0) + 1)
    return {
      id: `SCH-${pad(index + 1, 4)}`, name: `${names[index % names.length]} ${suffixes[Math.floor(index / names.length)]}`, location: cities[index % cities.length],
      reseller, plan: plan.id, annual: plan.annual, domain: `school-${pad(index + 1, 3)}.erp.example`, students: Math.min(plan.studentLimit, 100 + index * 23 % 670),
      status: index >= 120 ? 'Suspended' : index >= 112 ? 'Grace period' : 'Active', joined: `2026-${pad(4 + index % 9)}-${pad(1 + index % 27)}`,
      renewal: `2027-${pad(1 + Math.floor(index / 20) % 6)}-${pad(1 + index % 27)}`,
    }
  })
  const domains = schools.map((school, index) => ({ id: `DOM-${index + 1}`, host: school.domain, school: school.id, type: 'School subdomain', dns: index >= 120 ? 'Pending' : 'Verified', ssl: index >= 120 ? 'Pending' : 'Active' }))
  const users = [
    ['Aarav Sharma', 'admin@hive.example', 'Super Admin', 'Platform', 'Active'], ['Nisha Karki', 'ops@hive.example', 'Operations Admin', 'Platform', 'Active'],
    ['Rohan Thapa', 'finance@hive.example', 'Finance Admin', 'Platform', 'Active'], ['Pooja Rai', 'support@hive.example', 'Support Agent', 'Platform', 'Active'],
    ['Suman Joshi', 'partner@educonnect.example', 'Reseller Admin', 'R-001', 'Active'], ['Maya Bista', 'school@school.example', 'School Admin', 'SCH-0001', 'Invited'],
  ].map(([name, email, role, scope, status], index) => ({ id: `U-${index + 1}`, name, email, role, scope, status }))
  const tickets = [
    ['Domain verification failed', 'Riverdale Academy', 'High', 'Open', 'Today'], ['Subscription renewal', 'EduConnect Solutions', 'Medium', 'In progress', 'Today'],
    ['School provisioning retry', 'BrightSoft Solutions', 'High', 'Open', 'Yesterday'], ['Invoice adjustment requested', 'Sunrise Public School', 'Medium', 'In progress', 'Yesterday'],
    ['Branding help', 'Global Academy', 'Low', 'Resolved', '2 days ago'],
  ].map(([subject, requester, priority, status, updated], index) => ({ id: `TKT-${1048 - index}`, subject, requester, priority, status, updated }))
  const audit = [
    ['14:36', 'Operations Admin', 'school.provision', 'SCH-0001'], ['13:12', 'Finance Admin', 'subscription.renew', 'SCH-0012'],
    ['12:48', 'Super Admin', 'reseller.create', 'R-018'], ['11:05', 'Operations Admin', 'domain.verify', 'DOM-17'], ['10:21', 'Support Agent', 'support.update', 'TKT-1047'],
  ].map(([time, actor, action, target], index) => ({ id: `sample-${index}`, time: `${platformDate} ${time}`, actor, action, target, result: 'Success' }))

  const legacy = includeLegacy ? readAddedSchools().map((school) => {
    const plan = plans.find(({ name }) => name === school.plan) ?? (school.plan === 'Professional' ? plans[2] : plans[1])
    const reseller = resellers.find(({ name }) => name === school.reseller || (name === 'EduConnect Solutions' && school.reseller === 'EduConnect Pvt. Ltd.'))
    return { ...school, plan: plan.id, annual: plan.annual, reseller: reseller?.id ?? 'Direct', status: 'Active', students: 0, location: '', domain: '', joined: school.createdAt?.slice(0, 10) ?? platformDate, renewal: '2027-12-18' }
  }) : []

  return { version: 1, schools: [...legacy, ...schools], resellers, plans, domains, users, tickets, audit, config: { name: 'Hive School ERP', email: 'support@hivewebsoftware.example', timezone: 'Asia/Kathmandu', currency: 'NPR', grace: 15, trial: 14, maintenance: false, renewalReminders: true } }
}

export function platformCounts(db) {
  const active = db.schools.filter(({ status }) => status === 'Active')
  return {
    total: db.schools.length, active: active.length, grace: db.schools.filter(({ status }) => status === 'Grace period').length,
    suspended: db.schools.filter(({ status }) => status === 'Suspended').length, resellers: db.resellers.filter(({ status }) => status === 'Active').length,
    mrr: active.reduce((total, school) => total + school.annual / 12, 0),
  }
}

export function nextRenewal(renewal) {
  const [year, month, day] = renewal.split('-').map(Number)
  return `${year + 1}-${pad(month)}-${pad(Math.min(day, new Date(Date.UTC(year + 1, month, 0)).getUTCDate()))}`
}

function normalizedHost(value) {
  const host = value.trim().toLowerCase()
  if (!/^(?=.{1,253}$)(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,63}$/.test(host)) throw new Error('Enter a hostname such as school.erp.example.')
  return host
}

const collections = { school: ['schools', 'SCH', 4], reseller: ['resellers', 'R', 3], plan: ['plans', 'PLAN', 3], domain: ['domains', 'DOM', 1], user: ['users', 'U', 1], ticket: ['tickets', 'TKT', 4], renewal: ['schools', 'SCH', 4] }

function nextId(rows, prefix, width) {
  const previous = rows.reduce((max, { id }) => {
    const suffix = id.startsWith(`${prefix}-`) ? id.slice(prefix.length + 1) : ''
    return /^\d+$/.test(suffix) ? Math.max(max, Number(suffix)) : max
  }, 0)
  return `${prefix}-${pad(previous + 1, width)}`
}

function replace(rows, record) {
  return rows.some(({ id }) => id === record.id) ? rows.map((row) => row.id === record.id ? record : row) : [record, ...rows]
}

function appendAudit(db, action, target) {
  return { ...db, audit: [{ id: crypto.randomUUID(), time: new Date().toISOString().slice(0, 16).replace('T', ' '), actor: 'Super Admin', action, target, result: 'Success' }, ...db.audit] }
}

export function changePlatform(db, kind, values, id) {
  if (kind === 'settings') return appendAudit({ ...db, config: { ...db.config, ...values } }, 'settings.update', 'Platform')
  const [key, prefix, width] = collections[kind]
  const old = findRecord(db[key], id)
  if (id && !old) throw new Error('The selected record is no longer available.')

  const recordId = id ?? nextId(db[key], prefix, width)
  let next = { ...old, ...values, id: recordId }
  let related = {}
  if (kind === 'school') {
    const plan = findRecord(db.plans, values.plan)
    if (!plan || (values.plan !== old?.plan && plan.status !== 'Active')) throw new Error('Choose an active school plan.')
    const partner = findRecord(db.resellers, values.reseller)
    if (values.reseller !== 'Direct' && values.reseller !== old?.reseller && (!partner || partner.status !== 'Active' || licenseUsed(db, partner.id) >= partner.limit)) throw new Error('Choose an active reseller with an available school license.')
    const host = normalizedHost(values.domain)
    const existingDomain = db.domains.find((domain) => domain.school === id && domain.host === old?.domain)
    if (db.domains.some((domain) => domain.host === host && domain.id !== existingDomain?.id)) throw new Error('That hostname is already assigned.')
    next = { ...next, domain: host, joined: old?.joined ?? platformDate, annual: values.plan === old?.plan ? old.annual : plan.annual }
    if (host !== old?.domain || !existingDomain) related = { domains: replace(db.domains, { id: existingDomain?.id ?? nextId(db.domains, 'DOM', 1), host, school: recordId, type: 'School subdomain', dns: 'Pending', ssl: 'Pending' }) }
  } else if (kind === 'reseller') {
    if (!Number.isSafeInteger(values.limit) || values.limit < licenseUsed(db, recordId)) throw new Error('Capacity must cover the schools already assigned.')
    next.joined = old?.joined ?? platformDate
  } else if (kind === 'renewal') {
    if (values.renewal <= old.renewal) throw new Error('Choose a renewal date after the existing deadline.')
    next = { ...old, renewal: values.renewal, annual: findRecord(db.plans, old.plan)?.annual ?? old.annual, status: 'Active' }
  } else if (kind === 'plan') {
    next.modules = values.modules.split('\n').map((module) => module.trim()).filter(Boolean)
    if (!next.modules.length) throw new Error('Enter at least one included module.')
    next.revision = (old?.revision ?? 0) + 1
  } else if (kind === 'domain') {
    next.host = normalizedHost(values.host)
    if (!findRecord(db.schools, values.school)) throw new Error('Choose a valid school.')
    if (db.domains.some((domain) => domain.id !== id && domain.host === next.host)) throw new Error('That hostname is already assigned.')
    if (values.dns !== 'Verified' && values.ssl === 'Active') throw new Error('Verify ownership before marking the certificate active.')
    const primary = old && db.schools.find((school) => school.id === old.school && school.domain === old.host)
    if (primary && values.school !== primary.id) throw new Error('A primary hostname must stay assigned to its school.')
    if (primary && primary.domain !== next.host) related = { schools: replace(db.schools, { ...primary, domain: next.host }) }
  } else if (kind === 'user') {
    next.email = values.email.toLowerCase()
    if (db.users.some((user) => user.id !== id && user.email === next.email)) throw new Error('That email is already registered.')
    const validScope = values.role === 'School Admin' ? findRecord(db.schools, values.scope) : values.role === 'Reseller Admin' ? findRecord(db.resellers, values.scope) : values.scope === 'Platform'
    if (!validScope) throw new Error('Choose a scope that matches the selected role.')
  } else if (kind === 'ticket') {
    next.updated = 'Today'
  }
  const event = { school: id ? 'school.update' : 'school.create', reseller: 'reseller.save', renewal: 'subscription.renew', plan: 'plan.version', domain: 'domain.save', user: 'user.save', ticket: 'support.update' }[kind]
  return appendAudit({ ...db, ...related, [key]: replace(db[key], next) }, event, recordId)
}
