export const currentYear = '2083–84'
export const previousYear = '2082–83'
export const dashboardDate = '2026-12-14'

const schoolYears = {
  [currentYear]: {
    total: 1284, teachers: 68, present: 1238, absent: 33, leave: 13, fees: 845000,
    changes: ['2.6%', '1.5%', '0.8 pp', '12.4%'],
    billed: [590000, 640000, 705000, 740000, 770000, 825000, 855000, 900000, 940000],
    collected: [555000, 615000, 675000, 715000, 730000, 795000, 820000, 840000, 845000],
  },
  [previousYear]: {
    total: 1198, teachers: 65, present: 1141, absent: 42, leave: 15, fees: 752000,
    changes: ['1.8%', '1.6%', '0.4 pp', '8.2%'],
    billed: [530000, 580000, 620000, 680000, 710000, 755000, 785000, 815000, 845000],
    collected: [495000, 550000, 585000, 645000, 672000, 711000, 740000, 750000, 752000],
  },
}

const months = ['Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

export function yearSummary(year, addedCount) {
  const summary = schoolYears[year]
  return {
    ...summary,
    total: summary.total + addedCount,
    attendance: (summary.present / summary.total * 100).toFixed(1),
    monthlyFees: months.map((month, index) => ({ month, billed: summary.billed[index], collected: summary.collected[index] })),
  }
}

export const admissions = [
  { id: 'aarav', name: 'Aarav Adhikari', nepali: 'आरव अधिकारी', grade: 'Grade 6', date: '2026-12-14', year: currentYear },
  { id: 'srishti', name: 'Srishti Paudel', nepali: 'सृष्टि पौडेल', grade: 'Grade 8', date: '2026-12-13', year: currentYear },
  { id: 'dipesh', name: 'Dipesh Kafle', nepali: 'दीपेश काफ्ले', grade: 'Grade 5', date: '2026-12-12', year: currentYear },
  { id: 'anushka', name: 'Anushka Shrestha', nepali: 'अनुष्का श्रेष्ठ', grade: 'Grade 9', date: '2026-12-11', year: currentYear },
  { id: 'prajwal', name: 'Prajwal Thapa', nepali: 'प्रज्वल थापा', grade: 'Grade 7', date: '2026-12-10', year: currentYear },
]

export const events = [
  { name: 'Terminal examination', date: '2026-12-21', detail: 'Grade 6 – 10', section: 'examinations' },
  { name: 'Parent-teacher meeting', date: '2026-12-27', detail: 'All grades  |  10:00 AM – 4:00 PM', section: 'academics' },
  { name: 'Fee due date', date: '2027-01-05', detail: 'Monthly fee for Poush 2083  |  Last date for payment', section: 'finance' },
]

export const grades = Array.from({ length: 12 }, (_, index) => `Grade ${index + 1}`)

const dateFormatter = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' })
const monthFormatter = new Intl.DateTimeFormat('en-GB', { month: 'short', timeZone: 'UTC' })
const numberFormatter = new Intl.NumberFormat('en-US')

export const formatDate = (date) => dateFormatter.format(new Date(date))
export const formatMonth = (date) => monthFormatter.format(new Date(date))
export const formatNumber = (number) => numberFormatter.format(number)
export const formatNpr = (amount) => `NPR ${formatNumber(amount)}`

const studentStorageKey = 'school-admin.students'

export function readStudents() {
  try {
    const stored = localStorage.getItem(studentStorageKey) ?? localStorage.getItem('everest-school-admin.students')
    const students = JSON.parse(stored)
    return Array.isArray(students) ? students : []
  } catch {
    return []
  }
}

export function saveStudents(students) {
  localStorage.setItem(studentStorageKey, JSON.stringify(students))
}
