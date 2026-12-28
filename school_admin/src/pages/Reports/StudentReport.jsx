import React, { useEffect, useMemo, useState } from "react";
import {
  Download,
  RefreshCw,
  Printer,
  Users,
  Award,
  CheckCircle2,
  AlertTriangle,
  Wallet,
  TrendingUp,
  TrendingDown,
  BookOpen,
  GraduationCap,
  Activity,
  Target,
  ChevronRight,
  Clock,
} from "lucide-react";

/* =========================================================
   MOCK DATA — replace with GET /api/admin/students/report
   All figures are school-wide aggregates, not per-student.
   ========================================================= */
const MOCK_REPORT = {
  generatedAt: "2024-06-10T10:00:00",
  academicYear: "2024–2025",
  term: "Term 4",

  // School-wide headline numbers
  totals: {
    students: 1248,
    enrolled: 1192,
    transferred: 34,
    dropped: 22,
    classes: 36,
  },

  // Examination pass rate
  exams: {
    appeared: 1192,
    passed: 1087,
    failed: 105,
    passRate: 91.2,
    distinctionRate: 18.4,
    avgScore: 74.6,
    previousTermPassRate: 89.1,
    previousTermAvgScore: 73.2,
  },

  // Attendance across the school
  attendance: {
    overallRate: 92.7,
    schoolDays: 120,
    present: 132760,
    authorizedAbsent: 6120,
    unauthorizedAbsent: 4180,
    lateArrivals: 1840,
    previousTermRate: 91.4,
  },

  // Fee collection
  fees: {
    totalBilled: 18450000,
    totalCollected: 16120000,
    outstanding: 2330000,
    collectionRate: 87.4,
    studentsFullyPaid: 987,
    studentsPartial: 142,
    studentsUnpaid: 63,
    overdueOver30Days: 41,
    previousTermRate: 85.1,
  },

  // Class-level breakdown (focus: Grade 8 and Grade 10)
  classes: [
    {
      grade: "Grade 6",
      sections: 6,
      students: 192,
      passRate: 93.2,
      avgScore: 77.4,
      attendance: 94.1,
      feeCollection: 89.2,
    },
    {
      grade: "Grade 7",
      sections: 6,
      students: 198,
      passRate: 90.4,
      avgScore: 74.8,
      attendance: 92.6,
      feeCollection: 87.8,
    },
    {
      grade: "Grade 8",
      sections: 6,
      students: 204,
      passRate: 84.1,
      avgScore: 69.2,
      attendance: 89.4,
      feeCollection: 82.3,
      focus: true,
    },
    {
      grade: "Grade 9",
      sections: 6,
      students: 210,
      passRate: 91.8,
      avgScore: 75.1,
      attendance: 93.2,
      feeCollection: 88.1,
    },
    {
      grade: "Grade 10",
      sections: 6,
      students: 198,
      passRate: 81.6,
      avgScore: 67.8,
      attendance: 88.1,
      feeCollection: 80.4,
      focus: true,
    },
  ],

  // Subject-level pass/fail
  subjects: [
    {
      name: "Mathematics",
      appeared: 1192,
      passed: 912,
      passRate: 76.5,
      avgScore: 66.2,
      trend: "down",
    },
    {
      name: "Science",
      appeared: 1192,
      passed: 1044,
      passRate: 87.6,
      avgScore: 72.4,
      trend: "up",
    },
    {
      name: "English",
      appeared: 1192,
      passed: 1128,
      passRate: 94.6,
      avgScore: 79.8,
      trend: "up",
    },
    {
      name: "Social Studies",
      appeared: 1192,
      passed: 1101,
      passRate: 92.4,
      avgScore: 76.1,
      trend: "flat",
    },
    {
      name: "Computer Science",
      appeared: 1192,
      passed: 1139,
      passRate: 95.6,
      avgScore: 81.2,
      trend: "up",
    },
    {
      name: "Nepali",
      appeared: 1192,
      passed: 1094,
      passRate: 91.8,
      avgScore: 75.6,
      trend: "flat",
    },
  ],

  // Subject performance specifically for focus grades
  focusGrades: {
    "Grade 8": {
      students: 204,
      passRate: 84.1,
      attendance: 89.4,
      feeCollection: 82.3,
      subjects: [
        { name: "Mathematics", passRate: 71.2, avgScore: 61.4 },
        { name: "Science", passRate: 82.4, avgScore: 68.2 },
        { name: "English", passRate: 90.1, avgScore: 74.6 },
      ],
    },
    "Grade 10": {
      students: 198,
      passRate: 81.6,
      attendance: 88.1,
      feeCollection: 80.4,
      subjects: [
        { name: "Mathematics", passRate: 68.4, avgScore: 58.9 },
        { name: "Science", passRate: 78.2, avgScore: 64.7 },
        { name: "English", passRate: 87.4, avgScore: 71.8 },
      ],
    },
  },

  // Short list — students needing focus (NOT a directory)
  needsFocus: {
    total: 87,
    breakdown: {
      lowAttendance: 34,
      failingExams: 41,
      unpaidFees: 28,
      disengaged: 19,
    },
    examples: [
      {
        id: "STU-2024-0189",
        name: "Bikash Thapa",
        grade: "Grade 10",
        issue: "Failing Mathematics + 14 unauthorized absences",
      },
      {
        id: "STU-2024-0214",
        name: "Rekha Magar",
        grade: "Grade 8",
        issue: "Unpaid fees (60+ days) + failing Science",
      },
      {
        id: "STU-2024-0231",
        name: "Suman Rai",
        grade: "Grade 10",
        issue: "Below 70% attendance, 12 days since last login",
      },
      {
        id: "STU-2024-0247",
        name: "Puja Shahi",
        grade: "Grade 8",
        issue: "Failed 3 subjects in mid-term",
      },
      {
        id: "STU-2024-0262",
        name: "Kiran Basnet",
        grade: "Grade 10",
        issue: "Partial fee payment overdue 45 days",
      },
    ],
  },

  // 6-term trend for charts
  trend: [
    {
      term: "T1",
      passRate: 85.2,
      attendance: 90.1,
      feeCollection: 83.4,
      avgScore: 70.2,
    },
    {
      term: "T2",
      passRate: 86.8,
      attendance: 90.8,
      feeCollection: 84.6,
      avgScore: 71.4,
    },
    {
      term: "T3",
      passRate: 88.1,
      attendance: 91.6,
      feeCollection: 85.8,
      avgScore: 72.6,
    },
    {
      term: "T4",
      passRate: 89.1,
      attendance: 91.4,
      feeCollection: 85.1,
      avgScore: 73.2,
    },
    {
      term: "T5",
      passRate: 90.2,
      attendance: 92.1,
      feeCollection: 86.4,
      avgScore: 74.1,
    },
    {
      term: "T6",
      passRate: 91.2,
      attendance: 92.7,
      feeCollection: 87.4,
      avgScore: 74.6,
    },
  ],
};

/* =========================================================
   Helpers
   ========================================================= */
const fmt = (n) => new Intl.NumberFormat("en-US").format(n);
const fmtMoney = (n) =>
  "Rs. " +
  new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 }).format(n);
const pct = (n) => `${n.toFixed(1)}%`;

const pctColor = (p) =>
  p >= 90 ? "text-emerald-600" : p >= 80 ? "text-amber-600" : "text-red-600";
const barColor = (p) =>
  p >= 90 ? "bg-emerald-500" : p >= 80 ? "bg-amber-500" : "bg-red-500";
const trendIcon = (t) =>
  t === "up" ? (
    <TrendingUp className="h-4 w-4 text-emerald-500" />
  ) : t === "down" ? (
    <TrendingDown className="h-4 w-4 text-red-500" />
  ) : (
    <Activity className="h-4 w-4 text-slate-400" />
  );

function csvEscape(v) {
  const s = String(v ?? "");
  return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
}

/* =========================================================
   CSV export — full school report
   ========================================================= */
function buildCsv(r) {
  const rows = [];
  rows.push(["SCHOOL STUDENT REPORT"]);
  rows.push([`Academic Year: ${r.academicYear}`, `Term: ${r.term}`]);
  rows.push([`Generated: ${r.generatedAt}`]);
  rows.push([]);

  rows.push(["HEADLINE TOTALS"]);
  rows.push(["Metric", "Value"]);
  rows.push(["Total Students", r.totals.students]);
  rows.push(["Currently Enrolled", r.totals.enrolled]);
  rows.push(["Transferred", r.totals.transferred]);
  rows.push(["Dropped", r.totals.dropped]);
  rows.push(["Classes", r.totals.classes]);
  rows.push([]);

  rows.push(["EXAMINATION RESULTS"]);
  rows.push(["Metric", "Value"]);
  rows.push(["Appeared", r.exams.appeared]);
  rows.push(["Passed", r.exams.passed]);
  rows.push(["Failed", r.exams.failed]);
  rows.push(["Pass Rate (%)", r.exams.passRate]);
  rows.push(["Distinction Rate (%)", r.exams.distinctionRate]);
  rows.push(["Average Score (%)", r.exams.avgScore]);
  rows.push(["Previous Term Pass Rate (%)", r.exams.previousTermPassRate]);
  rows.push([]);

  rows.push(["ATTENDANCE"]);
  rows.push(["Metric", "Value"]);
  rows.push(["Overall Rate (%)", r.attendance.overallRate]);
  rows.push(["School Days", r.attendance.schoolDays]);
  rows.push(["Present", r.attendance.present]);
  rows.push(["Authorized Absent", r.attendance.authorizedAbsent]);
  rows.push(["Unauthorized Absent", r.attendance.unauthorizedAbsent]);
  rows.push(["Late Arrivals", r.attendance.lateArrivals]);
  rows.push([]);

  rows.push(["FEE COLLECTION"]);
  rows.push(["Metric", "Value"]);
  rows.push(["Total Billed", r.fees.totalBilled]);
  rows.push(["Total Collected", r.fees.totalCollected]);
  rows.push(["Outstanding", r.fees.outstanding]);
  rows.push(["Collection Rate (%)", r.fees.collectionRate]);
  rows.push(["Students Fully Paid", r.fees.studentsFullyPaid]);
  rows.push(["Students Partial", r.fees.studentsPartial]);
  rows.push(["Students Unpaid", r.fees.studentsUnpaid]);
  rows.push(["Overdue > 30 Days", r.fees.overdueOver30Days]);
  rows.push([]);

  rows.push(["CLASS-LEVEL BREAKDOWN"]);
  rows.push([
    "Grade",
    "Sections",
    "Students",
    "Pass Rate (%)",
    "Avg Score",
    "Attendance (%)",
    "Fee Collection (%)",
  ]);
  r.classes.forEach((c) =>
    rows.push([
      c.grade,
      c.sections,
      c.students,
      c.passRate,
      c.avgScore,
      c.attendance,
      c.feeCollection,
    ]),
  );
  rows.push([]);

  rows.push(["SUBJECT PERFORMANCE"]);
  rows.push([
    "Subject",
    "Appeared",
    "Passed",
    "Pass Rate (%)",
    "Avg Score",
    "Trend",
  ]);
  r.subjects.forEach((s) =>
    rows.push([s.name, s.appeared, s.passed, s.passRate, s.avgScore, s.trend]),
  );
  rows.push([]);

  rows.push(["FOCUS GRADES — SUBJECT DETAIL"]);
  rows.push(["Grade", "Subject", "Pass Rate (%)", "Avg Score"]);
  Object.entries(r.focusGrades).forEach(([grade, data]) => {
    data.subjects.forEach((s) =>
      rows.push([grade, s.name, s.passRate, s.avgScore]),
    );
  });
  rows.push([]);

  rows.push(["STUDENTS NEEDING FOCUS — SUMMARY"]);
  rows.push(["Total", r.needsFocus.total]);
  Object.entries(r.needsFocus.breakdown).forEach(([k, v]) => rows.push([k, v]));
  rows.push([]);
  rows.push(["Student ID", "Name", "Grade", "Issue"]);
  r.needsFocus.examples.forEach((s) =>
    rows.push([s.id, s.name, s.grade, s.issue]),
  );
  rows.push([]);

  rows.push(["TERM-BY-TERM TREND"]);
  rows.push([
    "Term",
    "Pass Rate (%)",
    "Attendance (%)",
    "Fee Collection (%)",
    "Avg Score",
  ]);
  r.trend.forEach((t) =>
    rows.push([t.term, t.passRate, t.attendance, t.feeCollection, t.avgScore]),
  );

  return rows.map((row) => row.map(csvEscape).join(",")).join("\n");
}

function downloadCsv(report) {
  const csv = buildCsv(report);
  const blob = new Blob(["\uFEFF" + csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `school-student-report-${report.academicYear}-${report.term}.csv`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

/* =========================================================
   UI pieces
   ========================================================= */
function Badge({ children, className = "" }) {
  return (
    <span
      className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-semibold ${className}`}
    >
      {children}
    </span>
  );
}

function KpiTile({ label, value, sub, delta, icon: Icon, accent = "blue" }) {
  const accentMap = {
    blue: "from-blue-500 to-blue-600",
    emerald: "from-emerald-500 to-emerald-600",
    amber: "from-amber-500 to-amber-600",
    red: "from-red-500 to-red-600",
    violet: "from-violet-500 to-violet-600",
  };
  const deltaPositive = delta && delta > 0;
  const deltaNegative = delta && delta < 0;
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
      <div className="flex items-start justify-between">
        <div className="min-w-0">
          <div className="text-xs font-medium uppercase tracking-wide text-slate-500">
            {label}
          </div>
          <div className="mt-1 text-2xl font-bold text-slate-800">{value}</div>
          {sub && <div className="mt-0.5 text-xs text-slate-500">{sub}</div>}
        </div>
        {Icon && (
          <div
            className={`grid h-10 w-10 flex-shrink-0 place-items-center rounded-lg bg-gradient-to-br ${accentMap[accent]} text-white`}
          >
            <Icon className="h-5 w-5" />
          </div>
        )}
      </div>
      {delta !== undefined && delta !== null && (
        <div
          className={`mt-2 inline-flex items-center gap-1 text-xs font-medium ${deltaPositive ? "text-emerald-600" : deltaNegative ? "text-red-600" : "text-slate-500"}`}
        >
          {deltaPositive ? (
            <TrendingUp className="h-3.5 w-3.5" />
          ) : deltaNegative ? (
            <TrendingDown className="h-3.5 w-3.5" />
          ) : (
            <Activity className="h-3.5 w-3.5" />
          )}
          {delta > 0 ? "+" : ""}
          {delta.toFixed(1)} pts vs previous term
        </div>
      )}
    </div>
  );
}

function Section({ title, action, children, bodyClass = "p-5" }) {
  return (
    <section className="mb-5 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
      <div className="flex items-center justify-between border-b border-slate-200 px-5 py-3.5">
        <h3 className="text-sm font-semibold text-slate-800">{title}</h3>
        {action}
      </div>
      <div className={bodyClass}>{children}</div>
    </section>
  );
}

function ProgressBar({ value, className = "" }) {
  return (
    <div
      className={`h-2 w-full overflow-hidden rounded-full bg-slate-200 ${className}`}
    >
      <div
        className={`h-full rounded-full ${barColor(value)}`}
        style={{ width: `${Math.min(value, 100)}%` }}
      />
    </div>
  );
}

/* =========================================================
   Multi-line trend chart (pure SVG)
   ========================================================= */
function TrendChart({ data }) {
  if (!data?.length) return null;
  const W = 680,
    H = 220,
    padX = 40,
    padTop = 24,
    padBottom = 34;
  const stepX = (W - padX * 2) / Math.max(data.length - 1, 1);
  const y = (v) => padTop + (1 - v / 100) * (H - padTop - padBottom);

  const series = [
    { key: "passRate", color: "#2563eb", label: "Pass Rate" },
    { key: "attendance", color: "#16a34a", label: "Attendance" },
    { key: "feeCollection", color: "#d97706", label: "Fee Collection" },
    { key: "avgScore", color: "#7c3aed", label: "Avg Score" },
  ];

  return (
    <div>
      <div className="mb-3 flex flex-wrap gap-4 px-1">
        {series.map((s) => (
          <div
            key={s.key}
            className="flex items-center gap-1.5 text-xs text-slate-600"
          >
            <span
              className="h-2.5 w-2.5 rounded-full"
              style={{ background: s.color }}
            />
            {s.label}
          </div>
        ))}
      </div>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="h-56 w-full"
        preserveAspectRatio="xMidYMid meet"
      >
        {[0, 25, 50, 75, 100].map((v) => (
          <g key={v}>
            <line
              x1={padX}
              x2={W - padX}
              y1={y(v)}
              y2={y(v)}
              stroke="#e2e8f0"
              strokeDasharray="3 3"
            />
            <text
              x={padX - 6}
              y={y(v) + 3}
              textAnchor="end"
              fontSize="10"
              fill="#94a3b8"
            >
              {v}
            </text>
          </g>
        ))}
        {data.map((d, i) => (
          <text
            key={d.term}
            x={padX + i * stepX}
            y={H - 10}
            textAnchor="middle"
            fontSize="11"
            fill="#64748b"
          >
            {d.term}
          </text>
        ))}
        {series.map((s) => {
          const pts = data.map((d, i) => ({
            x: padX + i * stepX,
            y: y(d[s.key]),
          }));
          return (
            <g key={s.key}>
              <polyline
                points={pts.map((p) => `${p.x},${p.y}`).join(" ")}
                fill="none"
                stroke={s.color}
                strokeWidth="2.5"
                strokeLinejoin="round"
              />
              {pts.map((p, i) => (
                <circle key={i} cx={p.x} cy={p.y} r="3.5" fill={s.color} />
              ))}
            </g>
          );
        })}
      </svg>
    </div>
  );
}

/* =========================================================
   Main page
   ========================================================= */
export default function StudentReportPage() {
  const [report, setReport] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const load = async () => {
    setLoading(true);
    setError(null);
    try {
      // Replace with real API:
      // const res = await fetch(`/api/admin/students/report`);
      // if (!res.ok) throw new Error("Failed to load report");
      // setReport(await res.json());
      await new Promise((r) => setTimeout(r, 300));
      setReport(MOCK_REPORT);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const deltas = useMemo(() => {
    if (!report) return {};
    return {
      passRate: report.exams.passRate - report.exams.previousTermPassRate,
      avgScore: report.exams.avgScore - report.exams.previousTermAvgScore,
      attendance:
        report.attendance.overallRate - report.attendance.previousTermRate,
      feeCollection: report.fees.collectionRate - report.fees.previousTermRate,
    };
  }, [report]);

  if (loading) {
    return (
      <div className="flex min-h-[300px] items-center justify-center text-slate-500">
        <RefreshCw className="mr-2 h-5 w-5 animate-spin" /> Loading school
        report…
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex min-h-[300px] flex-col items-center justify-center text-red-600">
        <AlertTriangle className="mb-2 h-6 w-6" />
        <p className="font-medium">Could not load report</p>
        <p className="text-sm text-slate-500">{error}</p>
        <button
          onClick={load}
          className="mt-4 rounded-lg border border-slate-300 px-4 py-2 text-sm hover:border-blue-500 hover:text-blue-600"
        >
          Retry
        </button>
      </div>
    );
  }

  const r = report;
  const feePct = (r.fees.totalCollected / r.fees.totalBilled) * 100;

  return (
    <div className="min-h-screen bg-slate-50 p-5 md:p-7 print:bg-white print:p-0">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-xl font-bold text-slate-800">
              Student Report — School Overview
            </h1>
            <p className="text-sm text-slate-500">
              {r.academicYear} • {r.term} • {fmt(r.totals.students)} students
              across {r.totals.classes} classes
            </p>
          </div>
          <div className="flex flex-wrap gap-2 print:hidden">
            <button
              onClick={load}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-700 hover:border-blue-500 hover:text-blue-600"
            >
              <RefreshCw className="h-4 w-4" /> Refresh
            </button>
            <button
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-700 hover:border-blue-500 hover:text-blue-600"
            >
              <Printer className="h-4 w-4" /> Print / PDF
            </button>
            <button
              onClick={() => downloadCsv(r)}
              className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-3.5 py-2 text-sm font-medium text-white hover:bg-blue-700"
            >
              <Download className="h-4 w-4" /> Download CSV
            </button>
          </div>
        </div>

        {/* Headline KPIs */}
        <div className="mb-5 grid grid-cols-2 gap-3.5 lg:grid-cols-4">
          <KpiTile
            label="Examination Pass Rate"
            value={pct(r.exams.passRate)}
            sub={`${fmt(r.exams.passed)} of ${fmt(r.exams.appeared)} passed • ${r.exams.distinctionRate}% distinction`}
            delta={deltas.passRate}
            icon={Award}
            accent="blue"
          />
          <KpiTile
            label="Average Score"
            value={pct(r.exams.avgScore)}
            sub="School-wide across all subjects"
            delta={deltas.avgScore}
            icon={Target}
            accent="violet"
          />
          <KpiTile
            label="Attendance Rate"
            value={pct(r.attendance.overallRate)}
            sub={`${fmt(r.attendance.unauthorizedAbsent)} unauthorized absent days`}
            delta={deltas.attendance}
            icon={CheckCircle2}
            accent="emerald"
          />
          <KpiTile
            label="Fee Collection"
            value={pct(r.fees.collectionRate)}
            sub={`${fmtMoney(r.fees.outstanding)} outstanding`}
            delta={deltas.feeCollection}
            icon={Wallet}
            accent="amber"
          />
        </div>

        {/* Trend chart */}
        <Section title="Performance Trend — Last 6 Terms">
          <TrendChart data={r.trend} />
        </Section>

        {/* Focus grades: Grade 8 and Grade 10 */}
        <div className="mb-5 grid grid-cols-1 gap-5 lg:grid-cols-2">
          {Object.entries(r.focusGrades).map(([grade, g]) => (
            <div
              key={grade}
              className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm"
            >
              <div className="flex items-center justify-between border-b border-slate-200 bg-gradient-to-r from-slate-50 to-white px-5 py-3.5">
                <div className="flex items-center gap-2">
                  <GraduationCap className="h-5 w-5 text-blue-600" />
                  <h3 className="text-sm font-bold text-slate-800">
                    {grade} — Focus Grade
                  </h3>
                </div>
                <Badge
                  className={
                    g.passRate >= 85
                      ? "bg-amber-100 text-amber-700"
                      : "bg-red-100 text-red-700"
                  }
                >
                  {pct(g.passRate)} pass
                </Badge>
              </div>
              <div className="p-5">
                <div className="mb-4 grid grid-cols-3 gap-3">
                  <div className="rounded-lg bg-slate-50 p-3">
                    <div className="text-xs text-slate-500">Students</div>
                    <div className="text-lg font-bold text-slate-800">
                      {g.students}
                    </div>
                  </div>
                  <div className="rounded-lg bg-slate-50 p-3">
                    <div className="text-xs text-slate-500">Attendance</div>
                    <div
                      className={`text-lg font-bold ${pctColor(g.attendance)}`}
                    >
                      {pct(g.attendance)}
                    </div>
                  </div>
                  <div className="rounded-lg bg-slate-50 p-3">
                    <div className="text-xs text-slate-500">Fee Collection</div>
                    <div
                      className={`text-lg font-bold ${pctColor(g.feeCollection)}`}
                    >
                      {pct(g.feeCollection)}
                    </div>
                  </div>
                </div>

                <div className="text-xs font-semibold uppercase tracking-wide text-slate-500 mb-2">
                  Subject Pass Rates
                </div>
                <div className="space-y-2.5">
                  {g.subjects.map((sub) => (
                    <div key={sub.name}>
                      <div className="mb-1 flex items-center justify-between text-sm">
                        <span className="font-medium text-slate-700">
                          {sub.name}
                        </span>
                        <span className={`font-bold ${pctColor(sub.passRate)}`}>
                          {pct(sub.passRate)}
                        </span>
                      </div>
                      <ProgressBar value={sub.passRate} />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Class-level breakdown */}
        <Section title="Class-Level Breakdown" bodyClass="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
                <tr>
                  <th className="px-5 py-3 text-left">Grade</th>
                  <th className="px-5 py-3 text-left">Sections</th>
                  <th className="px-5 py-3 text-left">Students</th>
                  <th className="px-5 py-3 text-left">Pass Rate</th>
                  <th className="px-5 py-3 text-left">Avg Score</th>
                  <th className="px-5 py-3 text-left">Attendance</th>
                  <th className="px-5 py-3 text-left">Fee Collection</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {r.classes.map((c) => (
                  <tr
                    key={c.grade}
                    className={c.focus ? "bg-amber-50/40" : "hover:bg-slate-50"}
                  >
                    <td className="px-5 py-3 font-medium text-slate-700">
                      {c.grade}
                      {c.focus && (
                        <Badge className="ml-2 bg-amber-100 text-amber-700">
                          Focus
                        </Badge>
                      )}
                    </td>
                    <td className="px-5 py-3 text-slate-600">{c.sections}</td>
                    <td className="px-5 py-3 text-slate-600">
                      {fmt(c.students)}
                    </td>
                    <td
                      className={`px-5 py-3 font-bold ${pctColor(c.passRate)}`}
                    >
                      {pct(c.passRate)}
                    </td>
                    <td className={`px-5 py-3 ${pctColor(c.avgScore)}`}>
                      {c.avgScore}%
                    </td>
                    <td className="px-5 py-3">
                      <div className="flex items-center gap-2">
                        <ProgressBar value={c.attendance} className="w-20" />
                        <span
                          className={`text-xs font-medium ${pctColor(c.attendance)}`}
                        >
                          {pct(c.attendance)}
                        </span>
                      </div>
                    </td>
                    <td className="px-5 py-3">
                      <div className="flex items-center gap-2">
                        <ProgressBar value={c.feeCollection} className="w-20" />
                        <span
                          className={`text-xs font-medium ${pctColor(c.feeCollection)}`}
                        >
                          {pct(c.feeCollection)}
                        </span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Section>

        {/* Two columns: subject strengths/weaknesses + needs focus */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          {/* Subject performance */}
          <Section title="Subject Performance — Strengths & Weaknesses">
            <div className="space-y-3">
              {[...r.subjects]
                .sort((a, b) => b.passRate - a.passRate)
                .map((s) => (
                  <div key={s.name}>
                    <div className="mb-1 flex items-center justify-between text-sm">
                      <span className="inline-flex items-center gap-1.5 font-medium text-slate-700">
                        <BookOpen className="h-3.5 w-3.5 text-slate-400" />
                        {s.name}
                        {trendIcon(s.trend)}
                      </span>
                      <span className={`font-bold ${pctColor(s.passRate)}`}>
                        {pct(s.passRate)}
                      </span>
                    </div>
                    <ProgressBar value={s.passRate} />
                    <div className="mt-1 text-xs text-slate-500">
                      {fmt(s.passed)} passed of {fmt(s.appeared)} • avg{" "}
                      {s.avgScore}%
                    </div>
                  </div>
                ))}
            </div>
          </Section>

          {/* Students needing focus */}
          <Section
            title="Students Needing Focus"
            action={
              <Badge className="bg-red-100 text-red-700">
                {r.needsFocus.total} total
              </Badge>
            }
          >
            <div className="mb-4 grid grid-cols-2 gap-2">
              {Object.entries(r.needsFocus.breakdown).map(([k, v]) => (
                <div key={k} className="rounded-lg bg-slate-50 p-2.5">
                  <div className="text-xs text-slate-500 capitalize">
                    {k.replace(/([A-Z])/g, " $1").trim()}
                  </div>
                  <div className="text-lg font-bold text-slate-800">{v}</div>
                </div>
              ))}
            </div>

            <div className="text-xs font-semibold uppercase tracking-wide text-slate-500 mb-2">
              Examples (top 5)
            </div>
            <div className="space-y-2">
              {r.needsFocus.examples.map((s) => (
                <div
                  key={s.id}
                  className="flex items-start gap-3 rounded-lg border border-slate-200 p-2.5"
                >
                  <AlertTriangle className="mt-0.5 h-4 w-4 flex-shrink-0 text-red-500" />
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-sm font-semibold text-slate-800">
                        {s.name}
                      </span>
                      <span className="text-xs text-slate-500">{s.grade}</span>
                      <span className="text-xs text-slate-400">{s.id}</span>
                    </div>
                    <p className="mt-0.5 text-xs text-slate-600">{s.issue}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-3 text-xs text-slate-500">
              Showing 5 of {r.needsFocus.total} — full list available via CSV
              export.
            </div>
          </Section>
        </div>

        {/* Fee & attendance detail strip */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          <Section title="Fee Collection Detail">
            <div className="space-y-3">
              <div>
                <div className="mb-1 flex justify-between text-sm">
                  <span className="text-slate-600">Collected</span>
                  <span className="font-semibold text-slate-800">
                    {fmtMoney(r.fees.totalCollected)}
                  </span>
                </div>
                <div className="h-3 overflow-hidden rounded-full bg-slate-200">
                  <div
                    className="h-full rounded-full bg-amber-500"
                    style={{ width: `${feePct}%` }}
                  />
                </div>
                <div className="mt-1 flex justify-between text-xs text-slate-500">
                  <span>of {fmtMoney(r.fees.totalBilled)} billed</span>
                  <span className="font-semibold text-amber-600">
                    {pct(r.fees.collectionRate)}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3 pt-2">
                <div className="rounded-lg bg-emerald-50 p-3">
                  <div className="text-xs text-emerald-700">Fully Paid</div>
                  <div className="text-lg font-bold text-emerald-700">
                    {fmt(r.fees.studentsFullyPaid)}
                  </div>
                </div>
                <div className="rounded-lg bg-amber-50 p-3">
                  <div className="text-xs text-amber-700">Partial</div>
                  <div className="text-lg font-bold text-amber-700">
                    {fmt(r.fees.studentsPartial)}
                  </div>
                </div>
                <div className="rounded-lg bg-red-50 p-3">
                  <div className="text-xs text-red-700">Unpaid</div>
                  <div className="text-lg font-bold text-red-700">
                    {fmt(r.fees.studentsUnpaid)}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2 rounded-lg bg-red-50 p-3 text-sm">
                <Clock className="h-4 w-4 flex-shrink-0 text-red-600" />
                <span className="text-red-700">
                  <strong>{r.fees.overdueOver30Days}</strong> students overdue
                  by 30+ days
                </span>
              </div>
            </div>
          </Section>

          <Section title="Attendance Detail">
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-lg bg-emerald-50 p-3">
                <div className="text-xs text-emerald-700">Present Days</div>
                <div className="text-lg font-bold text-emerald-700">
                  {fmt(r.attendance.present)}
                </div>
              </div>
              <div className="rounded-lg bg-slate-50 p-3">
                <div className="text-xs text-slate-500">School Days</div>
                <div className="text-lg font-bold text-slate-800">
                  {fmt(r.attendance.schoolDays)}
                </div>
              </div>
              <div className="rounded-lg bg-amber-50 p-3">
                <div className="text-xs text-amber-700">Authorized Absent</div>
                <div className="text-lg font-bold text-amber-700">
                  {fmt(r.attendance.authorizedAbsent)}
                </div>
              </div>
              <div className="rounded-lg bg-red-50 p-3">
                <div className="text-xs text-red-700">Unauthorized Absent</div>
                <div className="text-lg font-bold text-red-700">
                  {fmt(r.attendance.unauthorizedAbsent)}
                </div>
              </div>
              <div className="rounded-lg bg-slate-50 p-3 col-span-2">
                <div className="text-xs text-slate-500">Late Arrivals</div>
                <div className="text-lg font-bold text-slate-800">
                  {fmt(r.attendance.lateArrivals)}
                </div>
              </div>
            </div>
          </Section>
        </div>

        {/* Footer */}
        <div className="mt-4 text-center text-xs text-slate-400">
          Generated {new Date(r.generatedAt).toLocaleString()} • Admin Panel
        </div>
      </div>
    </div>
  );
}
