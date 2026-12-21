export const initialSchools = [
  { id: 'sunrise', name: 'Sunrise Public School', reseller: 'Edutech Nepal', plan: 'Professional' },
  { id: 'himalaya', name: 'Himalaya Higher Secondary School', reseller: 'BrightSoft Solutions', plan: 'Standard' },
  { id: 'global', name: 'Global Academy', reseller: 'EduConnect Pvt. Ltd.', plan: 'Professional' },
  { id: 'mount-view', name: 'Mount View School', reseller: 'NextGen Edu Services', plan: 'Standard' },
  { id: 'riverdale', name: 'Riverdale School', reseller: 'Edutech Nepal', plan: 'Basic' },
]

export const resellers = [...new Set(initialSchools.map(({ reseller }) => reseller))]
export const plans = ['Basic', 'Standard', 'Professional']

export const renewals = [
  { id: 'himalaya', school: 'Himalaya Higher Secondary School', plan: 'Professional', date: '2026-12-20', amount: 48000 },
  { id: 'global', school: 'Global Academy', plan: 'Standard', date: '2026-12-27', amount: 28000 },
  { id: 'mount-view', school: 'Mount View School', plan: 'Standard', date: '2027-01-05', amount: 28000 },
]

export const revenue = [
  { month: '2026-04', billed: 240000, collected: 225000 },
  { month: '2026-05', billed: 268000, collected: 253000 },
  { month: '2026-06', billed: 293000, collected: 279000 },
  { month: '2026-07', billed: 318000, collected: 302000 },
  { month: '2026-08', billed: 337000, collected: 316000 },
  { month: '2026-09', billed: 367000, collected: 349000 },
  { month: '2026-10', billed: 389000, collected: 369000 },
  { month: '2026-11', billed: 416000, collected: 394000 },
  { month: '2026-12', billed: 446000, collected: 408000 },
]

export const dateRanges = [
  { label: 'April to December', start: '2026-04-01', end: '2026-12-31' },
  { label: 'Last three months', start: '2026-10-01', end: '2026-12-31' },
  { label: 'December', start: '2026-12-01', end: '2026-12-31' },
]

const dateFormatter = new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' })
const monthFormatter = new Intl.DateTimeFormat('en-US', { month: 'short', timeZone: 'UTC' })
const amountFormatter = new Intl.NumberFormat('en-US')

export const formatDate = (date) => dateFormatter.format(new Date(date))
export const formatMonth = (date) => monthFormatter.format(new Date(date))
export const formatNpr = (amount) => `NPR ${amountFormatter.format(amount)}`

const schoolStorageKey = 'hive-superadmin.schools'

export function readAddedSchools() {
  try {
    const schools = JSON.parse(localStorage.getItem(schoolStorageKey))
    return Array.isArray(schools) ? schools : []
  } catch {
    return []
  }
}

export function saveAddedSchools(schools) {
  localStorage.setItem(schoolStorageKey, JSON.stringify(schools))
}
