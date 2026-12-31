import React, { useState, useMemo } from "react";
import {
  CalendarCheck,
  Coins,
  FileText,
  Wallet,
  Receipt,
  CreditCard,
  BookOpen,
  Bus,
  Home,
  GraduationCap,
  ClipboardCheck,
  Search,
  ChevronDown,
  ChevronUp,
  ArrowUpRight,
  ArrowDownRight,
  Download,
  X,
  CheckCircle2,
  Clock,
  AlertCircle,
  Users,
  BarChart3,
  Eye,
  Plus,
} from "lucide-react";

/* ============================================================
   DEMO DATA
   ============================================================ */

const GRADES = [
  "Nursery",
  "KG",
  "Grade 1",
  "Grade 2",
  "Grade 3",
  "Grade 4",
  "Grade 5",
  "Grade 6",
  "Grade 7",
  "Grade 8",
  "Grade 9",
  "Grade 10",
];
const SECTIONS = ["A", "B", "C"];

const FEE_HEADS = [
  {
    id: "tuition",
    label: "Tuition Fee",
    icon: GraduationCap,
    color: "amber",
    frequency: "Monthly",
    sampleAmount: 4500,
  },
  {
    id: "transport",
    label: "Transport Fee",
    icon: Bus,
    color: "blue",
    frequency: "Monthly",
    sampleAmount: 1800,
  },
  {
    id: "hostel",
    label: "Hostel Fee",
    icon: Home,
    color: "emerald",
    frequency: "Quarterly",
    sampleAmount: 12000,
  },
  {
    id: "exam",
    label: "Examination Fee",
    icon: ClipboardCheck,
    color: "purple",
    frequency: "Per Term",
    sampleAmount: 2500,
  },
  {
    id: "library",
    label: "Library Fee",
    icon: BookOpen,
    color: "rose",
    frequency: "Annual",
    sampleAmount: 1200,
  },
  {
    id: "lab",
    label: "Lab & Activity Fee",
    icon: BarChart3,
    color: "cyan",
    frequency: "Annual",
    sampleAmount: 3000,
  },
];

const STUDENTS = [
  {
    id: "S001",
    name: "Aarav Sharma",
    grade: "Grade 5",
    section: "A",
    roll: 1,
    guardian: "Ramesh Sharma",
    phone: "9841001101",
  },
  {
    id: "S002",
    name: "Sita Thapa",
    grade: "Grade 5",
    section: "A",
    roll: 2,
    guardian: "Bikash Thapa",
    phone: "9841001102",
  },
  {
    id: "S003",
    name: "Bibek Gurung",
    grade: "Grade 5",
    section: "B",
    roll: 3,
    guardian: "Dinesh Gurung",
    phone: "9841001103",
  },
  {
    id: "S004",
    name: "Anisha Karki",
    grade: "Grade 6",
    section: "A",
    roll: 4,
    guardian: "Prakash Karki",
    phone: "9841001104",
  },
  {
    id: "S005",
    name: "Rohan Adhikari",
    grade: "Grade 6",
    section: "A",
    roll: 5,
    guardian: "Suresh Adhikari",
    phone: "9841001105",
  },
  {
    id: "S006",
    name: "Priya Maharjan",
    grade: "Grade 7",
    section: "A",
    roll: 6,
    guardian: "Rajesh Maharjan",
    phone: "9841001106",
  },
  {
    id: "S007",
    name: "Kiran Tamang",
    grade: "Grade 7",
    section: "B",
    roll: 7,
    guardian: "Mohan Tamang",
    phone: "9841001107",
  },
  {
    id: "S008",
    name: "Sneha Rai",
    grade: "Grade 8",
    section: "A",
    roll: 8,
    guardian: "Hari Rai",
    phone: "9841001108",
  },
  {
    id: "S009",
    name: "Arjun Limbu",
    grade: "Grade 8",
    section: "B",
    roll: 9,
    guardian: "Kumar Limbu",
    phone: "9841001109",
  },
  {
    id: "S010",
    name: "Nisha Shrestha",
    grade: "Grade 9",
    section: "A",
    roll: 10,
    guardian: "Pradeep Shrestha",
    phone: "9841001110",
  },
  {
    id: "S011",
    name: "Dipesh Bhandari",
    grade: "Grade 9",
    section: "A",
    roll: 11,
    guardian: "Nabin Bhandari",
    phone: "9841001111",
  },
  {
    id: "S012",
    name: "Puja Bhattarai",
    grade: "Grade 10",
    section: "A",
    roll: 12,
    guardian: "Kedar Bhattarai",
    phone: "9841001112",
  },
  {
    id: "S013",
    name: "Sagar Poudel",
    grade: "Grade 10",
    section: "A",
    roll: 13,
    guardian: "Ganesh Poudel",
    phone: "9841001113",
  },
  {
    id: "S014",
    name: "Rita Chaudhary",
    grade: "Grade 4",
    section: "A",
    roll: 14,
    guardian: "Ram Chaudhary",
    phone: "9841001114",
  },
  {
    id: "S015",
    name: "Manish Yadav",
    grade: "Grade 4",
    section: "B",
    roll: 15,
    guardian: "Shyam Yadav",
    phone: "9841001115",
  },
  {
    id: "S016",
    name: "Kabita Magar",
    grade: "Grade 3",
    section: "A",
    roll: 16,
    guardian: "Tek Bahadur",
    phone: "9841001116",
  },
  {
    id: "S017",
    name: "Umesh Ghimire",
    grade: "Grade 3",
    section: "A",
    roll: 17,
    guardian: "Laxman Ghimire",
    phone: "9841001117",
  },
  {
    id: "S018",
    name: "Sujata Poudel",
    grade: "Grade 2",
    section: "A",
    roll: 18,
    guardian: "Bishnu Poudel",
    phone: "9841001118",
  },
  {
    id: "S019",
    name: "Nabin BK",
    grade: "Grade 2",
    section: "B",
    roll: 19,
    guardian: "Prem BK",
    phone: "9841001119",
  },
  {
    id: "S020",
    name: "Asmita KC",
    grade: "Grade 1",
    section: "A",
    roll: 20,
    guardian: "Dipak KC",
    phone: "9841001120",
  },
  {
    id: "S021",
    name: "Bipin Shah",
    grade: "Grade 1",
    section: "A",
    roll: 21,
    guardian: "Mukesh Shah",
    phone: "9841001121",
  },
  {
    id: "S022",
    name: "Kritika Jha",
    grade: "KG",
    section: "A",
    roll: 22,
    guardian: "Sanjay Jha",
    phone: "9841001122",
  },
  {
    id: "S023",
    name: "Aayush Neupane",
    grade: "KG",
    section: "B",
    roll: 23,
    guardian: "Pawan Neupane",
    phone: "9841001123",
  },
  {
    id: "S024",
    name: "Simran Bista",
    grade: "Nursery",
    section: "A",
    roll: 24,
    guardian: "Deepak Bista",
    phone: "9841001124",
  },
];

// Generate invoices per student per fee head
const generateInvoices = () => {
  const invoices = [];
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun"];
  STUDENTS.forEach((student) => {
    FEE_HEADS.forEach((head) => {
      if (head.id === "transport" && parseInt(student.roll) % 3 !== 0) return;
      if (head.id === "hostel" && parseInt(student.roll) % 4 !== 0) return;
      if (head.id === "lab" && !["Grade 9", "Grade 10"].includes(student.grade))
        return;

      const periods =
        head.frequency === "Monthly"
          ? months
          : head.frequency === "Quarterly"
            ? ["Q1", "Q2"]
            : ["Annual"];
      periods.forEach((period, idx) => {
        const amount = head.sampleAmount;
        const paidRatio = [1, 1, 1, 0.5, 0][(parseInt(student.roll) + idx) % 5];
        const paid = Math.round(amount * paidRatio);
        const status =
          paid >= amount ? "Paid" : paid > 0 ? "Partial" : "Pending";
        invoices.push({
          id: `INV-${student.id}-${head.id}-${period}`,
          studentId: student.id,
          studentName: student.name,
          grade: student.grade,
          section: student.section,
          feeHead: head.id,
          feeHeadLabel: head.label,
          period,
          amount,
          paid,
          balance: amount - paid,
          status,
          date: `2024-${String((idx % 12) + 1).padStart(2, "0")}-15`,
          dueDate: `2024-${String((idx % 12) + 1).padStart(2, "0")}-28`,
        });
      });
    });
  });
  return invoices;
};

const INITIAL_INVOICES = generateInvoices();
const INITIAL_PAYMENTS = INITIAL_INVOICES.filter((i) => i.paid > 0).map(
  (inv, idx) => ({
    id: `RCP-${String(idx + 1).padStart(4, "0")}`,
    invoiceId: inv.id,
    studentId: inv.studentId,
    studentName: inv.studentName,
    grade: inv.grade,
    section: inv.section,
    feeHead: inv.feeHead,
    feeHeadLabel: inv.feeHeadLabel,
    amount: inv.paid,
    method: ["Cash", "Bank transfer", "eSewa", "Khalti", "Cheque"][idx % 5],
    date: inv.date,
    status: "Completed",
  }),
);

/* ============================================================
   HELPERS
   ============================================================ */

const money = (n) =>
  `NPR ${Number(n || 0).toLocaleString("en-IN", { maximumFractionDigits: 0 })}`;
const dateFmt = (d) =>
  new Date(d).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
const sum = (arr, fn) => arr.reduce((acc, item) => acc + fn(item), 0);

const colorMap = {
  amber: {
    bg: "bg-amber-50",
    text: "text-amber-700",
    border: "border-amber-200",
    bar: "bg-amber-500",
    ring: "ring-amber-500",
  },
  blue: {
    bg: "bg-blue-50",
    text: "text-blue-700",
    border: "border-blue-200",
    bar: "bg-blue-500",
    ring: "ring-blue-500",
  },
  emerald: {
    bg: "bg-emerald-50",
    text: "text-emerald-700",
    border: "border-emerald-200",
    bar: "bg-emerald-500",
    ring: "ring-emerald-500",
  },
  purple: {
    bg: "bg-purple-50",
    text: "text-purple-700",
    border: "border-purple-200",
    bar: "bg-purple-500",
    ring: "ring-purple-500",
  },
  rose: {
    bg: "bg-rose-50",
    text: "text-rose-700",
    border: "border-rose-200",
    bar: "bg-rose-500",
    ring: "ring-rose-500",
  },
  cyan: {
    bg: "bg-cyan-50",
    text: "text-cyan-700",
    border: "border-cyan-200",
    bar: "bg-cyan-500",
    ring: "ring-cyan-500",
  },
};

const statusStyles = {
  Paid: "bg-emerald-50 text-emerald-700 border-emerald-200",
  Partial: "bg-amber-50 text-amber-700 border-amber-200",
  Pending: "bg-gray-100 text-gray-600 border-gray-200",
  Overdue: "bg-rose-50 text-rose-700 border-rose-200",
};

/* ============================================================
   SMALL COMPONENTS
   ============================================================ */

function MetricCard({
  label,
  value,
  note,
  icon: Icon,
  trend,
  trendUp,
  color = "amber",
}) {
  const c = colorMap[color];
  return (
    <div className="min-w-0 rounded-xl border border-gray-200 bg-white p-5 transition hover:shadow-sm">
      <div className="flex items-center justify-between gap-3">
        <span className="text-xs font-medium text-gray-500">{label}</span>
        <div
          className={`flex h-9 w-9 items-center justify-center rounded-lg ${c.bg} ${c.text}`}
        >
          <Icon size={18} />
        </div>
      </div>
      <h3 className="mt-4 break-words text-xl font-bold tracking-tight text-gray-900">
        {value}
      </h3>
      <div className="mt-1 flex items-center gap-2">
        <p className="text-[11px] text-gray-400">{note}</p>
        {trend && (
          <span
            className={`inline-flex items-center gap-0.5 text-[11px] font-semibold ${trendUp ? "text-emerald-600" : "text-rose-600"}`}
          >
            {trendUp ? (
              <ArrowUpRight size={12} />
            ) : (
              <ArrowDownRight size={12} />
            )}
            {trend}
          </span>
        )}
      </div>
    </div>
  );
}

function StatusBadge({ status }) {
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[10px] font-semibold ${statusStyles[status] || statusStyles.Pending}`}
    >
      {status === "Paid" && <CheckCircle2 size={10} />}
      {status === "Partial" && <Clock size={10} />}
      {status === "Pending" && <AlertCircle size={10} />}
      {status === "Overdue" && <AlertCircle size={10} />}
      {status}
    </span>
  );
}

function FeeHeadPill({ headId }) {
  const head = FEE_HEADS.find((h) => h.id === headId);
  if (!head) return null;
  const c = colorMap[head.color];
  const Icon = head.icon;
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-md border px-2 py-0.5 text-[10px] font-semibold ${c.bg} ${c.text} ${c.border}`}
    >
      <Icon size={10} />
      {head.label}
    </span>
  );
}

/* ============================================================
   MAIN PAGE
   ============================================================ */

export function FeesAndFinance() {
  const [invoices, setInvoices] = useState(INITIAL_INVOICES);
  const [payments, setPayments] = useState(INITIAL_PAYMENTS);
  const [tab, setTab] = useState("Overview");
  const [search, setSearch] = useState("");
  const [gradeFilter, setGradeFilter] = useState("All");
  const [sectionFilter, setSectionFilter] = useState("All");
  const [headFilter, setHeadFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [expandedGrade, setExpandedGrade] = useState(null);
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [selectedStudentForPay, setSelectedStudentForPay] = useState(null);
  const [showPaymentModal, setShowPaymentModal] = useState(false);

  // ---- Receipt state (NEW) ----
  const [receiptPayment, setReceiptPayment] = useState(null);
  const [savedReceiptIds, setSavedReceiptIds] = useState([]);

  const today = "2024-06-30";

  const total = sum(invoices, (i) => i.amount);
  const paid = sum(invoices, (i) => i.paid);
  const outstanding = total - paid;
  const collectionRate = total > 0 ? Math.round((paid / total) * 100) : 0;

  // ---------- Student-level aggregation (one row per student) ----------
  const studentSummaries = useMemo(() => {
    return STUDENTS.map((s) => {
      const invs = invoices.filter((i) => i.studentId === s.id);
      const totalAmt = sum(invs, (i) => i.amount);
      const paidAmt = sum(invs, (i) => i.paid);
      const balance = totalAmt - paidAmt;
      let status = "Pending";
      if (totalAmt > 0 && paidAmt >= totalAmt) status = "Paid";
      else if (paidAmt > 0) status = "Partial";
      return {
        ...s,
        total: totalAmt,
        paid: paidAmt,
        balance,
        status,
        invoiceCount: invs.length,
        invoices: invs,
        feeHeads: [...new Set(invs.map((i) => i.feeHead))],
      };
    });
  }, [invoices]);

  const filteredStudents = useMemo(() => {
    return studentSummaries.filter((s) => {
      if (
        search &&
        !s.name.toLowerCase().includes(search.toLowerCase()) &&
        !s.id.toLowerCase().includes(search.toLowerCase())
      )
        return false;
      if (gradeFilter !== "All" && s.grade !== gradeFilter) return false;
      if (sectionFilter !== "All" && s.section !== sectionFilter) return false;
      if (headFilter !== "All" && !s.feeHeads.includes(headFilter))
        return false;
      if (statusFilter !== "All" && s.status !== statusFilter) return false;
      return true;
    });
  }, [
    studentSummaries,
    search,
    gradeFilter,
    sectionFilter,
    headFilter,
    statusFilter,
  ]);

  const filteredPayments = useMemo(() => {
    return payments.filter((p) => {
      if (
        search &&
        !p.studentName.toLowerCase().includes(search.toLowerCase()) &&
        !p.id.toLowerCase().includes(search.toLowerCase())
      )
        return false;
      if (gradeFilter !== "All" && p.grade !== gradeFilter) return false;
      if (sectionFilter !== "All" && p.section !== sectionFilter) return false;
      if (headFilter !== "All" && p.feeHead !== headFilter) return false;
      return true;
    });
  }, [payments, search, gradeFilter, sectionFilter, headFilter]);

  // ---------- Grade-wise collection ----------
  const gradeStats = useMemo(() => {
    return GRADES.map((grade) => {
      const invs = invoices.filter((i) => i.grade === grade);
      const totalAmt = sum(invs, (i) => i.amount);
      const paidAmt = sum(invs, (i) => i.paid);
      const sections = SECTIONS.map((sec) => {
        const sInvs = invs.filter((i) => i.section === sec);
        return {
          section: sec,
          total: sum(sInvs, (i) => i.amount),
          paid: sum(sInvs, (i) => i.paid),
          students: STUDENTS.filter(
            (s) => s.grade === grade && s.section === sec,
          ).length,
        };
      }).filter((s) => s.students > 0);
      return {
        grade,
        total: totalAmt,
        paid: paidAmt,
        outstanding: totalAmt - paidAmt,
        rate: totalAmt > 0 ? Math.round((paidAmt / totalAmt) * 100) : 0,
        studentCount: STUDENTS.filter((s) => s.grade === grade).length,
        sections,
      };
    }).filter((g) => g.studentCount > 0);
  }, [invoices]);

  // ---------- Fee head wise collection ----------
  const headStats = useMemo(() => {
    return FEE_HEADS.map((head) => {
      const invs = invoices.filter((i) => i.feeHead === head.id);
      const totalAmt = sum(invs, (i) => i.amount);
      const paidAmt = sum(invs, (i) => i.paid);
      return {
        ...head,
        total: totalAmt,
        paid: paidAmt,
        outstanding: totalAmt - paidAmt,
        rate: totalAmt > 0 ? Math.round((paidAmt / totalAmt) * 100) : 0,
        count: invs.length,
      };
    });
  }, [invoices]);

  const tabs = [
    { label: "Overview", icon: BarChart3 },
    { label: "Students", icon: Users },
    { label: "Payments", icon: CreditCard },
    { label: "Fee Structure", icon: BookOpen },
    { label: "Grade & Section", icon: GraduationCap },
  ];

  const clearFilters = () => {
    setSearch("");
    setGradeFilter("All");
    setSectionFilter("All");
    setHeadFilter("All");
    setStatusFilter("All");
  };

  const hasFilters =
    search ||
    gradeFilter !== "All" ||
    sectionFilter !== "All" ||
    headFilter !== "All" ||
    statusFilter !== "All";

  // ---------- Apply a payment ----------
  const applyPayment = ({ studentId, feeHeadId, amount, method, date }) => {
    const amt = Number(amount);
    if (!amt || amt <= 0) return;

    setInvoices((prev) => {
      let remaining = amt;
      const targets = prev
        .filter(
          (i) =>
            i.studentId === studentId &&
            (feeHeadId === "all" || i.feeHead === feeHeadId) &&
            i.balance > 0,
        )
        .sort((a, b) => (a.dueDate < b.dueDate ? -1 : 1));
      return prev.map((inv) => {
        if (remaining <= 0 || !targets.includes(inv)) return inv;
        const pay = Math.min(remaining, inv.balance);
        remaining -= pay;
        const newPaid = inv.paid + pay;
        const newBalance = inv.amount - newPaid;
        return {
          ...inv,
          paid: newPaid,
          balance: newBalance,
          status:
            newBalance <= 0 ? "Paid" : newPaid > 0 ? "Partial" : "Pending",
        };
      });
    });

    setPayments((prev) => {
      const student = STUDENTS.find((s) => s.id === studentId);
      const newPayment = {
        id: `RCP-${String(prev.length + 1).padStart(4, "0")}`,
        invoiceId:
          feeHeadId === "all"
            ? `${studentId}-ALL`
            : `${studentId}-${feeHeadId}`,
        studentId,
        studentName: student?.name || studentId,
        grade: student?.grade || "",
        section: student?.section || "",
        feeHead: feeHeadId === "all" ? "tuition" : feeHeadId,
        feeHeadLabel:
          feeHeadId === "all"
            ? "Multiple"
            : FEE_HEADS.find((h) => h.id === feeHeadId)?.label || feeHeadId,
        amount: amt,
        method,
        date,
        status: "Completed",
      };
      return [newPayment, ...prev];
    });
  };

  // ---------- Save receipt (NEW) ----------
  const saveReceipt = (paymentId) => {
    setSavedReceiptIds((prev) =>
      prev.includes(paymentId) ? prev : [...prev, paymentId],
    );
  };

  return (
    <div className="min-h-screen bg-gray-50/50 p-4 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-7xl space-y-6">
        {/* ============ PAGE HEADING ============ */}
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <div className="mb-1 flex items-center gap-2">
              <span className="text-[10px] font-bold uppercase tracking-[1.5px] text-amber-700">
                Fees & Finance
              </span>
              <span className="h-1 w-1 rounded-full bg-amber-400" />
              <span className="text-[10px] font-medium text-gray-400">
                Academic Year 2024
              </span>
            </div>
            <h1 className="text-2xl font-bold tracking-tight text-gray-900">
              Fees & Finance
            </h1>
            <p className="mt-1 text-sm text-gray-500">
              Complete accounting of all fee collections — tuition, transport,
              hostel, examination and more.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <div className="flex items-center gap-2 rounded-lg border border-gray-200 bg-white px-3 py-2 text-xs text-gray-600">
              <CalendarCheck size={15} className="text-amber-700" />
              Academic year 2024
            </div>
            <button
              onClick={() => {
                setSelectedStudentForPay(null);
                setShowPaymentModal(true);
              }}
              className="inline-flex items-center gap-1.5 rounded-lg border border-amber-600 bg-amber-50 px-4 py-2 text-xs font-semibold text-amber-700 transition hover:bg-amber-100"
            >
              <Wallet size={14} /> Record Payment
            </button>
            <button className="inline-flex items-center gap-1.5 rounded-lg bg-amber-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-amber-700">
              <Plus size={14} /> Create Invoice
            </button>
          </div>
        </div>

        {/* ============ METRIC CARDS ============ */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <MetricCard
            label="Total Billed"
            value={money(total)}
            note={`${invoices.length} invoices generated`}
            icon={FileText}
            trend="12.5%"
            trendUp
            color="amber"
          />
          <MetricCard
            label="Collected"
            value={money(paid)}
            note={`${collectionRate}% collection rate`}
            icon={Wallet}
            trend="8.3%"
            trendUp
            color="emerald"
          />
          <MetricCard
            label="Outstanding"
            value={money(outstanding)}
            note="Remaining fee balance"
            icon={Coins}
            trend="3.1%"
            trendUp={false}
            color="rose"
          />
          <MetricCard
            label="Total Students"
            value={STUDENTS.length}
            note={`${GRADES.length} grades · ${SECTIONS.length} sections`}
            icon={Users}
            color="blue"
          />
        </div>

        {/* ============ TABS ============ */}
        <div className="border-b border-gray-200">
          <div className="flex gap-1 overflow-x-auto">
            {tabs.map(({ label, icon: Icon }) => (
              <button
                key={label}
                type="button"
                onClick={() => setTab(label)}
                className={`flex shrink-0 items-center gap-2 border-b-2 px-4 py-3 text-xs font-semibold transition ${
                  tab === label
                    ? "border-amber-600 text-amber-700"
                    : "border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-800"
                }`}
              >
                <Icon size={15} />
                {label}
              </button>
            ))}
          </div>
        </div>

        {/* ============ FILTER BAR ============ */}
        {(tab === "Students" || tab === "Payments") && (
          <div className="flex flex-wrap items-center gap-2">
            <div className="relative flex-1 sm:max-w-xs">
              <Search
                size={14}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
              />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search student or receipt..."
                className="w-full rounded-lg border border-gray-200 bg-white py-2 pl-9 pr-3 text-xs text-gray-700 placeholder:text-gray-400 focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-500/20"
              />
            </div>
            <select
              value={gradeFilter}
              onChange={(e) => setGradeFilter(e.target.value)}
              className="rounded-lg border border-gray-200 bg-white px-3 py-2 text-xs text-gray-700 focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-500/20"
            >
              <option value="All">All Grades</option>
              {GRADES.map((g) => (
                <option key={g} value={g}>
                  {g}
                </option>
              ))}
            </select>
            <select
              value={sectionFilter}
              onChange={(e) => setSectionFilter(e.target.value)}
              className="rounded-lg border border-gray-200 bg-white px-3 py-2 text-xs text-gray-700 focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-500/20"
            >
              <option value="All">All Sections</option>
              {SECTIONS.map((s) => (
                <option key={s} value={s}>
                  Section {s}
                </option>
              ))}
            </select>
            <select
              value={headFilter}
              onChange={(e) => setHeadFilter(e.target.value)}
              className="rounded-lg border border-gray-200 bg-white px-3 py-2 text-xs text-gray-700 focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-500/20"
            >
              <option value="All">All Fee Heads</option>
              {FEE_HEADS.map((h) => (
                <option key={h.id} value={h.id}>
                  {h.label}
                </option>
              ))}
            </select>
            {tab === "Students" && (
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="rounded-lg border border-gray-200 bg-white px-3 py-2 text-xs text-gray-700 focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-500/20"
              >
                <option value="All">All Statuses</option>
                {["Paid", "Partial", "Pending"].map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            )}
            {hasFilters && (
              <button
                onClick={clearFilters}
                className="inline-flex items-center gap-1 rounded-lg border border-gray-200 bg-white px-3 py-2 text-xs font-medium text-gray-600 transition hover:bg-gray-50"
              >
                <X size={12} /> Clear
              </button>
            )}
            <button className="ml-auto inline-flex items-center gap-1.5 rounded-lg border border-gray-200 bg-white px-3 py-2 text-xs font-medium text-gray-600 transition hover:bg-gray-50">
              <Download size={12} /> Export
            </button>
          </div>
        )}

        {/* ============ TAB: OVERVIEW ============ */}
        {tab === "Overview" && (
          <div className="space-y-6">
            <section className="overflow-hidden rounded-xl border border-gray-200 bg-white">
              <div className="border-b border-gray-100 px-5 py-4">
                <h3 className="text-sm font-semibold text-gray-800">
                  Grade-wise fee collection
                </h3>
                <p className="mt-1 text-xs text-gray-500">
                  Collection summary by grade and section.
                </p>
              </div>
              <div className="divide-y divide-gray-100">
                {gradeStats.map((g) => (
                  <div key={g.grade} className="px-5 py-4">
                    <button
                      type="button"
                      onClick={() =>
                        setExpandedGrade(
                          expandedGrade === g.grade ? null : g.grade,
                        )
                      }
                      className="flex w-full items-center justify-between gap-4 text-left"
                    >
                      <div className="flex items-center gap-3">
                        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-amber-50 text-amber-700">
                          <GraduationCap size={18} />
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-gray-800">
                            {g.grade}
                          </p>
                          <p className="text-[11px] text-gray-500">
                            {g.studentCount} students · {g.sections.length}{" "}
                            sections
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-6">
                        <div className="hidden text-right sm:block">
                          <p className="text-xs font-semibold text-gray-800">
                            {money(g.paid)}
                          </p>
                          <p className="text-[10px] text-gray-400">
                            of {money(g.total)}
                          </p>
                        </div>
                        <div className="w-24">
                          <div className="h-1.5 w-full overflow-hidden rounded-full bg-gray-100">
                            <div
                              className="h-full rounded-full bg-amber-500"
                              style={{ width: `${g.rate}%` }}
                            />
                          </div>
                          <p className="mt-1 text-right text-[10px] font-semibold text-amber-700">
                            {g.rate}%
                          </p>
                        </div>
                        {expandedGrade === g.grade ? (
                          <ChevronUp size={16} className="text-gray-400" />
                        ) : (
                          <ChevronDown size={16} className="text-gray-400" />
                        )}
                      </div>
                    </button>
                    {expandedGrade === g.grade && (
                      <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                        {g.sections.map((s) => (
                          <div
                            key={s.section}
                            className="rounded-lg border border-gray-100 bg-gray-50/50 p-3"
                          >
                            <div className="flex items-center justify-between">
                              <span className="text-xs font-semibold text-gray-700">
                                Section {s.section}
                              </span>
                              <span className="text-[10px] text-gray-500">
                                {s.students} students
                              </span>
                            </div>
                            <div className="mt-2 flex items-center justify-between text-[11px]">
                              <span className="text-gray-500">Collected</span>
                              <span className="font-semibold text-emerald-600">
                                {money(s.paid)}
                              </span>
                            </div>
                            <div className="mt-1 flex items-center justify-between text-[11px]">
                              <span className="text-gray-500">Billed</span>
                              <span className="font-semibold text-gray-700">
                                {money(s.total)}
                              </span>
                            </div>
                            <div className="mt-2 h-1 w-full overflow-hidden rounded-full bg-gray-200">
                              <div
                                className="h-full rounded-full bg-emerald-500"
                                style={{
                                  width: `${s.total > 0 ? Math.round((s.paid / s.total) * 100) : 0}%`,
                                }}
                              />
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </section>

            <section>
              <div className="mb-3">
                <h3 className="text-sm font-semibold text-gray-800">
                  Collection by fee head
                </h3>
                <p className="mt-1 text-xs text-gray-500">
                  Breakdown of all fee categories.
                </p>
              </div>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {headStats.map((h) => {
                  const c = colorMap[h.color];
                  const Icon = h.icon;
                  return (
                    <div
                      key={h.id}
                      className={`rounded-xl border ${c.border} bg-white p-4`}
                    >
                      <div className="flex items-center justify-between">
                        <div
                          className={`flex h-9 w-9 items-center justify-center rounded-lg ${c.bg} ${c.text}`}
                        >
                          <Icon size={18} />
                        </div>
                        <span
                          className={`rounded-full ${c.bg} px-2 py-0.5 text-[10px] font-semibold ${c.text}`}
                        >
                          {h.frequency}
                        </span>
                      </div>
                      <h4 className="mt-3 text-sm font-semibold text-gray-800">
                        {h.label}
                      </h4>
                      <p className="mt-1 text-[11px] text-gray-500">
                        {h.count} invoices
                      </p>
                      <div className="mt-3 space-y-1.5">
                        <div className="flex items-center justify-between text-[11px]">
                          <span className="text-gray-500">Collected</span>
                          <span className="font-semibold text-emerald-600">
                            {money(h.paid)}
                          </span>
                        </div>
                        <div className="flex items-center justify-between text-[11px]">
                          <span className="text-gray-500">Outstanding</span>
                          <span className="font-semibold text-rose-600">
                            {money(h.outstanding)}
                          </span>
                        </div>
                        <div className="flex items-center justify-between text-[11px]">
                          <span className="text-gray-500">Total billed</span>
                          <span className="font-semibold text-gray-700">
                            {money(h.total)}
                          </span>
                        </div>
                      </div>
                      <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-gray-100">
                        <div
                          className={`h-full rounded-full ${c.bar}`}
                          style={{ width: `${h.rate}%` }}
                        />
                      </div>
                      <p
                        className={`mt-1.5 text-right text-[10px] font-semibold ${c.text}`}
                      >
                        {h.rate}% collected
                      </p>
                    </div>
                  );
                })}
              </div>
            </section>
          </div>
        )}

        {/* ============ TAB: STUDENTS (one row per student) ============ */}
        {tab === "Students" && (
          <section className="overflow-hidden rounded-xl border border-gray-200 bg-white">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-100 px-5 py-4">
              <div>
                <h3 className="text-sm font-semibold text-gray-800">
                  Student Fee Accounts
                </h3>
                <p className="mt-1 text-xs text-gray-500">
                  One row per student with total billed, paid and balance across
                  all fee heads.
                </p>
              </div>
              <span className="rounded-md border border-gray-200 bg-gray-50 px-3 py-1.5 text-[11px] font-medium text-gray-500">
                {filteredStudents.length} of {STUDENTS.length} students
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="border-b border-gray-100 bg-gray-50/50 text-[10px] font-semibold uppercase tracking-wider text-gray-500">
                  <tr>
                    <th className="px-4 py-3">Student</th>
                    <th className="px-4 py-3">Grade / Section</th>
                    <th className="px-4 py-3">Fee Heads</th>
                    <th className="px-4 py-3 text-right">Billed</th>
                    <th className="px-4 py-3 text-right">Paid</th>
                    <th className="px-4 py-3 text-right">Balance</th>
                    <th className="px-4 py-3">Status</th>
                    <th className="px-4 py-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {filteredStudents.length === 0 ? (
                    <tr>
                      <td colSpan={8} className="px-4 py-12 text-center">
                        <div className="flex flex-col items-center gap-2">
                          <Search size={24} className="text-gray-300" />
                          <p className="text-xs font-medium text-gray-500">
                            No students found
                          </p>
                          <p className="text-[11px] text-gray-400">
                            Try adjusting your filters
                          </p>
                        </div>
                      </td>
                    </tr>
                  ) : (
                    filteredStudents.map((s) => (
                      <tr key={s.id} className="transition hover:bg-gray-50/50">
                        <td className="px-4 py-3">
                          <p className="font-semibold text-gray-800">
                            {s.name}
                          </p>
                          <p className="text-[10px] text-gray-400">
                            {s.id} · Guardian: {s.guardian}
                          </p>
                        </td>
                        <td className="px-4 py-3">
                          <span className="text-gray-700">{s.grade}</span>
                          <span className="ml-1 text-[10px] text-gray-400">
                            · {s.section}
                          </span>
                        </td>
                        <td className="px-4 py-3">
                          <div className="flex flex-wrap gap-1">
                            {s.feeHeads.slice(0, 3).map((fh) => (
                              <FeeHeadPill key={fh} headId={fh} />
                            ))}
                            {s.feeHeads.length > 3 && (
                              <span className="text-[10px] text-gray-400">
                                +{s.feeHeads.length - 3} more
                              </span>
                            )}
                          </div>
                        </td>
                        <td className="px-4 py-3 text-right font-semibold text-gray-800">
                          {money(s.total)}
                        </td>
                        <td className="px-4 py-3 text-right font-semibold text-emerald-600">
                          {money(s.paid)}
                        </td>
                        <td className="px-4 py-3 text-right font-semibold text-rose-600">
                          {money(s.balance)}
                        </td>
                        <td className="px-4 py-3">
                          <StatusBadge status={s.status} />
                        </td>
                        <td className="px-4 py-3 text-right">
                          <div className="flex items-center justify-end gap-1">
                            <button
                              onClick={() => setSelectedStudent(s)}
                              className="inline-flex items-center gap-1 rounded-md border border-gray-200 px-2 py-1 text-[10px] font-medium text-gray-600 transition hover:bg-gray-50"
                            >
                              <Eye size={10} /> View
                            </button>
                            {s.balance > 0 && (
                              <button
                                onClick={() => {
                                  setSelectedStudentForPay(s);
                                  setShowPaymentModal(true);
                                }}
                                className="inline-flex items-center gap-1 rounded-md border border-amber-200 bg-amber-50 px-2 py-1 text-[10px] font-medium text-amber-700 transition hover:bg-amber-100"
                              >
                                <Wallet size={10} /> Pay
                              </button>
                            )}
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {/* ============ TAB: PAYMENTS ============ */}
        {tab === "Payments" && (
          <section className="overflow-hidden rounded-xl border border-gray-200 bg-white">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-100 px-5 py-4">
              <div>
                <h3 className="text-sm font-semibold text-gray-800">
                  Payments & Receipts
                </h3>
                <p className="mt-1 text-xs text-gray-500">
                  View payment transactions and receipt records.
                </p>
              </div>
              <span className="rounded-md border border-gray-200 bg-gray-50 px-3 py-1.5 text-[11px] font-medium text-gray-500">
                {filteredPayments.length} of {payments.length} records
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="border-b border-gray-100 bg-gray-50/50 text-[10px] font-semibold uppercase tracking-wider text-gray-500">
                  <tr>
                    <th className="px-4 py-3">Receipt</th>
                    <th className="px-4 py-3">Student</th>
                    <th className="px-4 py-3">Grade / Section</th>
                    <th className="px-4 py-3">Fee Head</th>
                    <th className="px-4 py-3 text-right">Amount</th>
                    <th className="px-4 py-3">Method</th>
                    <th className="px-4 py-3">Date</th>
                    <th className="px-4 py-3">Status</th>
                    <th className="px-4 py-3 text-right">Receipt</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {filteredPayments.length === 0 ? (
                    <tr>
                      <td colSpan={9} className="px-4 py-12 text-center">
                        <div className="flex flex-col items-center gap-2">
                          <Search size={24} className="text-gray-300" />
                          <p className="text-xs font-medium text-gray-500">
                            No payments found
                          </p>
                        </div>
                      </td>
                    </tr>
                  ) : (
                    filteredPayments.slice(0, 50).map((p) => (
                      <tr key={p.id} className="transition hover:bg-gray-50/50">
                        <td className="px-4 py-3 font-mono text-[10px] text-gray-500">
                          {p.id}
                        </td>
                        <td className="px-4 py-3">
                          <p className="font-semibold text-gray-800">
                            {p.studentName}
                          </p>
                          <p className="text-[10px] text-gray-400">
                            {p.studentId}
                          </p>
                        </td>
                        <td className="px-4 py-3">
                          <span className="text-gray-700">{p.grade}</span>
                          <span className="ml-1 text-[10px] text-gray-400">
                            · {p.section}
                          </span>
                        </td>
                        <td className="px-4 py-3">
                          <FeeHeadPill headId={p.feeHead} />
                        </td>
                        <td className="px-4 py-3 text-right font-semibold text-emerald-600">
                          {money(p.amount)}
                        </td>
                        <td className="px-4 py-3">
                          <span className="rounded-md border border-gray-200 bg-gray-50 px-2 py-0.5 text-[10px] font-medium text-gray-600">
                            {p.method}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-gray-500">
                          {dateFmt(p.date)}
                        </td>
                        <td className="px-4 py-3">
                          <span className="inline-flex items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50 px-2 py-0.5 text-[10px] font-semibold text-emerald-700">
                            <CheckCircle2 size={10} /> Completed
                          </span>
                        </td>
                        <td className="px-4 py-3 text-right">
                          <button
                            onClick={() => setReceiptPayment(p)}
                            className={`inline-flex items-center gap-1 rounded-md border px-2 py-1 text-[10px] font-medium transition ${
                              savedReceiptIds.includes(p.id)
                                ? "border-emerald-200 bg-emerald-50 text-emerald-700 hover:bg-emerald-100"
                                : "border-amber-200 bg-amber-50 text-amber-700 hover:bg-amber-100"
                            }`}
                          >
                            <Receipt size={10} />
                            {savedReceiptIds.includes(p.id)
                              ? "Saved Receipt"
                              : "Generate Receipt"}
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {/* ============ TAB: FEE STRUCTURE ============ */}
        {tab === "Fee Structure" && (
          <section className="space-y-4">
            <div>
              <h3 className="text-sm font-semibold text-gray-800">
                Fee Structure
              </h3>
              <p className="mt-1 text-xs text-gray-500">
                All school fee categories and billing schedules.
              </p>
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {FEE_HEADS.map((h) => {
                const c = colorMap[h.color];
                const Icon = h.icon;
                return (
                  <div
                    key={h.id}
                    className="rounded-xl border border-gray-200 bg-white p-5"
                  >
                    <div className="flex items-center justify-between">
                      <div
                        className={`flex h-10 w-10 items-center justify-center rounded-lg ${c.bg} ${c.text}`}
                      >
                        <Icon size={20} />
                      </div>
                      <span
                        className={`rounded-full ${c.bg} px-2.5 py-1 text-[10px] font-semibold ${c.text}`}
                      >
                        {h.frequency}
                      </span>
                    </div>
                    <h4 className="mt-4 text-base font-semibold text-gray-900">
                      {h.label}
                    </h4>
                    <p className="mt-1 text-xs text-gray-500">
                      Standard fee amount
                    </p>
                    <p className="mt-2 text-xl font-bold text-gray-900">
                      {money(h.sampleAmount)}
                    </p>
                    <div className="mt-4 border-t border-gray-100 pt-3">
                      <div className="flex items-center justify-between text-[11px]">
                        <span className="text-gray-500">
                          Invoices generated
                        </span>
                        <span className="font-semibold text-gray-700">
                          {headStats.find((s) => s.id === h.id)?.count || 0}
                        </span>
                      </div>
                      <div className="mt-1 flex items-center justify-between text-[11px]">
                        <span className="text-gray-500">Collected</span>
                        <span className="font-semibold text-emerald-600">
                          {money(
                            headStats.find((s) => s.id === h.id)?.paid || 0,
                          )}
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {/* ============ TAB: GRADE & SECTION ============ */}
        {tab === "Grade & Section" && (
          <section className="space-y-4">
            <div>
              <h3 className="text-sm font-semibold text-gray-800">
                Grade & Section Fee Collection
              </h3>
              <p className="mt-1 text-xs text-gray-500">
                Detailed breakdown of fee collection by grade and section.
              </p>
            </div>
            <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
              {gradeStats.map((g) => (
                <div
                  key={g.grade}
                  className="overflow-hidden rounded-xl border border-gray-200 bg-white"
                >
                  <div className="flex items-center justify-between border-b border-gray-100 bg-gray-50/50 px-5 py-3">
                    <div className="flex items-center gap-2">
                      <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-amber-50 text-amber-700">
                        <GraduationCap size={16} />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-gray-800">
                          {g.grade}
                        </p>
                        <p className="text-[10px] text-gray-500">
                          {g.studentCount} students
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-bold text-amber-700">
                        {g.rate}%
                      </p>
                      <p className="text-[10px] text-gray-400">collected</p>
                    </div>
                  </div>
                  <div className="p-4">
                    <div className="mb-3 grid grid-cols-3 gap-2">
                      <div className="rounded-lg bg-gray-50 p-2 text-center">
                        <p className="text-[10px] text-gray-500">Billed</p>
                        <p className="mt-0.5 text-xs font-bold text-gray-800">
                          {money(g.total)}
                        </p>
                      </div>
                      <div className="rounded-lg bg-emerald-50 p-2 text-center">
                        <p className="text-[10px] text-emerald-600">
                          Collected
                        </p>
                        <p className="mt-0.5 text-xs font-bold text-emerald-700">
                          {money(g.paid)}
                        </p>
                      </div>
                      <div className="rounded-lg bg-rose-50 p-2 text-center">
                        <p className="text-[10px] text-rose-600">Due</p>
                        <p className="mt-0.5 text-xs font-bold text-rose-700">
                          {money(g.outstanding)}
                        </p>
                      </div>
                    </div>
                    <div className="space-y-2">
                      {g.sections.map((s) => (
                        <div
                          key={s.section}
                          className="flex items-center gap-3"
                        >
                          <span className="w-16 text-[11px] font-medium text-gray-600">
                            Section {s.section}
                          </span>
                          <div className="flex-1">
                            <div className="h-1.5 w-full overflow-hidden rounded-full bg-gray-100">
                              <div
                                className="h-full rounded-full bg-amber-500"
                                style={{
                                  width: `${s.total > 0 ? Math.round((s.paid / s.total) * 100) : 0}%`,
                                }}
                              />
                            </div>
                          </div>
                          <span className="w-20 text-right text-[10px] text-gray-500">
                            {money(s.paid)}
                          </span>
                          <span className="w-12 text-right text-[10px] font-semibold text-amber-700">
                            {s.total > 0
                              ? Math.round((s.paid / s.total) * 100)
                              : 0}
                            %
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* ============ STUDENT DETAIL MODAL (invoice breakdown) ============ */}
        {selectedStudent && !showPaymentModal && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
            onClick={() => setSelectedStudent(null)}
          >
            <div
              className="w-full max-w-2xl rounded-xl bg-white p-6 shadow-xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-base font-semibold text-gray-900">
                    {selectedStudent.name}
                  </h3>
                  <p className="mt-0.5 text-xs text-gray-500">
                    {selectedStudent.grade} · Section {selectedStudent.section}{" "}
                    · {selectedStudent.id}
                  </p>
                </div>
                <button
                  onClick={() => setSelectedStudent(null)}
                  className="rounded-md p-1 text-gray-400 hover:bg-gray-100"
                >
                  <X size={16} />
                </button>
              </div>

              <div className="mt-4 grid grid-cols-3 gap-2">
                <div className="rounded-lg bg-gray-50 p-3 text-center">
                  <p className="text-[10px] text-gray-500">Total Billed</p>
                  <p className="mt-1 text-sm font-bold text-gray-800">
                    {money(selectedStudent.total)}
                  </p>
                </div>
                <div className="rounded-lg bg-emerald-50 p-3 text-center">
                  <p className="text-[10px] text-emerald-600">Paid</p>
                  <p className="mt-1 text-sm font-bold text-emerald-700">
                    {money(selectedStudent.paid)}
                  </p>
                </div>
                <div className="rounded-lg bg-rose-50 p-3 text-center">
                  <p className="text-[10px] text-rose-600">Balance</p>
                  <p className="mt-1 text-sm font-bold text-rose-700">
                    {money(selectedStudent.balance)}
                  </p>
                </div>
              </div>

              <div className="mt-4 max-h-64 overflow-y-auto rounded-lg border border-gray-100">
                <table className="w-full text-left text-xs">
                  <thead className="sticky top-0 border-b border-gray-100 bg-gray-50 text-[10px] font-semibold uppercase tracking-wider text-gray-500">
                    <tr>
                      <th className="px-3 py-2">Fee Head</th>
                      <th className="px-3 py-2">Period</th>
                      <th className="px-3 py-2 text-right">Amount</th>
                      <th className="px-3 py-2 text-right">Paid</th>
                      <th className="px-3 py-2 text-right">Balance</th>
                      <th className="px-3 py-2">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-50">
                    {selectedStudent.invoices.map((inv) => (
                      <tr key={inv.id}>
                        <td className="px-3 py-2">
                          <FeeHeadPill headId={inv.feeHead} />
                        </td>
                        <td className="px-3 py-2 text-gray-500">
                          {inv.period}
                        </td>
                        <td className="px-3 py-2 text-right font-semibold text-gray-800">
                          {money(inv.amount)}
                        </td>
                        <td className="px-3 py-2 text-right font-semibold text-emerald-600">
                          {money(inv.paid)}
                        </td>
                        <td className="px-3 py-2 text-right font-semibold text-rose-600">
                          {money(inv.balance)}
                        </td>
                        <td className="px-3 py-2">
                          <StatusBadge status={inv.status} />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="mt-5 flex justify-end gap-2">
                {selectedStudent.balance > 0 && (
                  <button
                    onClick={() => {
                      setSelectedStudentForPay(selectedStudent);
                      setShowPaymentModal(true);
                    }}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-amber-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-amber-700"
                  >
                    <Wallet size={14} /> Record Payment
                  </button>
                )}
                <button
                  onClick={() => setSelectedStudent(null)}
                  className="rounded-lg border border-gray-200 px-4 py-2 text-xs font-medium text-gray-600 transition hover:bg-gray-50"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ============ PAYMENT MODAL ============ */}
        {showPaymentModal && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
            onClick={() => {
              setShowPaymentModal(false);
              setSelectedStudentForPay(null);
            }}
          >
            <div
              className="w-full max-w-md rounded-xl bg-white p-6 shadow-xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between">
                <h3 className="text-base font-semibold text-gray-900">
                  Record Fee Payment
                </h3>
                <button
                  onClick={() => {
                    setShowPaymentModal(false);
                    setSelectedStudentForPay(null);
                  }}
                  className="rounded-md p-1 text-gray-400 hover:bg-gray-100"
                >
                  <X size={16} />
                </button>
              </div>
              <p className="mt-1 text-xs text-gray-500">
                {selectedStudentForPay
                  ? `Balance for ${selectedStudentForPay.name} · ${money(selectedStudentForPay.balance)}`
                  : "Select a student and fee head to record a payment."}
              </p>

              <PaymentForm
                students={STUDENTS}
                studentSummaries={studentSummaries}
                preselectedStudent={selectedStudentForPay}
                today={today}
                onCancel={() => {
                  setShowPaymentModal(false);
                  setSelectedStudentForPay(null);
                }}
                onSave={(payload) => {
                  applyPayment(payload);
                  setShowPaymentModal(false);
                  setSelectedStudentForPay(null);
                }}
              />
            </div>
          </div>
        )}

        {/* ============ RECEIPT PREVIEW MODAL (NEW) ============ */}
        {receiptPayment && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
            onClick={() => setReceiptPayment(null)}
          >
            <div
              className="w-full max-w-md rounded-xl bg-white p-6 shadow-xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-amber-50 text-amber-700">
                    <Receipt size={18} />
                  </div>
                  <div>
                    <h3 className="text-base font-semibold text-gray-900">
                      Payment Receipt
                    </h3>
                    <p className="text-[11px] text-gray-500">
                      {receiptPayment.id}
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => setReceiptPayment(null)}
                  className="rounded-md p-1 text-gray-400 hover:bg-gray-100"
                >
                  <X size={16} />
                </button>
              </div>

              <div className="mt-5 rounded-lg border border-dashed border-gray-200 bg-gray-50/50 p-4">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] text-gray-500">Student</span>
                  <span className="text-xs font-semibold text-gray-800">
                    {receiptPayment.studentName}
                  </span>
                </div>
                <div className="mt-2 flex items-center justify-between">
                  <span className="text-[11px] text-gray-500">
                    Grade / Section
                  </span>
                  <span className="text-xs font-semibold text-gray-800">
                    {receiptPayment.grade} · {receiptPayment.section}
                  </span>
                </div>
                <div className="mt-2 flex items-center justify-between">
                  <span className="text-[11px] text-gray-500">Fee Head</span>
                  <FeeHeadPill headId={receiptPayment.feeHead} />
                </div>
                <div className="mt-2 flex items-center justify-between">
                  <span className="text-[11px] text-gray-500">Method</span>
                  <span className="text-xs font-semibold text-gray-800">
                    {receiptPayment.method}
                  </span>
                </div>
                <div className="mt-2 flex items-center justify-between">
                  <span className="text-[11px] text-gray-500">Date</span>
                  <span className="text-xs font-semibold text-gray-800">
                    {dateFmt(receiptPayment.date)}
                  </span>
                </div>
                <div className="mt-3 border-t border-gray-200 pt-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-gray-700">
                      Amount Paid
                    </span>
                    <span className="text-base font-bold text-emerald-600">
                      {money(receiptPayment.amount)}
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-5 flex justify-end gap-2">
                <button
                  onClick={() => setReceiptPayment(null)}
                  className="rounded-lg border border-gray-200 px-4 py-2 text-xs font-medium text-gray-600 transition hover:bg-gray-50"
                >
                  Close
                </button>
                <button
                  onClick={() => {
                    saveReceipt(receiptPayment.id);
                    setReceiptPayment(null);
                  }}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-semibold text-white transition ${
                    savedReceiptIds.includes(receiptPayment.id)
                      ? "bg-emerald-600 hover:bg-emerald-700"
                      : "bg-amber-600 hover:bg-amber-700"
                  }`}
                >
                  <CheckCircle2 size={14} />
                  {savedReceiptIds.includes(receiptPayment.id)
                    ? "Saved"
                    : "Save Receipt"}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

/* ============================================================
   PAYMENT FORM (reusable for header + row + modal)
   ============================================================ */

function PaymentForm({
  students,
  studentSummaries,
  preselectedStudent,
  today,
  onCancel,
  onSave,
}) {
  const [studentId, setStudentId] = useState(preselectedStudent?.id || "");
  const [feeHeadId, setFeeHeadId] = useState("all");
  const [amount, setAmount] = useState("");
  const [method, setMethod] = useState("Cash");
  const [date, setDate] = useState(today);

  const selectedSummary = studentSummaries.find((s) => s.id === studentId);
  const availableHeads = selectedSummary
    ? FEE_HEADS.filter((h) => selectedSummary.feeHeads.includes(h.id))
    : FEE_HEADS;

  const maxPayable =
    feeHeadId === "all"
      ? selectedSummary?.balance || 0
      : selectedSummary?.invoices
          .filter((i) => i.feeHead === feeHeadId)
          .reduce((a, i) => a + i.balance, 0) || 0;

  return (
    <>
      <div className="mt-4 space-y-3">
        <div>
          <label className="mb-1 block text-xs font-medium text-gray-700">
            Student
          </label>
          <select
            value={studentId}
            onChange={(e) => {
              setStudentId(e.target.value);
              setFeeHeadId("all");
            }}
            className="w-full rounded-lg border border-gray-200 px-3 py-2 text-xs text-gray-700 focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-500/20"
          >
            <option value="">Select a student...</option>
            {students.map((s) => (
              <option key={s.id} value={s.id}>
                {s.name} — {s.grade} {s.section} ({s.id})
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="mb-1 block text-xs font-medium text-gray-700">
            Fee Head
          </label>
          <select
            value={feeHeadId}
            onChange={(e) => setFeeHeadId(e.target.value)}
            className="w-full rounded-lg border border-gray-200 px-3 py-2 text-xs text-gray-700 focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-500/20"
          >
            <option value="all">All outstanding fee heads</option>
            {availableHeads.map((h) => (
              <option key={h.id} value={h.id}>
                {h.label}
              </option>
            ))}
          </select>
        </div>

        {selectedSummary && (
          <div className="rounded-lg border border-amber-100 bg-amber-50/50 px-3 py-2 text-[11px] text-amber-800">
            Outstanding balance:{" "}
            <span className="font-semibold">{money(maxPayable)}</span>
          </div>
        )}

        <div>
          <label className="mb-1 block text-xs font-medium text-gray-700">
            Payment Amount (NPR)
          </label>
          <input
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder={maxPayable ? String(maxPayable) : "0"}
            min={1}
            max={maxPayable || undefined}
            step="0.01"
            className="w-full rounded-lg border border-gray-200 px-3 py-2 text-xs text-gray-700 focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-500/20"
          />
        </div>

        <div className="grid grid-cols-2 gap-2">
          <div>
            <label className="mb-1 block text-xs font-medium text-gray-700">
              Method
            </label>
            <select
              value={method}
              onChange={(e) => setMethod(e.target.value)}
              className="w-full rounded-lg border border-gray-200 px-3 py-2 text-xs text-gray-700 focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-500/20"
            >
              <option>Cash</option>
              <option>Bank transfer</option>
              <option>eSewa</option>
              <option>Khalti</option>
              <option>Cheque</option>
            </select>
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-gray-700">
              Payment Date
            </label>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full rounded-lg border border-gray-200 px-3 py-2 text-xs text-gray-700 focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-500/20"
            />
          </div>
        </div>
      </div>

      <div className="mt-6 flex justify-end gap-2">
        <button
          onClick={onCancel}
          className="rounded-lg border border-gray-200 px-4 py-2 text-xs font-medium text-gray-600 transition hover:bg-gray-50"
        >
          Cancel
        </button>
        <button
          disabled={!studentId || !amount || Number(amount) <= 0}
          onClick={() =>
            onSave({
              studentId,
              feeHeadId,
              amount: Number(amount),
              method,
              date,
            })
          }
          className="inline-flex items-center gap-1.5 rounded-lg bg-amber-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-amber-700 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <CheckCircle2 size={14} /> Save Payment
        </button>
      </div>
    </>
  );
}