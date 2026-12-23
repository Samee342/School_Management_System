import {
  byId,
  schoolGrades,
  sections,
  subjects,
  days,
  studentStatuses,
  applicationStatuses,
  snapshotDate,
  feeHeads,
} from "./school-model.js";

const text = (name, label, extra) => ({ name, label, ...extra });
const num = (name, label, min = 0, extra) => ({
  name,
  label,
  type: "number",
  min,
  ...extra,
});
const cash = (name, label, min = 0) =>
  num(name, label, min, { currency: true, step: ".01" });
const day = (name, label, value = snapshotDate) => ({
  name,
  label,
  type: "date",
  value,
});
const select = (name, label, options, value, lookup) => ({
  name,
  label,
  options,
  value,
  lookup,
});
const status = (options, value = options[0]) =>
  select("status", "Status", options, value);
const grade = select("grade", "Grade", schoolGrades);
const section = select("section", "Section", sections, "A");
const email = (label = "Email address", required = true) =>
  text("email", label, { type: "email", required });
const live = ["Active", "Inactive"];
const publishing = ["Draft", "Published"];
const student = select(
  "student",
  "Student",
  (db) =>
    db.students.map(({ id, name, grade }) => [
      id,
      `${name} · ${grade} · ${id}`,
    ]),
  undefined,
  (db, id) => byId(db.students, id)?.name ?? id,
);
const staff = (name, label, teachersOnly = false) =>
  select(
    name,
    label,
    (db) =>
      db.staff
        .filter((row) => !teachersOnly || row.role === "Teacher")
        .map(({ id, name }) => [id, name]),
    undefined,
    (db, id) => byId(db.staff, id)?.name ?? id,
  );
const subject = select("subject", "Subject", subjects);
const searchableStudent = {
  name: "student",
  label: "Search student",
  type: "student-search",
  required: true,
  options: (db) =>
    db.students.map(({ id, name, grade, section }) => ({
      id,
      name,
      grade,
      section,
    })),
};
export const schoolSections = {
  students: {
    title: "Students",
    description:
      "Manage enrolled learners, class assignments and school profiles.",
    action: "Add student",
    fields: [
      text("name", "Name"),
      grade,
      section,
      num("roll", "Roll number", 1, { required: false }),
      day("dob", "Date of birth", () => undefined),
      text("guardian", "Guardian name", { required: false }),
      email("Guardian email", false),
      day("joined", "Admission date"),
      status(studentStatuses),
    ],
    hidden: ["dob", "email"],
  },
  admissions: {
    title: "Admissions",
    description: "Review applicants and enroll accepted students.",
    action: "New application",
    fields: [
      text("name", "Applicant"),
      grade,
      text("guardian", "Guardian name"),
      email("Guardian email"),
      day("date", "Application date"),
      status(applicationStatuses),
    ],
    hidden: ["email"],
  },
  staff: {
    title: "Teachers & Staff",
    description: "Manage employee profiles, roles, and subject assignments.",
    action: "Add employee",
    fields: [
      text("name", "Employee"),
      select("role", "Role", [
        "Teacher",
        "Accountant",
        "Receptionist",
        "Librarian",
        "Transport Coordinator",
        "HR Officer",
      ]),
      select("subject", "Subject / department", [
        ...subjects,
        "Administration",
      ]),
      email(),
      cash("salary", "Monthly salary"),
      day("joined", "Joined"),
      status(live),
    ],
    hidden: ["salary"],
  },
  classes: {
    title: "Academic Setup",
    description:
      "Configure grade levels, class sections, and subject offerings.",
    action: "Add section",
    fields: [
      grade,
      section,
      num("capacity", "Capacity", 1),
      staff("teacher", "Class teacher", true),
    ],
  },
  timetable: {
    title: "Timetable",
    description: "Schedule teachers, subjects, classrooms, and weekly periods.",
    action: "Add period",
    fields: [
      grade,
      section,
      select("day", "Day", days),
      text("period", "Period"),
      subject,
      staff("teacher", "Teacher", true),
      text("room", "Classroom"),
    ],
  },
  exams: {
    title: "Examinations",
    description: "Configure examinations, enter marks, and publish results.",
    action: "Create exam",
    fields: [
      text("name", "Exam"),
      select("term", "Term", ["First Term", "Second Term", "Final Term"]),
      grade,
      subject,
      num("full", "Full marks", 1),
      num("pass", "Pass marks"),
      day("start", "Exam date"),
      status(publishing),
    ],
    hidden: ["term", "pass"],
  },
  homework: {
    title: "Homework & Learning",
    description: "Manage assignments and learning resources by class.",
    action: "Add assignment",
    fields: [
      text("title", "Assignment"),
      grade,
      subject,
      day("due", "Due date"),
      status(publishing),
    ],
  },
  invoices: {
    title: "Fees & Finance",
    description: "Create fee invoices, record payments, and track balances.",
    action: "Create invoice",
    fields: [
      searchableStudent,
      select(
        "head",
        "Fee head",
        feeHeads.map(([head]) => head),
      ),
      cash("amount", "Amount (NPR)", 0.01),
      day("date", "Issued"),
      day("due", "Due date"),
    ],
  },
  expenses: {
    title: "Accounting",
    description: "Review school income and record approved expenditures.",
    action: "Add expense",
    fields: [
      text("description", "Expense"),
      text("category", "Category"),
      cash("amount", "Amount (NPR)", 0.01),
      day("date", "Date"),
      status(["Draft", "Posted"]),
    ],
  },
  payroll: {
    title: "HR & Payroll",
    description: "Review salary runs, deductions, and staff pay records.",
    action: "Create payroll",
    fields: [
      staff("staff", "Employee"),
      text("month", "Month", {
        type: "month",
        value: (year) => snapshotDate(year).slice(0, 7),
      }),
      cash("gross", "Gross pay"),
      cash("deduction", "Deductions"),
      status(["Draft", "Approved", "Paid"]),
    ],
  },
  books: {
    title: "Library",
    description: "Manage the book catalog, borrowing, and returns.",
    action: "Add book",
    fields: [
      text("title", "Book title"),
      text("category", "Category"),
      num("copies", "Copies", 1),
    ],
  },
  loans: {
    action: "Issue book",
    fields: [
      select(
        "book",
        "Book",
        (db) => db.books.map(({ id, title }) => [id, title]),
        undefined,
        (db, id) => byId(db.books, id)?.title ?? id,
      ),
      student,
      day("issued", "Issued"),
      day("due", "Due date"),
      status(["Issued", "Overdue", "Returned"]),
    ],
  },
  transport: {
    title: "Transport",
    description: "Manage routes, vehicles, drivers, and seat allocations.",
    action: "Add route",
    fields: [
      text("route", "Route"),
      text("vehicle", "Vehicle"),
      text("driver", "Driver"),
      num("capacity", "Seat capacity", 1),
      num("assigned", "Assigned students"),
      cash("fee", "Fee (NPR)"),
      status(live),
    ],
  },
  hostel: {
    title: "Hostel",
    description: "Manage hostel rooms, bed capacity, and resident allocation.",
    action: "Add room",
    fields: [
      text("room", "Room"),
      text("block", "Block"),
      num("beds", "Beds", 1),
      num("occupied", "Occupied beds"),
      cash("fee", "Fee (NPR)"),
      status(live),
    ],
  },
  inventory: {
    title: "Inventory & Assets",
    description: "Track school stock, supplies, and assets.",
    action: "Add item",
    fields: [
      text("name", "Item"),
      text("category", "Category"),
      num("stock", "Quantity"),
      text("unit", "Unit"),
      cash("cost", "Unit cost (NPR)"),
    ],
  },
  notices: {
    title: "Notices & Events",
    description:
      "Manage announcements and events for students, staff, and families.",
    action: "Create notice",
    fields: [
      text("title", "Title"),
      select("audience", "Audience", [
        "All students",
        "Parents",
        "Staff",
        "Everyone",
      ]),
      day("date", "Date"),
      status(publishing),
      text("body", "Message", { type: "textarea" }),
    ],
    hidden: ["body"],
  },
  documents: {
    title: "Documents & ID Cards",
    description: "Prepare student cards, letters, and certificate records.",
    action: "Create document",
    fields: [
      student,
      select("type", "Document type", [
        "Student ID card",
        "Character certificate",
        "Transfer certificate",
        "Enrollment letter",
      ]),
      day("date", "Date"),
      status(["Draft", "Generated"]),
    ],
  },
  pages: {
    title: "Website CMS",
    description: "Manage school website pages and preview their content.",
    action: "New page",
    fields: [
      text("title", "Page title"),
      text("slug", "Page slug"),
      status(publishing),
      text("body", "Page content", { type: "textarea" }),
    ],
    hidden: ["body"],
  },
};

export function editorFields(key, db, row = {}) {
  return schoolSections[key].fields.map((field) => ({
    ...field,
    options:
      typeof field.options === "function" ? field.options(db) : field.options,
    value:
      row[field.name] ??
      (typeof field.value === "function" ? field.value(db.year) : field.value),
  }));
}
