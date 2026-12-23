import {
  admissions as earlierAdmissions,
  currentYear,
  readStudents,
  yearSummary,
} from "./school-data.js";

export const schoolGrades = [
  "Nursery",
  "LKG",
  "UKG",
  ...Array.from({ length: 12 }, (_, index) => `Grade ${index + 1}`),
];
export const sections = ["A", "B"];
export const subjects = [
  "English",
  "Nepali",
  "Mathematics",
  "Science",
  "Social Studies",
  "Computer Science",
  "Health & Physical Education",
];
export const days = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
];
export const attendanceStatuses = ["Present", "Absent", "Leave", "Late"];
export const studentStatuses = [
  "Active",
  "Inactive",
  "Graduated",
  "Transferred",
];
export const applicationStatuses = [
  "New",
  "Under review",
  "Accepted",
  "Rejected",
  "Enrolled",
];
export const feeHeads = [
  ["Monthly tuition", "Monthly", 10000],
  ["Admission", "One-time", 5000],
  ["Transport", "Monthly", 2500],
  ["Examination", "Per term", 1500],
];
export const snapshotDate = (year) =>
  year === currentYear ? "2026-12-18" : "2025-12-18";
const first = [
  "Aarav",
  "Srishti",
  "Dipesh",
  "Anushka",
  "Prajwal",
  "Aayush",
  "Sneha",
  "Rohan",
  "Prakriti",
  "Suman",
  "Nisha",
  "Riya",
  "Anil",
  "Sabina",
  "Binod",
  "Kritika",
  "Pratik",
  "Maya",
  "Sujan",
  "Ritika",
  "Bikash",
  "Asmita",
  "Sujita",
  "Nabin",
  "Roshan",
  "Anisha",
  "Saroj",
  "Anjana",
  "Pramod",
  "Sushil",
  "Prisha",
  "Aashish",
];
const last = [
  "Adhikari",
  "Paudel",
  "Kafle",
  "Shrestha",
  "Thapa",
  "Bhandari",
  "Karki",
  "Rai",
  "Joshi",
  "Bista",
  "Gurung",
  "KC",
  "Basnet",
  "Sharma",
  "Acharya",
  "Khadka",
  "Malla",
  "Chhetri",
  "Rana",
  "Neupane",
  "Bhattarai",
  "Tamang",
  "Bohara",
  "Puri",
  "Dahal",
  "Giri",
  "Singh",
  "Oli",
  "Shahi",
  "Sapkota",
  "Magar",
  "Regmi",
  "Bhatta",
  "Subedi",
  "Chaulagain",
  "Dhakal",
  "Sah",
  "Yadav",
  "Koirala",
  "Pandey",
  "Lama",
];
const prefixes = {
  students: "ST",
  admissions: "APP",
  staff: "EMP",
  classes: "CLS",
  timetable: "TT",
  exams: "EX",
  homework: "HW",
  invoices: "INV",
  payments: "RCT",
  expenses: "EXP",
  payroll: "PAY",
  books: "BK",
  loans: "LN",
  transport: "RT",
  hostel: "RM",
  inventory: "IT",
  notices: "NT",
  documents: "DOC",
  pages: "PG",
};

function idFor(prefix, index) {
  return `${prefix}-${String(index).padStart(4, "0")}`;
}

export function seedSchool(year, includeLegacy = true) {
  const today = snapshotDate(year);
  const ad = today.slice(0, 4);
  const day = (month, day) => `${ad}-${month}-${day}`;
  const summary = yearSummary(year, 0);
  const students = Array.from({ length: summary.total }, (_, index) => {
    const recent = year === currentYear ? earlierAdmissions[index] : undefined;
    return {
      id: idFor("ST", index + 1),
      name:
        recent?.name ??
        `${first[index % first.length]} ${last[Math.floor(index / first.length)]}`,
      grade: recent?.grade ?? schoolGrades[index % schoolGrades.length],
      section: index % 2 ? "B" : "A",
      roll: Math.floor(index / 30) + 1,
      dob: `201${index % 6}-06-15`,
      guardian: `Guardian ${index + 1}`,
      email: `family${index + 1}@school.example`,
      joined: recent?.date ?? day("11", "25"),
      status: "Active",
      attendance:
        index < summary.present
          ? "Present"
          : index < summary.present + summary.absent
            ? "Absent"
            : "Leave",
    };
  });
  const staff = Array.from({ length: summary.teachers }, (_, index) => ({
    id: idFor("EMP", index + 1),
    name: `${first[(index + 7) % first.length]} ${last[(index + 6) % last.length]}`,
    role:
      index < 54
        ? "Teacher"
        : [
            "Accountant",
            "Receptionist",
            "Librarian",
            "Transport Coordinator",
            "HR Officer",
          ][index % 5],
    subject: index < 54 ? subjects[index % subjects.length] : "Administration",
    email: `staff${index + 1}@school.example`,
    salary: 26000 + (index % 7) * 2500,
    status: "Active",
    joined: "2025-04-15",
  }));
  const admissions = [
    ["Niraj Bista", "Grade 6", "New"],
    ["Samiksha Rai", "Grade 8", "Under review"],
    ["Aarushi Malla", "Grade 4", "Accepted"],
    ["Pranav Sharma", "Grade 9", "Under review"],
    ["Riya Thapa", "Grade 2", "New"],
    ["Sagar Puri", "Grade 7", "Rejected"],
  ].map(([name, grade, status], index) => ({
    id: idFor("APP", 1001 + index),
    name,
    grade,
    guardian: `Guardian ${index + 1}`,
    email: `applicant${index + 1}@school.example`,
    date: day("12", String(index + 12)),
    status,
  }));
  const invoices = Array.from({ length: 100 }, (_, index) => ({
    id: idFor("INV", index + 1),
    student: students[index].id,
    head: "Monthly tuition",
    amount: 10000,
    paid: Math.max(0, Math.min(10000, summary.fees - index * 10000)),
    due: day("12", "28"),
    date: day("12", "01"),
  }));
  const payments = invoices
    .filter(({ paid }) => paid > 0)
    .map((invoice, index) => ({
      id: idFor("RCT", index + 1),
      invoice: invoice.id,
      student: invoice.student,
      amount: invoice.paid,
      method: index % 2 ? "Bank transfer" : "Cash",
      date: day("12", "08"),
    }));
  const classes = schoolGrades.flatMap((grade, index) =>
    sections.map((section, offset) => ({
      id: idFor("CLS", index * 2 + offset + 1),
      grade,
      section,
      capacity: 50,
      teacher: staff[index * 2 + offset].id,
    })),
  );
  const legacy = includeLegacy
    ? readStudents()
        .filter((student) => student.year === year)
        .map((student) => ({
          ...student,
          section: "A",
          roll: "",
          joined: student.date,
          status: "Active",
          attendance: "Unmarked",
        }))
    : [];

  return {
    version: 1,
    year,
    students: [...legacy, ...students],
    staff,
    admissions,
    invoices,
    payments,
    classes,
    attendance: {},
    exams: [
      {
        id: "EX-001",
        name: "Second Terminal Examination",
        term: "Second Term",
        grade: "Grade 6",
        subject: "Mathematics",
        full: 100,
        pass: 35,
        start: day("12", "21"),
        status: "Draft",
      },
      {
        id: "EX-002",
        name: "First Terminal Examination",
        term: "First Term",
        grade: "Grade 8",
        subject: "English",
        full: 100,
        pass: 35,
        start: day("08", "12"),
        status: "Published",
      },
    ],
    marks: Object.fromEntries([
      [
        "EX-001",
        Object.fromEntries(
          students
            .filter((student) => student.grade === "Grade 6")
            .map((student, index) => [student.id, 40 + ((index * 7) % 61)]),
        ),
      ],
    ]),
    timetable: Array.from({ length: 10 }, (_, index) => ({
      id: idFor("TT", index + 1),
      grade: `Grade ${6 + (index % 3)}`,
      section: "A",
      day: days[index % 5],
      period: ["09:30–10:15", "10:15–11:00", "11:00–11:45"][index % 3],
      subject: subjects[index % subjects.length],
      teacher: staff[index].id,
      room: `R-${101 + (index % 5)}`,
    })),
    homework: [
      ["Fractions and decimals", "Grade 6", "Mathematics", "20", "Published"],
      ["Reading comprehension", "Grade 8", "English", "22", "Draft"],
      ["Plant life cycle", "Grade 5", "Science", "25", "Published"],
    ].map(([title, grade, subject, due, status], index) => ({
      id: idFor("HW", index + 1),
      title,
      grade,
      subject,
      due: day("12", due),
      status,
    })),
    books: [
      ["Mathematics Grade 6", "Textbook", 8],
      ["Science Encyclopedia", "Reference", 3],
      ["English Grammar", "Textbook", 6],
      ["Nepali Literature", "Literature", 4],
      ["Computer Fundamentals", "Reference", 5],
    ].map(([title, category, copies], index) => ({
      id: idFor("BK", index + 1),
      title,
      category,
      copies,
    })),
    loans: [
      {
        id: "LN-001",
        book: "BK-0001",
        student: "ST-0001",
        issued: day("12", "10"),
        due: day("12", "24"),
        status: "Issued",
      },
      {
        id: "LN-002",
        book: "BK-0002",
        student: "ST-0002",
        issued: day("12", "02"),
        due: day("12", "16"),
        status: "Overdue",
      },
    ],
    transport: [
      ["Kohalpur North", "School Bus 01", "Driver A", 40, 32, 2500],
      ["City Route", "School Bus 02", "Driver B", 35, 28, 2200],
      ["East Route", "School Van 03", "Driver C", 20, 14, 1800],
    ].map(([route, vehicle, driver, capacity, assigned, fee], index) => ({
      id: idFor("RT", index + 1),
      route,
      vehicle,
      driver,
      capacity,
      assigned,
      fee,
      status: "Active",
    })),
    hostel: [
      ["A-101", "Block A", 4, 3, 8000],
      ["A-102", "Block A", 4, 4, 8000],
      ["B-201", "Block B", 6, 4, 7500],
    ].map(([room, block, beds, occupied, fee], index) => ({
      id: idFor("RM", index + 1),
      room,
      block,
      beds,
      occupied,
      fee,
      status: "Active",
    })),
    inventory: [
      ["A4 paper", "Stationery", 120, "reams", 500],
      ["Whiteboard marker", "Stationery", 85, "pcs", 60],
      ["Science lab kit", "Lab assets", 12, "kits", 4500],
      ["Student desk", "Furniture", 180, "pcs", 3200],
      ["Laptop", "IT assets", 24, "pcs", 65000],
    ].map(([name, category, stock, unit, cost], index) => ({
      id: idFor("IT", index + 1),
      name,
      category,
      stock,
      unit,
      cost,
    })),
    notices: [
      [
        "Terminal examination",
        "All students",
        "21",
        "Published",
        "Examination routine is available.",
      ],
      [
        "Parent-teacher meeting",
        "Parents",
        "27",
        "Published",
        "Meeting for all grades.",
      ],
      ["Fee due date", "Parents", "28", "Draft", "Monthly tuition due."],
    ].map(([title, audience, date, status, body], index) => ({
      id: idFor("NT", index + 1),
      title,
      audience,
      date: day("12", date),
      status,
      body,
    })),
    documents: [
      {
        id: "DOC-001",
        student: "ST-0001",
        type: "Student ID card",
        date: today,
        status: "Generated",
      },
      {
        id: "DOC-002",
        student: "ST-0002",
        type: "Character certificate",
        date: today,
        status: "Draft",
      },
    ],
    pages: [
      ["Homepage", "home", "Published", "Welcome to our school."],
      ["About Us", "about", "Published", "A school for learning and growth."],
      ["Admissions", "admissions", "Draft", "School admission information."],
      ["School Notices", "notices", "Published", "Recent school news."],
    ].map(([title, slug, status, body], index) => ({
      id: idFor("PG", index + 1),
      title,
      slug,
      status,
      body,
    })),
    expenses: [
      ["Stationery purchase", "Supplies", 24500, "03", "Posted"],
      ["Utility bill", "Utilities", 18500, "06", "Posted"],
      ["Maintenance", "Maintenance", 12000, "11", "Draft"],
    ].map(([description, category, amount, date, status], index) => ({
      id: idFor("EXP", index + 1),
      description,
      category,
      amount,
      date: day("12", date),
      status,
    })),
    payroll: staff.slice(0, 8).map((staff, index) => ({
      id: idFor("PAY", index + 1),
      staff: staff.id,
      month: `${ad}-12`,
      gross: staff.salary,
      deduction: 0,
      status: "Draft",
    })),
    settings: {
      name: "School ERP",
      email: "",
      phone: "",
      address: "",
      theme: "#ea580c",
      locale: "English",
      timezone: "Asia/Kathmandu",
      absenceAlerts: true,
      feeReminders: true,
    },
  };
}

export const byId = (rows, id) => rows.find((row) => row.id === id);

export function putRecord(db, key, values, id) {
  const rows = db[key];
  const old = id ? byId(rows, id) : null;
  if (id && !old) throw new Error("This record is no longer in the workspace.");
  const nextId =
    id ??
    idFor(
      prefixes[key],
      1 +
        rows.reduce(
          (max, row) =>
            Math.max(
              max,
              /^\w+-\d+$/.test(row.id) ? Number(row.id.split("-").at(-1)) : 0,
            ),
          0,
        ),
    );
  const row = { ...old, ...values, id: nextId };
  return {
    ...db,
    [key]: old
      ? rows.map((entry) => (entry.id === id ? row : entry))
      : [row, ...rows],
  };
}

export const activeStudents = (db) =>
  db.students.filter(({ status }) => status === "Active");
export const sum = (rows, value) =>
  rows.reduce((total, row) => total + value(row), 0);
export const invoiceStatus = (invoice, today) =>
  invoice.paid >= invoice.amount
    ? "Paid"
    : invoice.paid > 0
      ? "Partial"
      : invoice.due < today
        ? "Overdue"
        : "Pending";

export function attendanceFor(db, day, student) {
  return (
    db.attendance[day]?.[student.id] ??
    (day === snapshotDate(db.year) ? student.attendance : "Unmarked")
  );
}

export function enrollApplication(db, id, { section, joined }) {
  const application = byId(db.admissions, id);
  if (application?.status !== "Accepted")
    throw new Error("An accepted application is required.");
  const next = putRecord(db, "students", {
    name: application.name,
    grade: application.grade,
    guardian: application.guardian,
    email: application.email,
    section,
    joined,
    status: "Active",
    attendance: "Unmarked",
    roll: "",
  });
  return putRecord(
    next,
    "admissions",
    { status: "Enrolled", student: next.students[0].id },
    id,
  );
}

const cents = (value) => Math.round(value * 100);

export function recordPayment(db, id, { amount, method, date }) {
  const invoice = byId(db.invoices, id);
  if (!invoice) throw new Error("This invoice is no longer in the workspace.");
  const balance = cents(invoice.amount) - cents(invoice.paid);
  if (!Number.isFinite(amount) || cents(amount) < 1 || cents(amount) > balance)
    throw new Error("Enter a payment within the remaining balance.");
  if (date < invoice.date)
    throw new Error("The payment date must be on or after the invoice date.");
  const next = putRecord(
    db,
    "invoices",
    { paid: (cents(invoice.paid) + cents(amount)) / 100 },
    id,
  );
  return putRecord(next, "payments", {
    invoice: id,
    student: invoice.student,
    amount,
    method,
    date,
  });
}

export function saveSchoolRecord(db, key, values, id) {
  if (key === "transport" && values.assigned > values.capacity)
    throw new Error("Assigned students exceed the vehicle capacity.");
  if (key === "hostel" && values.occupied > values.beds)
    throw new Error("Occupied beds exceed room capacity.");
  if (key === "payroll" && values.deduction > values.gross)
    throw new Error("Deductions exceed gross pay.");
  if (key === "exams" && values.pass > values.full)
    throw new Error("Pass marks exceed full marks.");
  if (
    key === "classes" &&
    db.classes.some(
      (row) =>
        row.id !== id &&
        row.grade === values.grade &&
        row.section === values.section,
    )
  )
    throw new Error("This grade and section already exist.");
  if (
    key === "pages" &&
    db.pages.some((row) => row.id !== id && row.slug === values.slug)
  )
    throw new Error("This page slug already exists.");
  if (key === "invoices") {
    if (values.due < values.date)
      throw new Error("The invoice is due before its issue date.");
    if (values.amount < (byId(db.invoices, id)?.paid ?? 0))
      throw new Error("The amount is below the recorded payments.");
    if (!id) values = { ...values, paid: 0 };
  }
  if (key === "loans") {
    const book = byId(db.books, values.book);
    const onLoan = db.loans.filter(
      (loan) =>
        loan.id !== id &&
        loan.book === values.book &&
        loan.status !== "Returned",
    ).length;
    if (values.due < values.issued)
      throw new Error("The book is due before its issue date.");
    if (values.status !== "Returned" && onLoan >= book.copies)
      throw new Error("All copies of this title are on loan.");
  }
  return putRecord(db, key, values, id);
}
