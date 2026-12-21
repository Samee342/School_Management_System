export const plans = {
  Basic: 12000,
  Standard: 28000,
  Professional: 48000,
}

export const studentLimits = { Basic: 500, Standard: 2000, Professional: 5000 }
export const portfolioDate = '2027-01-06'

export const schoolStatuses = {
  Active: 'Active',
  'Expiring (≤ 30 days)': 'Expiring soon',
  Suspended: 'Suspended',
  Pending: 'Pending',
}

const allocatedLicenses = { Basic: 5, Standard: 8, Professional: 7 }
export const licenseCapacity = Object.values(allocatedLicenses).reduce((total, allocated) => total + allocated, 0)

export function getLicenseAllocation(schools) {
  return Object.entries(allocatedLicenses).map(([plan, allocated]) => {
    const used = schools.filter((school) => school.plan === plan).length
    return { plan, allocated, used, available: Math.max(allocated - used, 0) }
  })
}

export const sampleSchools = [
  { id: 'sunrise', name: 'Sunrise Public School', plan: 'Professional', renewal: '2027-01-20', status: 'Expiring (≤ 30 days)', location: 'Pokhara, Kaski, Nepal', domain: 'sunrise.edu.np', students: 750, seats: 1000 },
  { id: 'himalaya', name: 'Himalaya Secondary School', plan: 'Standard', renewal: '2027-01-15', status: 'Active', location: 'Kathmandu, Nepal', domain: 'himalaya.edu.np', students: 420, seats: 500 },
  { id: 'riverdale', name: 'Riverdale Academy', plan: 'Professional', renewal: '2027-02-08', status: 'Active', location: 'Lalitpur, Nepal', domain: 'riverdale.edu.np', students: 1120, seats: 1500 },
  { id: 'greenfield', name: 'Greenfield International School', plan: 'Standard', renewal: '2027-02-02', status: 'Active', location: 'Bhaktapur, Nepal', domain: 'greenfield.edu.np', students: 360, seats: 500 },
  { id: 'bright-future', name: 'Bright Future School', plan: 'Basic', renewal: '2027-01-28', status: 'Active', location: 'Chitwan, Nepal', domain: 'brightfuture.edu.np', students: 210, seats: 300 },
  { id: 'mount-view', name: 'Mount View School', plan: 'Standard', renewal: '2027-03-10', status: 'Active' },
  { id: 'shikhar', name: 'Shikhar Academy', plan: 'Professional', renewal: '2027-04-15', status: 'Active' },
  { id: 'cedar', name: 'Cedar International School', plan: 'Professional', renewal: '2026-11-18', status: 'Suspended' },
  { id: 'lakeside', name: 'Lakeside Primary School', plan: 'Basic', renewal: '2027-05-16', status: 'Active' },
  { id: 'valley', name: 'Valley Public School', plan: 'Standard', renewal: '2027-05-25', status: 'Active' },
  { id: 'pinecrest', name: 'Pinecrest Academy', plan: 'Professional', renewal: '2027-06-10', status: 'Active' },
  { id: 'juniper', name: 'Juniper Secondary School', plan: 'Standard', renewal: '2027-06-23', status: 'Active' },
  { id: 'orchard', name: 'Orchard Learning Centre', plan: 'Basic', renewal: '2027-07-12', status: 'Active' },
  { id: 'crestview', name: 'Crestview School', plan: 'Standard', renewal: '2027-08-01', status: 'Active' },
  { id: 'summit', name: 'Summit Primary School', plan: 'Basic', renewal: '2027-02-04', status: 'Active' },
].map((school, index) => ({ ...school, domainVerified: Boolean(school.domain), subscriptionId: `SUB-${100821 + index}` }))

const revenue = [
  { month: 'Jun', collections: 178000, cost: 139000 },
  { month: 'Jul', collections: 200000, cost: 149000 },
  { month: 'Aug', collections: 233000, cost: 172000 },
  { month: 'Sep', collections: 277000, cost: 205000 },
  { month: 'Oct', collections: 322000, cost: 240000 },
  { month: 'Nov', collections: 372000, cost: 261000 },
  { month: 'Dec', collections: 425000, cost: 300000 },
]

export const periods = [
  { id: 'this-month', label: 'This month' },
  { id: 'last-month', label: 'Last month' },
  { id: 'last-quarter', label: 'Last 3 months' },
]

export function getRevenueView(period) {
  const end = period === 'last-month' ? revenue.length - 1 : revenue.length
  const periodMonths = period === 'last-quarter' ? 3 : 1
  const sum = (entries) => entries.reduce((total, { collections, cost }) => total + collections - cost, 0)
  const selected = revenue.slice(end - periodMonths, end)
  const amount = sum(selected)
  const priorAmount = sum(revenue.slice(end - periodMonths * 2, end - periodMonths))
  return {
    amount,
    collections: selected.reduce((total, { collections }) => total + collections, 0),
    cost: selected.reduce((total, { cost }) => total + cost, 0),
    change: ((amount - priorAmount) / priorAmount * 100).toFixed(1),
    months: revenue.slice(end - (periodMonths === 3 ? 3 : 6), end),
  }
}

export function getPortfolio(schools) {
  const active = schools.filter(({ status }) => status === 'Active').length
  const expiring = schools.filter(({ status }) => status.startsWith('Expiring')).length
  const suspended = schools.filter(({ status }) => status === 'Suspended').length
  const pending = schools.filter(({ status }) => status === 'Pending').length
  const upcoming = schools.filter(({ status, renewal }) => ['Active', 'Expiring (≤ 30 days)'].includes(status) && renewal >= portfolioDate).sort((first, second) => first.renewal.localeCompare(second.renewal))
  return { active, expiring, suspended, pending, upcoming, available: Math.max(licenseCapacity - schools.length, 0) }
}

export function getActiveComparison(active, period) {
  const previous = period === 'last-quarter' ? 10 : period === 'last-month' ? 12 : 11
  const change = (active / previous - 1) * 100
  return {
    detail: `${change >= 0 ? '↑' : '↓'} ${Math.abs(change).toFixed(1)}%`,
    context: period === 'last-quarter' ? 'vs. prior quarter' : 'vs. last month',
    positive: change >= 0,
  }
}

export function shiftMonths(date, months) {
  const [year, month, day] = date.split('-').map(Number)
  const lastDay = new Date(Date.UTC(year, month + months, 0)).getUTCDate()
  return new Date(Date.UTC(year, month - 1 + months, Math.min(day, lastDay))).toISOString().slice(0, 10)
}

export function getSubscription(school) {
  const billingCycle = school.billingCycle ?? 'Annual'
  const months = billingCycle === 'Monthly' ? 1 : 12
  return {
    ...school,
    billingCycle,
    subscriptionId: school.subscriptionId ?? `SUB-${school.id.slice(0, 8).toUpperCase()}`,
    start: school.start ?? shiftMonths(school.renewal, -months),
    annualAmount: school.retailPrice ?? plans[school.plan],
  }
}

export function getRenewalDates(school) {
  const subscription = getSubscription(school)
  if (school.status === 'Pending') return { start: subscription.start, renewal: subscription.renewal }

  const start = school.renewal < portfolioDate ? portfolioDate : school.renewal
  return { start, renewal: shiftMonths(start, subscription.billingCycle === 'Monthly' ? 1 : 12) }
}

export function getRenewalAmount(schools, period) {
  const monthStart = `${portfolioDate.slice(0, 7)}-01`
  const start = shiftMonths(monthStart, period === 'last-quarter' ? -2 : period === 'last-month' ? -1 : 0)
  const end = period === 'last-month' ? monthStart : shiftMonths(monthStart, 1)
  return schools.reduce((total, school) => {
    if (school.status === 'Pending' || school.renewal < start || school.renewal >= end) return total
    const amount = school.retailPrice ?? plans[school.plan]
    return total + (school.billingCycle === 'Monthly' ? Math.round(amount / 12 * 100) / 100 : amount)
  }, 0)
}

export function subscriptionCsv(subscriptions) {
  const rows = [['School', 'Subscription ID', 'Plan', 'Billing cycle', 'Start date', 'Renewal deadline', 'Annual amount (NPR)', 'Status']]
  for (const { name, subscriptionId, plan, billingCycle, start, renewal, annualAmount, status } of subscriptions) {
    rows.push([name, subscriptionId, plan, billingCycle, start, renewal, annualAmount, schoolStatuses[status]])
  }
  return csvText(rows)
}

export function csvText(rows) {
  return rows.map((row) => row.map((value) => {
    const text = String(value ?? '')
    const safe = /^\s*[=+@\-\t\r\n]/.test(text) ? `'${text}` : text
    return `"${safe.replaceAll('"', '""')}"`
  }).join(',')).join('\r\n')
}

export function normalizeSchoolDomain(value) {
  const domain = value.trim().toLowerCase()
  if (domain && !/^(?=.{1,253}$)(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,63}$/.test(domain)) {
    throw new Error('Enter a school domain such as school.edu.np.')
  }
  return domain
}

const dateFormatter = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' })
const monthFormatter = new Intl.DateTimeFormat('en-GB', { month: 'short', timeZone: 'UTC' })
const numberFormatter = new Intl.NumberFormat('en-US')

export const formatDate = (date) => dateFormatter.format(new Date(date))
export const formatMonth = (date) => monthFormatter.format(new Date(date))
export const formatNumber = (number) => numberFormatter.format(number)
export const formatNpr = (amount) => `NPR ${numberFormatter.format(amount)}`

const storageKey = 'school-reseller.schools'
const requestsKey = 'school-reseller.license-requests'
const subscriptionKey = 'school-reseller.subscription.'

export function readAddedSchools() {
  try {
    const schools = JSON.parse(localStorage.getItem(storageKey))
    return Array.isArray(schools) ? schools : []
  } catch {
    return []
  }
}

export function readPortfolioSchools() {
  return [...readAddedSchools(), ...sampleSchools].map((school) => {
    try {
      const renewal = JSON.parse(localStorage.getItem(subscriptionKey + school.id))
      return renewal ? { ...school, ...renewal } : school
    } catch {
      return school
    }
  })
}

export function saveSubscriptionRenewal(id, expected) {
  const school = readPortfolioSchools().find((entry) => entry.id === id)
  if (!school) throw new Error('The school could not be found.')
  if (school.renewal !== expected.renewal || school.status !== expected.status) throw new Error('The subscription changed. Review the latest details before saving.')

  const dates = getRenewalDates(school)
  try {
    localStorage.setItem(subscriptionKey + id, JSON.stringify({ ...dates, status: 'Active' }))
  } catch {
    throw new Error('The subscription could not be saved to this browser.')
  }
  return readPortfolioSchools()
}

export function addSchool(school) {
  const savedSchools = readAddedSchools()
  const currentSchools = [...savedSchools, ...sampleSchools]
  if (currentSchools.length >= licenseCapacity) throw new Error('All licenses are in use.')
  if (currentSchools.some(({ name }) => name.toLowerCase() === school.name.toLowerCase())) throw new Error('A school with that name already exists.')
  if (school.code && currentSchools.some(({ code }) => code?.toLowerCase() === school.code.toLowerCase())) throw new Error('A school with that code already exists.')
  if (school.domain && currentSchools.some(({ domain }) => domain === school.domain)) throw new Error('That domain is already in use by another school.')
  const allocation = getLicenseAllocation(currentSchools).find(({ plan }) => plan === school.plan)
  if (!allocation) throw new Error('Choose a subscription plan.')
  if (!allocation.available) throw new Error(`All ${school.plan} licenses are in use.`)
  if (school.seats !== undefined && (!Number.isSafeInteger(school.seats) || school.seats < 1 || school.seats > studentLimits[school.plan])) {
    throw new Error(`Enter a student license limit between 1 and ${formatNumber(studentLimits[school.plan])}.`)
  }
  if (school.retailPrice !== undefined && (!Number.isFinite(school.retailPrice) || school.retailPrice <= 0)) throw new Error('Enter a retail price greater than zero.')

  const updated = [school, ...savedSchools]
  try {
    localStorage.setItem(storageKey, JSON.stringify(updated))
  } catch {
    throw new Error('The school could not be saved to this browser.')
  }
  return updated
}

export function readLicenseRequests() {
  try {
    const requests = JSON.parse(localStorage.getItem(requestsKey))
    return Array.isArray(requests) ? requests : []
  } catch {
    return []
  }
}

export function saveLicenseRequest(plan, quantity) {
  if (!Object.hasOwn(plans, plan)) throw new Error('Choose a school plan.')
  if (!Number.isSafeInteger(quantity) || quantity < 1) throw new Error('Enter a whole number of licenses.')

  const updated = [{ id: crypto.randomUUID(), plan, quantity, date: new Date().toISOString() }, ...readLicenseRequests()]
  try {
    localStorage.setItem(requestsKey, JSON.stringify(updated))
  } catch {
    throw new Error('The request could not be saved to this browser.')
  }
  return updated
}
