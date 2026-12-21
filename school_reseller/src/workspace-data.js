export function readWorkspaceData(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(`school-reseller.${key}`)) ?? fallback
  } catch {
    return fallback
  }
}

export function saveWorkspaceData(key, value) {
  try {
    localStorage.setItem(`school-reseller.${key}`, JSON.stringify(value))
  } catch {
    throw new Error('The changes could not be saved in this browser.')
  }
  return value
}

export const invoiceSamples = [
  ['INV-2026-0142', 'Sunrise Public School', '2026-12-12', '2026-12-20', 60000, 'Paid'],
  ['INV-2026-0143', 'Himalaya Secondary School', '2026-12-12', '2026-12-20', 36000, 'Paid'],
  ['INV-2026-0144', 'Bright Future School', '2026-12-15', '2026-12-28', 16000, 'Pending'],
  ['INV-2026-0145', 'Greenfield International School', '2026-12-01', '2026-12-10', 36000, 'Overdue'],
  ['INV-2026-0146', 'Riverdale Academy', '2026-12-15', '2027-01-08', 60000, 'Pending'],
  ['INV-2026-0147', 'Mount View School', '2026-12-16', '2027-01-10', 36000, 'Pending'],
].map(([id, school, issued, due, amount, status]) => ({ id, school, issued, due, amount, status }))

export const earningEntries = [
  { date: '2026-12-12', school: 'Sunrise Public School', type: 'Renewal', collections: 60000, cost: 42000 },
  { date: '2026-12-12', school: 'Himalaya Secondary School', type: 'Renewal', collections: 36000, cost: 24000 },
  { date: '2026-12-16', school: 'Other school receipts', type: 'Payment', collections: 29000, cost: 19000 },
]

export const brandDefaults = {
  name: 'Reseller Portal', primary: '#ea580c', sidebar: '#222830', email: '', phone: '',
  welcome: 'Welcome to your school management workspace.', logo: '', logoName: '',
}

export const rolePermissions = {
  'Reseller owner': ['Manage', 'Manage', 'Manage', 'Manage'],
  'School onboarding': ['Manage', 'View', 'View', '—'],
  'Finance manager': ['View', 'Manage', '—', '—'],
  'Support agent': ['Scoped view', '—', '—', '—'],
}

export const teamSamples = [
  ['Aarav Sharma', 'aarav@reseller.example', 'Reseller owner', 'Today', 'Active'],
  ['Nisha Karki', 'nisha@reseller.example', 'School onboarding', 'Today', 'Active'],
  ['Rohan Thapa', 'rohan@reseller.example', 'Finance manager', 'Yesterday', 'Active'],
  ['Pooja Rai', 'pooja@reseller.example', 'Support agent', 'Yesterday', 'Active'],
  ['Suman Joshi', 'suman@reseller.example', 'School onboarding', '—', 'Invited'],
].map(([name, email, role, seen, status]) => ({ name, email, role, seen, status }))

export const ticketSamples = [
  ['TKT-1048', 'Custom domain verification', 'Riverdale Academy', 'High', 'Today', 'Open'],
  ['TKT-1047', 'Subscription renewal', 'Bright Future School', 'Medium', 'Today', 'In progress'],
  ['TKT-1046', 'School admin invitation', 'Sunrise Public School', 'Medium', 'Yesterday', 'Open'],
  ['TKT-1045', 'Invoice correction', 'Greenfield International School', 'Medium', 'Yesterday', 'In progress'],
  ['TKT-1044', 'Logo update', 'Mount View School', 'Low', '2 days ago', 'Resolved'],
  ['TKT-1043', 'Basic plan license count', 'Lakeside Primary School', 'Low', '3 days ago', 'Resolved'],
  ['TKT-1042', 'Renewal date question', 'Valley Public School', 'Medium', '4 days ago', 'Open'],
  ['TKT-1041', 'Update school contact', 'Pinecrest Academy', 'Low', '5 days ago', 'Resolved'],
].map(([id, subject, school, priority, updated, status]) => ({ id, subject, school, priority, updated, status }))

export const workspaceDefaults = {
  name: 'Reseller Portal', registration: '', email: '', phone: '', address: '',
  timezone: 'Asia/Kathmandu', language: 'English', renewals: true, payments: true, support: true,
}
