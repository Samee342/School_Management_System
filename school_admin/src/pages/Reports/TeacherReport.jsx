import React, { useEffect, useMemo, useState } from "react";
import {
  Download,
  RefreshCw,
  Printer,
  Users,
  Award,
  CheckCircle2,
  AlertTriangle,
  TrendingUp,
  TrendingDown,
  Activity,
  GraduationCap,
  BookOpen,
  Clock,
  Target,
  Star,
  Briefcase,
  UserCheck,
  UserX,
  Calendar,
  ChevronRight,
  Wallet,
} from "lucide-react";

/* =========================================================
   MOCK DATA — replace with GET /api/admin/teachers/report
   All figures are school-wide aggregates for the teaching staff.
   ========================================================= */
const MOCK_REPORT = {
  generatedAt: "2024-06-10T10:00:00",
  academicYear: "2024–2025",
  term: "Term 4",

  // Headline totals
  totals: {
    totalTeachers: 68,
    active: 62,
    onLeave: 4,
    resignedThisYear: 2,
    departments: 7,
    totalClasses: 36,
    totalStudents: 1248,
  },

  // Workload
  workload: {
    totalWeeklyPeriods: 1512,
    capacityWeeklyPeriods: 1760,
    utilizationRate: 85.9,
    avgPeriodsPerTeacher: 24.4,
    avgStudentsPerTeacher: 18.4,
    teachersOverloaded: 6,
    teachersUnderloaded: 4,
  },

  // Qualifications
  qualifications: [
    { level: "Master's Degree", count: 31, pct: 45.6 },
    { level: "Bachelor's Degree", count: 29, pct: 42.6 },
    { level: "Bachelor's + B.Ed.", count: 6, pct: 8.8 },
    { level: "Diploma / Other", count: 2, pct: 2.9 },
  ],

  // Experience distribution
  experience: [
    { band: "0–2 years", count: 9 },
    { band: "3–5 years", count: 18 },
    { band: "6–10 years", count: 22 },
    { band: "11–15 years", count: 12 },
    { band: "15+ years", count: 7 },
  ],

  // Overall performance
  performance: {
    avgStudentFeedback: 4.31, // out of 5
    avgPeerReview: 4.18,
    avgAdminEvaluation: 4.27,
    previousTermAvg: 4.19,
    onTimeGradingRate: 93.8,
    avgGradingTurnaroundDays: 3.4,
    lessonPlanCompletionRate: 96.2,
    professionalDevelopmentHours: 412,
  },

  // Teaching outcomes (linked to student data)
  outcomes: {
    overallPassRate: 91.2,
    previousTermPassRate: 89.1,
    avgClassScore: 74.6,
    avgClassAttendance: 92.7,
    teachersWithPassRateBelow80: 9,
    teachersWithPassRateAbove95: 21,
  },

  // Department breakdown
  departments: [
    {
      name: "Mathematics",
      teachers: 11,
      students: 1248,
      passRate: 76.5,
      avgRating: 4.1,
      loadUtilization: 88.2,
    },
    {
      name: "Science",
      teachers: 12,
      students: 1248,
      passRate: 87.6,
      avgRating: 4.3,
      loadUtilization: 86.4,
    },
    {
      name: "English",
      teachers: 10,
      students: 1248,
      passRate: 94.6,
      avgRating: 4.5,
      loadUtilization: 84.1,
    },
    {
      name: "Social Studies",
      teachers: 9,
      students: 1248,
      passRate: 92.4,
      avgRating: 4.2,
      loadUtilization: 83.8,
    },
    {
      name: "Computer Science",
      teachers: 8,
      students: 1248,
      passRate: 95.6,
      avgRating: 4.6,
      loadUtilization: 82.6,
    },
    {
      name: "Nepali",
      teachers: 9,
      students: 1248,
      passRate: 91.8,
      avgRating: 4.3,
      loadUtilization: 85.0,
    },
    {
      name: "Arts & Sports",
      teachers: 9,
      students: 1248,
      passRate: null,
      avgRating: 4.4,
      loadUtilization: 87.1,
    },
  ],

  // Teachers needing focus (shortlist, not directory)
  needsFocus: {
    total: 14,
    breakdown: {
      lowPassRate: 9,
      lowFeedback: 5,
      overloaded: 6,
      attendanceIssues: 3,
      pendingEvaluations: 4,
    },
    examples: [
      {
        id: "TCH-2021-0042",
        name: "Ram Bahadur",
        grade: "Mathematics",
        issue: "Class pass rate 72% — below school average",
      },
      {
        id: "TCH-2022-0117",
        name: "Sita Kumari",
        grade: "Science",
        issue: "Student feedback 3.6/5, grading turnaround 7 days",
      },
      {
        id: "TCH-2020-0031",
        name: "Hari Prasad",
        grade: "Mathematics",
        issue: "28/28 weekly periods — overloaded",
      },
      {
        id: "TCH-2019-0008",
        name: "Gita Shrestha",
        grade: "English",
        issue: "Evaluation pending since March 2024",
      },
      {
        id: "TCH-2023-0142",
        name: "Bikash Thapa",
        grade: "Computer Science",
        issue: "New teacher — lesson plan completion 71%",
      },
    ],
  },

  // Top performers (recognition)
  topPerformers: [
    {
      id: "TCH-2018-0012",
      name: "Anita Gurung",
      dept: "English",
      passRate: 97.4,
      rating: 4.9,
    },
    {
      id: "TCH-2019-0025",
      name: "Mohan Sharma",
      dept: "Computer Science",
      passRate: 96.8,
      rating: 4.8,
    },
    {
      id: "TCH-2017-0006",
      name: "Sunita Rai",
      dept: "Science",
      passRate: 95.9,
      rating: 4.7,
    },
    {
      id: "TCH-2020-0044",
      name: "Dipak K.C.",
      dept: "Social Studies",
      passRate: 95.2,
      rating: 4.7,
    },
    {
      id: "TCH-2018-0019",
      name: "Pooja Tamang",
      dept: "Nepali",
      passRate: 94.8,
      rating: 4.6,
    },
  ],

  // Term-by-term trend
  trend: [
    {
      term: "T1",
      passRate: 85.2,
      avgRating: 4.12,
      workloadUtil: 84.2,
      gradingTurnaround: 4.8,
    },
    {
      term: "T2",
      passRate: 86.8,
      avgRating: 4.15,
      workloadUtil: 84.9,
      gradingTurnaround: 4.5,
    },
    {
      term: "T3",
      passRate: 88.1,
      avgRating: 4.18,
      workloadUtil: 85.3,
      gradingTurnaround: 4.2,
    },
    {
      term: "T4",
      passRate: 89.1,
      avgRating: 4.19,
      workloadUtil: 85.6,
      gradingTurnaround: 4.0,
    },
    {
      term: "T5",
      passRate: 90.2,
      avgRating: 4.22,
      workloadUtil: 85.8,
      gradingTurnaround: 3.7,
    },
    {
      term: "T6",
      passRate: 91.2,
      avgRating: 4.27,
      workloadUtil: 85.9,
      gradingTurnaround: 3.4,
    },
  ],
};

/* =========================================================
   Helpers
   ========================================================= */
const fmt = (n) => new Intl.NumberFormat("en-US").format(n);
const pct = (n) => `${n.toFixed(1)}%`;

const pctColor = (p) =>
  p >= 90 ? "text-emerald-600" : p >= 80 ? "text-amber-600" : "text-red-600";
const barColor = (p) =>
  p >= 90 ? "bg-emerald-500" : p >= 80 ? "bg-amber-500" : "bg-red-500";

function csvEscape(v) {
  const s = String(v ?? "");
  return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
}

/* =========================================================
   CSV export
   ========================================================= */
function buildCsv(r) {
  const rows = [];
  rows.push(["SCHOOL TEACHER REPORT"]);
  rows.push([`Academic Year: ${r.academicYear}`, `Term: ${r.term}`]);
  rows.push([`Generated: ${r.generatedAt}`]);
  rows.push([]);

  rows.push(["HEADLINE TOTALS"]);
  rows.push(["Metric", "Value"]);
  rows.push(["Total Teachers", r.totals.totalTeachers]);
  rows.push(["Active", r.totals.active]);
  rows.push(["On Leave", r.totals.onLeave]);
  rows.push(["Resigned This Year", r.totals.resignedThisYear]);
  rows.push(["Departments", r.totals.departments]);
  rows.push(["Classes Covered", r.totals.totalClasses]);
  rows.push(["Students Served", r.totals.totalStudents]);
  rows.push([]);

  rows.push(["WORKLOAD"]);
  rows.push(["Metric", "Value"]);
  rows.push(["Total Weekly Periods", r.workload.totalWeeklyPeriods]);
  rows.push(["Capacity Weekly Periods", r.workload.capacityWeeklyPeriods]);
  rows.push(["Utilization Rate (%)", r.workload.utilizationRate]);
  rows.push(["Avg Periods per Teacher", r.workload.avgPeriodsPerTeacher]);
  rows.push(["Avg Students per Teacher", r.workload.avgStudentsPerTeacher]);
  rows.push(["Overloaded Teachers", r.workload.teachersOverloaded]);
  rows.push(["Underloaded Teachers", r.workload.teachersUnderloaded]);
  rows.push([]);

  rows.push(["QUALIFICATIONS"]);
  rows.push(["Level", "Count", "Percent"]);
  r.qualifications.forEach((q) => rows.push([q.level, q.count, q.pct]));
  rows.push([]);

  rows.push(["EXPERIENCE DISTRIBUTION"]);
  rows.push(["Band", "Count"]);
  r.experience.forEach((e) => rows.push([e.band, e.count]));
  rows.push([]);

  rows.push(["PERFORMANCE METRICS"]);
  rows.push(["Metric", "Value"]);
  rows.push([
    "Avg Student Feedback (out of 5)",
    r.performance.avgStudentFeedback,
  ]);
  rows.push(["Avg Peer Review (out of 5)", r.performance.avgPeerReview]);
  rows.push([
    "Avg Admin Evaluation (out of 5)",
    r.performance.avgAdminEvaluation,
  ]);
  rows.push(["Previous Term Avg Rating", r.performance.previousTermAvg]);
  rows.push(["On-Time Grading Rate (%)", r.performance.onTimeGradingRate]);
  rows.push([
    "Avg Grading Turnaround (days)",
    r.performance.avgGradingTurnaroundDays,
  ]);
  rows.push([
    "Lesson Plan Completion (%)",
    r.performance.lessonPlanCompletionRate,
  ]);
  rows.push(["PD Hours (Total)", r.performance.professionalDevelopmentHours]);
  rows.push([]);

  rows.push(["TEACHING OUTCOMES"]);
  rows.push(["Metric", "Value"]);
  rows.push(["Overall Pass Rate (%)", r.outcomes.overallPassRate]);
  rows.push(["Previous Term Pass Rate (%)", r.outcomes.previousTermPassRate]);
  rows.push(["Avg Class Score", r.outcomes.avgClassScore]);
  rows.push(["Avg Class Attendance (%)", r.outcomes.avgClassAttendance]);
  rows.push([
    "Teachers with Pass Rate < 80%",
    r.outcomes.teachersWithPassRateBelow80,
  ]);
  rows.push([
    "Teachers with Pass Rate > 95%",
    r.outcomes.teachersWithPassRateAbove95,
  ]);
  rows.push([]);

  rows.push(["DEPARTMENT BREAKDOWN"]);
  rows.push([
    "Department",
    "Teachers",
    "Pass Rate (%)",
    "Avg Rating",
    "Load Utilization (%)",
  ]);
  r.departments.forEach((d) =>
    rows.push([
      d.name,
      d.teachers,
      d.passRate ?? "N/A",
      d.avgRating,
      d.loadUtilization,
    ]),
  );
  rows.push([]);

  rows.push(["TEACHERS NEEDING FOCUS — SUMMARY"]);
  rows.push(["Total", r.needsFocus.total]);
  Object.entries(r.needsFocus.breakdown).forEach(([k, v]) => rows.push([k, v]));
  rows.push([]);
  rows.push(["Teacher ID", "Name", "Department", "Issue"]);
  r.needsFocus.examples.forEach((t) =>
    rows.push([t.id, t.name, t.grade, t.issue]),
  );
  rows.push([]);

  rows.push(["TOP PERFORMERS"]);
  rows.push(["Teacher ID", "Name", "Department", "Pass Rate (%)", "Rating"]);
  r.topPerformers.forEach((t) =>
    rows.push([t.id, t.name, t.dept, t.passRate, t.rating]),
  );
  rows.push([]);

  rows.push(["TERM-BY-TERM TREND"]);
  rows.push([
    "Term",
    "Pass Rate (%)",
    "Avg Rating",
    "Workload Utilization (%)",
    "Grading Turnaround (days)",
  ]);
  r.trend.forEach((t) =>
    rows.push([
      t.term,
      t.passRate,
      t.avgRating,
      t.workloadUtil,
      t.gradingTurnaround,
    ]),
  );

  return rows.map((row) => row.map(csvEscape).join(",")).join("\n");
}

function downloadCsv(report) {
  const csv = buildCsv(report);
  const blob = new Blob(["\uFEFF" + csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `school-teacher-report-${report.academicYear}-${report.term}.csv`;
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
    teal: "from-teal-500 to-teal-600",
  };
  const positive = delta && delta > 0;
  const negative = delta && delta < 0;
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
          className={`mt-2 inline-flex items-center gap-1 text-xs font-medium ${positive ? "text-emerald-600" : negative ? "text-red-600" : "text-slate-500"}`}
        >
          {positive ? (
            <TrendingUp className="h-3.5 w-3.5" />
          ) : negative ? (
            <TrendingDown className="h-3.5 w-3.5" />
          ) : (
            <Activity className="h-3.5 w-3.5" />
          )}
          {delta > 0 ? "+" : ""}
          {delta.toFixed(2)} vs previous term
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

function StarRating({ score }) {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((n) => (
        <Star
          key={n}
          className={`h-3.5 w-3.5 ${n <= Math.round(score) ? "fill-amber-400 text-amber-400" : "text-slate-300"}`}
        />
      ))}
    </div>
  );
}

/* =========================================================
   Trend chart (pure SVG)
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
    { key: "workloadUtil", color: "#16a34a", label: "Workload Utilization" },
    {
      key: "avgRating",
      color: "#d97706",
      label: "Avg Rating (scaled ×20)",
      scale: 20,
    },
    {
      key: "gradingTurnaround",
      color: "#7c3aed",
      label: "Grading Turnaround (inv.)",
      invert: true,
    },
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
          const pts = data.map((d, i) => {
            let raw = d[s.key];
            if (s.scale) raw = raw * s.scale; // rating ×20 → 80-100 scale
            if (s.invert) raw = 100 - raw * 20; // fewer days = higher line
            return { x: padX + i * stepX, y: y(raw) };
          });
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
export default function TeacherReportPage() {
  const [report, setReport] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const load = async () => {
    setLoading(true);
    setError(null);
    try {
      // Replace with real API:
      // const res = await fetch(`/api/admin/teachers/report`);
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
      passRate:
        report.outcomes.overallPassRate - report.outcomes.previousTermPassRate,
      rating:
        report.performance.avgAdminEvaluation -
        report.performance.previousTermAvg,
    };
  }, [report]);

  if (loading) {
    return (
      <div className="flex min-h-[300px] items-center justify-center text-slate-500">
        <RefreshCw className="mr-2 h-5 w-5 animate-spin" /> Loading teacher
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

  return (
    <div className="min-h-screen bg-slate-50 p-5 md:p-7 print:bg-white print:p-0">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-xl font-bold text-slate-800">
              Teacher Report — Staff Overview
            </h1>
            <p className="text-sm text-slate-500">
              {r.academicYear} • {r.term} • {fmt(r.totals.totalTeachers)}{" "}
              teachers across {r.totals.departments} departments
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
            label="Active Teachers"
            value={r.totals.active}
            sub={`${r.totals.onLeave} on leave • ${r.totals.resignedThisYear} resigned`}
            icon={Users}
            accent="blue"
          />
          <KpiTile
            label="Overall Pass Rate"
            value={pct(r.outcomes.overallPassRate)}
            sub={`${r.outcomes.teachersWithPassRateAbove95} teachers above 95%`}
            delta={deltas.passRate}
            icon={Award}
            accent="emerald"
          />
          <KpiTile
            label="Avg Teacher Rating"
            value={r.performance.avgAdminEvaluation.toFixed(2)}
            sub={`Student feedback ${r.performance.avgStudentFeedback} • Peer ${r.performance.avgPeerReview}`}
            delta={deltas.rating}
            icon={Star}
            accent="amber"
          />
          <KpiTile
            label="Workload Utilization"
            value={pct(r.workload.utilizationRate)}
            sub={`${r.workload.teachersOverloaded} overloaded • ${r.workload.teachersUnderloaded} underloaded`}
            icon={Briefcase}
            accent="violet"
          />
        </div>

        {/* Trend chart */}
        <Section title="Staff Performance Trend — Last 6 Terms">
          <TrendChart data={r.trend} />
        </Section>

        {/* Workload + Grading turnaround */}
        <div className="mb-5 grid grid-cols-1 gap-5 lg:grid-cols-3">
          <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="mb-3 flex items-center gap-2">
              <Briefcase className="h-4 w-4 text-blue-600" />
              <h3 className="text-sm font-semibold text-slate-800">Workload</h3>
            </div>
            <div className="space-y-3">
              <div>
                <div className="mb-1 flex justify-between text-xs text-slate-500">
                  <span>Utilization</span>
                  <span className="font-semibold text-slate-800">
                    {pct(r.workload.utilizationRate)}
                  </span>
                </div>
                <ProgressBar value={r.workload.utilizationRate} />
                <div className="mt-1 text-xs text-slate-500">
                  {fmt(r.workload.totalWeeklyPeriods)} of{" "}
                  {fmt(r.workload.capacityWeeklyPeriods)} periods used
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2 pt-2">
                <div className="rounded-lg bg-slate-50 p-2.5">
                  <div className="text-xs text-slate-500">Avg Periods</div>
                  <div className="text-lg font-bold text-slate-800">
                    {r.workload.avgPeriodsPerTeacher}
                  </div>
                </div>
                <div className="rounded-lg bg-slate-50 p-2.5">
                  <div className="text-xs text-slate-500">Avg Students</div>
                  <div className="text-lg font-bold text-slate-800">
                    {r.workload.avgStudentsPerTeacher}
                  </div>
                </div>
              </div>
              <div className="flex gap-2 pt-1">
                <Badge className="bg-red-100 text-red-700">
                  {r.workload.teachersOverloaded} overloaded
                </Badge>
                <Badge className="bg-emerald-100 text-emerald-700">
                  {r.workload.teachersUnderloaded} underloaded
                </Badge>
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="mb-3 flex items-center gap-2">
              <Clock className="h-4 w-4 text-amber-600" />
              <h3 className="text-sm font-semibold text-slate-800">
                Grading Efficiency
              </h3>
            </div>
            <div className="space-y-3">
              <div>
                <div className="mb-1 flex justify-between text-xs text-slate-500">
                  <span>On-Time Grading</span>
                  <span className="font-semibold text-slate-800">
                    {pct(r.performance.onTimeGradingRate)}
                  </span>
                </div>
                <ProgressBar value={r.performance.onTimeGradingRate} />
              </div>
              <div className="grid grid-cols-2 gap-2 pt-2">
                <div className="rounded-lg bg-slate-50 p-2.5">
                  <div className="text-xs text-slate-500">Avg Turnaround</div>
                  <div className="text-lg font-bold text-slate-800">
                    {r.performance.avgGradingTurnaroundDays} d
                  </div>
                </div>
                <div className="rounded-lg bg-slate-50 p-2.5">
                  <div className="text-xs text-slate-500">Lesson Plans</div>
                  <div className="text-lg font-bold text-slate-800">
                    {pct(r.performance.lessonPlanCompletionRate)}
                  </div>
                </div>
              </div>
              <div className="rounded-lg bg-blue-50 p-2.5 text-xs text-blue-700">
                <strong>{r.performance.professionalDevelopmentHours}</strong> PD
                hours completed this year
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="mb-3 flex items-center gap-2">
              <GraduationCap className="h-4 w-4 text-violet-600" />
              <h3 className="text-sm font-semibold text-slate-800">
                Qualifications
              </h3>
            </div>
            <div className="space-y-2.5">
              {r.qualifications.map((q) => (
                <div key={q.level}>
                  <div className="mb-1 flex justify-between text-xs">
                    <span className="text-slate-600">{q.level}</span>
                    <span className="font-semibold text-slate-800">
                      {q.count} ({q.pct}%)
                    </span>
                  </div>
                  <div className="h-1.5 overflow-hidden rounded-full bg-slate-200">
                    <div
                      className="h-full rounded-full bg-violet-500"
                      style={{ width: `${q.pct}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Department breakdown */}
        <Section title="Department Breakdown" bodyClass="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
                <tr>
                  <th className="px-5 py-3 text-left">Department</th>
                  <th className="px-5 py-3 text-left">Teachers</th>
                  <th className="px-5 py-3 text-left">Pass Rate</th>
                  <th className="px-5 py-3 text-left">Avg Rating</th>
                  <th className="px-5 py-3 text-left">Load Utilization</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {r.departments.map((d) => (
                  <tr key={d.name} className="hover:bg-slate-50">
                    <td className="px-5 py-3 font-medium text-slate-700">
                      {d.name}
                    </td>
                    <td className="px-5 py-3 text-slate-600">{d.teachers}</td>
                    <td className="px-5 py-3">
                      {d.passRate !== null ? (
                        <span className={`font-bold ${pctColor(d.passRate)}`}>
                          {pct(d.passRate)}
                        </span>
                      ) : (
                        <span className="text-xs text-slate-400">N/A</span>
                      )}
                    </td>
                    <td className="px-5 py-3">
                      <div className="flex items-center gap-2">
                        <StarRating score={d.avgRating} />
                        <span className="text-xs font-medium text-slate-700">
                          {d.avgRating.toFixed(1)}
                        </span>
                      </div>
                    </td>
                    <td className="px-5 py-3">
                      <div className="flex items-center gap-2">
                        <ProgressBar
                          value={d.loadUtilization}
                          className="w-20"
                        />
                        <span className="text-xs font-medium text-slate-700">
                          {pct(d.loadUtilization)}
                        </span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Section>

        {/* Two columns: Needs focus + Top performers */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          <Section
            title="Teachers Needing Focus"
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

            <div className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-500">
              Examples (top 5)
            </div>
            <div className="space-y-2">
              {r.needsFocus.examples.map((t) => (
                <div
                  key={t.id}
                  className="flex items-start gap-3 rounded-lg border border-slate-200 p-2.5"
                >
                  <AlertTriangle className="mt-0.5 h-4 w-4 flex-shrink-0 text-red-500" />
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-sm font-semibold text-slate-800">
                        {t.name}
                      </span>
                      <span className="text-xs text-slate-500">{t.grade}</span>
                      <span className="text-xs text-slate-400">{t.id}</span>
                    </div>
                    <p className="mt-0.5 text-xs text-slate-600">{t.issue}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-3 text-xs text-slate-500">
              Showing 5 of {r.needsFocus.total} — full list in CSV export.
            </div>
          </Section>

          <Section
            title="Top Performers"
            action={
              <Badge className="bg-emerald-100 text-emerald-700">
                Recognition
              </Badge>
            }
          >
            <div className="space-y-2">
              {r.topPerformers.map((t, i) => (
                <div
                  key={t.id}
                  className="flex items-center gap-3 rounded-lg border border-slate-200 p-3"
                >
                  <div className="grid h-9 w-9 flex-shrink-0 place-items-center rounded-full bg-gradient-to-br from-emerald-500 to-teal-600 text-sm font-bold text-white">
                    {i + 1}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-sm font-semibold text-slate-800">
                        {t.name}
                      </span>
                      <span className="text-xs text-slate-500">{t.dept}</span>
                    </div>
                    <div className="mt-0.5 flex items-center gap-3 text-xs">
                      <span className="font-semibold text-emerald-600">
                        {pct(t.passRate)} pass
                      </span>
                      <span className="inline-flex items-center gap-0.5 text-slate-500">
                        <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                        {t.rating}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-3 text-xs text-slate-500">
              Ranked by combined pass rate + admin rating.
            </div>
          </Section>
        </div>

        {/* Experience distribution */}
        <Section title="Experience Distribution">
          <div className="grid grid-cols-2 gap-3 md:grid-cols-5">
            {r.experience.map((e) => (
              <div
                key={e.band}
                className="rounded-lg bg-slate-50 p-3 text-center"
              >
                <div className="text-2xl font-bold text-slate-800">
                  {e.count}
                </div>
                <div className="mt-0.5 text-xs text-slate-500">{e.band}</div>
              </div>
            ))}
          </div>
        </Section>

        {/* Footer */}
        <div className="mt-4 text-center text-xs text-slate-400">
          Generated {new Date(r.generatedAt).toLocaleString()} • Admin Panel
        </div>
      </div>
    </div>
  );
}
