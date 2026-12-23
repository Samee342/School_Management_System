import React, { useState, useMemo } from "react";
import {
  CalendarCheck,
  Users,
  UserCheck,
  UserX,
  Clock,
  Search,
  ChevronDown,
  CheckCircle2,
  Save,
  X,
  AlertCircle,
  BarChart3,
  GraduationCap,
  Filter,
} from "lucide-react";

/* ============================================================
   DEMO DATA — replace with real data / props
   ============================================================ */

const CLASSES = [
  {
    id: "C1",
    grade: "Grade 5",
    section: "A",
    subject: "Mathematics",
    period: "Period 1 · 9:00 – 9:45",
  },
  {
    id: "C2",
    grade: "Grade 5",
    section: "B",
    subject: "Mathematics",
    period: "Period 2 · 10:00 – 10:45",
  },
  {
    id: "C3",
    grade: "Grade 6",
    section: "A",
    subject: "Mathematics",
    period: "Period 3 · 11:15 – 12:00",
  },
  {
    id: "C4",
    grade: "Grade 7",
    section: "A",
    subject: "Mathematics",
    period: "Period 5 · 1:15 – 2:00",
  },
  {
    id: "C5",
    grade: "Grade 8",
    section: "B",
    subject: "Mathematics",
    period: "Period 6 · 2:15 – 3:00",
  },
];

const STUDENTS_BY_CLASS = {
  C1: [
    { id: "S001", name: "Aarav Sharma", roll: 1, guardian: "Ramesh Sharma" },
    { id: "S002", name: "Sita Thapa", roll: 2, guardian: "Bikash Thapa" },
    { id: "S003", name: "Bibek Gurung", roll: 3, guardian: "Dinesh Gurung" },
    { id: "S004", name: "Anisha Karki", roll: 4, guardian: "Prakash Karki" },
    {
      id: "S005",
      name: "Rohan Adhikari",
      roll: 5,
      guardian: "Suresh Adhikari",
    },
    {
      id: "S006",
      name: "Priya Maharjan",
      roll: 6,
      guardian: "Rajesh Maharjan",
    },
  ],
  C2: [
    { id: "S007", name: "Kiran Tamang", roll: 1, guardian: "Mohan Tamang" },
    { id: "S008", name: "Sneha Rai", roll: 2, guardian: "Hari Rai" },
    { id: "S009", name: "Arjun Limbu", roll: 3, guardian: "Kumar Limbu" },
    {
      id: "S010",
      name: "Nisha Shrestha",
      roll: 4,
      guardian: "Pradeep Shrestha",
    },
  ],
  C3: [
    {
      id: "S011",
      name: "Dipesh Bhandari",
      roll: 1,
      guardian: "Nabin Bhandari",
    },
    {
      id: "S012",
      name: "Puja Bhattarai",
      roll: 2,
      guardian: "Kedar Bhattarai",
    },
    { id: "S013", name: "Sagar Poudel", roll: 3, guardian: "Ganesh Poudel" },
  ],
  C4: [
    { id: "S014", name: "Rita Chaudhary", roll: 1, guardian: "Ram Chaudhary" },
    { id: "S015", name: "Manish Yadav", roll: 2, guardian: "Shyam Yadav" },
  ],
  C5: [
    { id: "S016", name: "Kabita Magar", roll: 1, guardian: "Tek Bahadur" },
    { id: "S017", name: "Umesh Ghimire", roll: 2, guardian: "Laxman Ghimire" },
  ],
};

// Past attendance history for the "History" tab
const ATTENDANCE_HISTORY = [
  {
    date: "2024-06-28",
    classId: "C1",
    present: 26,
    absent: 1,
    late: 1,
    total: 28,
    rate: 96,
  },
  {
    date: "2024-06-27",
    classId: "C1",
    present: 25,
    absent: 2,
    late: 1,
    total: 28,
    rate: 93,
  },
  {
    date: "2024-06-26",
    classId: "C1",
    present: 27,
    absent: 0,
    late: 1,
    total: 28,
    rate: 100,
  },
  {
    date: "2024-06-28",
    classId: "C2",
    present: 24,
    absent: 1,
    late: 1,
    total: 26,
    rate: 96,
  },
  {
    date: "2024-06-27",
    classId: "C2",
    present: 23,
    absent: 2,
    late: 1,
    total: 26,
    rate: 92,
  },
  {
    date: "2024-06-28",
    classId: "C3",
    present: 29,
    absent: 1,
    late: 0,
    total: 30,
    rate: 97,
  },
  {
    date: "2024-06-27",
    classId: "C3",
    present: 28,
    absent: 1,
    late: 1,
    total: 30,
    rate: 97,
  },
];

const STATUS_META = {
  Present: {
    color: "text-emerald-700",
    bg: "bg-emerald-50",
    border: "border-emerald-200",
    icon: UserCheck,
  },
  Absent: {
    color: "text-rose-700",
    bg: "bg-rose-50",
    border: "border-rose-200",
    icon: UserX,
  },
  Late: {
    color: "text-amber-700",
    bg: "bg-amber-50",
    border: "border-amber-200",
    icon: Clock,
  },
};

/* ============================================================
   SMALL COMPONENTS
   ============================================================ */

function StatusButton({ status, active, onClick }) {
  const meta = STATUS_META[status];
  const Icon = meta.icon;
  return (
    <button
      type="button"
      onClick={onClick}
      className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-[11px] font-semibold transition ${
        active
          ? `${meta.bg} ${meta.color} ${meta.border}`
          : "border-gray-200 bg-white text-gray-500 hover:bg-gray-50"
      }`}
    >
      <Icon size={12} />
      {status}
    </button>
  );
}

/* ============================================================
   MAIN PAGE
   ============================================================ */

export default function TeacherAttendance() {
  const [tab, setTab] = useState("Mark");
  const [selectedClassId, setSelectedClassId] = useState("C1");
  const [date, setDate] = useState("2024-06-30");
  const [search, setSearch] = useState("");
  const [attendance, setAttendance] = useState({}); // { [studentId]: "Present" | "Absent" | "Late" }
  const [saved, setSaved] = useState(false);

  const selectedClass = CLASSES.find((c) => c.id === selectedClassId);
  const students = STUDENTS_BY_CLASS[selectedClassId] || [];

  // Initialize attendance to "Present" for all students of the selected class
  const currentAttendance = useMemo(() => {
    const map = { ...attendance };
    students.forEach((s) => {
      if (!map[s.id]) map[s.id] = "Present";
    });
    return map;
  }, [attendance, students]);

  const filteredStudents = useMemo(() => {
    if (!search) return students;
    const q = search.toLowerCase();
    return students.filter(
      (s) => s.name.toLowerCase().includes(q) || s.id.toLowerCase().includes(q),
    );
  }, [students, search]);

  const counts = useMemo(() => {
    const present = students.filter(
      (s) => currentAttendance[s.id] === "Present",
    ).length;
    const absent = students.filter(
      (s) => currentAttendance[s.id] === "Absent",
    ).length;
    const late = students.filter(
      (s) => currentAttendance[s.id] === "Late",
    ).length;
    return { present, absent, late, total: students.length };
  }, [students, currentAttendance]);

  const rate =
    counts.total > 0
      ? Math.round(((counts.present + counts.late) / counts.total) * 100)
      : 0;

  const setStatus = (studentId, status) => {
    setAttendance((prev) => ({ ...prev, [studentId]: status }));
    setSaved(false);
  };

  const markAll = (status) => {
    const next = { ...attendance };
    students.forEach((s) => {
      next[s.id] = status;
    });
    setAttendance(next);
    setSaved(false);
  };

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  const classHistory = useMemo(() => {
    return ATTENDANCE_HISTORY.filter((h) => h.classId === selectedClassId);
  }, [selectedClassId]);

  return (
    <div className="min-h-screen bg-gray-50/50 p-4 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-7xl space-y-6">
        {/* ============ PAGE HEADING ============ */}
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <div className="mb-1 flex items-center gap-2">
              <span className="text-[10px] font-bold uppercase tracking-[1.5px] text-amber-700">
                Teaching
              </span>
              <span className="h-1 w-1 rounded-full bg-amber-400" />
              <span className="text-[10px] font-medium text-gray-400">
                Attendance
              </span>
            </div>
            <h1 className="text-2xl font-bold tracking-tight text-gray-900">
              Attendance
            </h1>
            <p className="mt-1 text-sm text-gray-500">
              Mark daily attendance for your classes and review past records.
            </p>
          </div>
        </div>

        {/* ============ TABS ============ */}
        <div className="border-b border-gray-200">
          <div className="flex gap-1">
            {[
              { label: "Mark", icon: CalendarCheck },
              { label: "History", icon: BarChart3 },
            ].map(({ label, icon: Icon }) => (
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

        {/* ============ TAB: MARK ============ */}
        {tab === "Mark" && (
          <div className="space-y-6">
            {/* Class + Date selector */}
            <div className="rounded-xl border border-gray-200 bg-white p-5">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-gray-700">
                    Class
                  </label>
                  <select
                    value={selectedClassId}
                    onChange={(e) => {
                      setSelectedClassId(e.target.value);
                      setAttendance({});
                      setSaved(false);
                    }}
                    className="w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-xs text-gray-700 focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-500/20"
                  >
                    {CLASSES.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.grade} · Section {c.section} — {c.subject}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-gray-700">
                    Date
                  </label>
                  <input
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-xs text-gray-700 focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-500/20"
                  />
                </div>
              </div>

              {selectedClass && (
                <div className="mt-4 flex flex-wrap items-center gap-3 border-t border-gray-100 pt-4 text-[11px] text-gray-500">
                  <span className="inline-flex items-center gap-1.5">
                    <GraduationCap size={13} className="text-amber-700" />
                    <span className="font-semibold text-gray-700">
                      {selectedClass.grade} · {selectedClass.section}
                    </span>
                  </span>
                  <span className="h-1 w-1 rounded-full bg-gray-300" />
                  <span>{selectedClass.subject}</span>
                  <span className="h-1 w-1 rounded-full bg-gray-300" />
                  <span>{selectedClass.period}</span>
                  <span className="h-1 w-1 rounded-full bg-gray-300" />
                  <span>{students.length} students</span>
                </div>
              )}
            </div>

            {/* Summary cards */}
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              <div className="rounded-xl border border-gray-200 bg-white p-4">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-medium text-gray-500">
                    Total
                  </span>
                  <div className="flex h-7 w-7 items-center justify-center rounded-md bg-gray-50 text-gray-600">
                    <Users size={14} />
                  </div>
                </div>
                <p className="mt-2 text-lg font-bold text-gray-900">
                  {counts.total}
                </p>
              </div>
              <div className="rounded-xl border border-emerald-200 bg-white p-4">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-medium text-emerald-700">
                    Present
                  </span>
                  <div className="flex h-7 w-7 items-center justify-center rounded-md bg-emerald-50 text-emerald-700">
                    <UserCheck size={14} />
                  </div>
                </div>
                <p className="mt-2 text-lg font-bold text-emerald-700">
                  {counts.present}
                </p>
              </div>
              <div className="rounded-xl border border-rose-200 bg-white p-4">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-medium text-rose-700">
                    Absent
                  </span>
                  <div className="flex h-7 w-7 items-center justify-center rounded-md bg-rose-50 text-rose-700">
                    <UserX size={14} />
                  </div>
                </div>
                <p className="mt-2 text-lg font-bold text-rose-700">
                  {counts.absent}
                </p>
              </div>
              <div className="rounded-xl border border-amber-200 bg-white p-4">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-medium text-amber-700">
                    Late
                  </span>
                  <div className="flex h-7 w-7 items-center justify-center rounded-md bg-amber-50 text-amber-700">
                    <Clock size={14} />
                  </div>
                </div>
                <p className="mt-2 text-lg font-bold text-amber-700">
                  {counts.late}
                </p>
              </div>
            </div>

            {/* Attendance rate bar */}
            <div className="rounded-xl border border-gray-200 bg-white p-5">
              <div className="mb-2 flex items-center justify-between">
                <p className="text-xs font-semibold text-gray-700">
                  Attendance rate
                </p>
                <span className="text-sm font-bold text-amber-700">
                  {rate}%
                </span>
              </div>
              <div className="h-2 w-full overflow-hidden rounded-full bg-gray-100">
                <div
                  className="h-full rounded-full bg-amber-500 transition-all duration-500"
                  style={{ width: `${rate}%` }}
                />
              </div>
            </div>

            {/* Search + bulk actions */}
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
                  placeholder="Search student..."
                  className="w-full rounded-lg border border-gray-200 bg-white py-2 pl-9 pr-3 text-xs text-gray-700 placeholder:text-gray-400 focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-500/20"
                />
              </div>
              <div className="ml-auto flex items-center gap-2">
                <button
                  onClick={() => markAll("Present")}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-[11px] font-semibold text-emerald-700 transition hover:bg-emerald-100"
                >
                  <UserCheck size={12} /> All Present
                </button>
                <button
                  onClick={() => markAll("Absent")}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-[11px] font-semibold text-rose-700 transition hover:bg-rose-100"
                >
                  <UserX size={12} /> All Absent
                </button>
              </div>
            </div>

            {/* Student list */}
            <div className="overflow-hidden rounded-xl border border-gray-200 bg-white">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="border-b border-gray-100 bg-gray-50/50 text-[10px] font-semibold uppercase tracking-wider text-gray-500">
                    <tr>
                      <th className="px-4 py-3">Roll</th>
                      <th className="px-4 py-3">Student</th>
                      <th className="px-4 py-3">Guardian</th>
                      <th className="px-4 py-3 text-right">Mark Attendance</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-50">
                    {filteredStudents.length === 0 ? (
                      <tr>
                        <td colSpan={4} className="px-4 py-12 text-center">
                          <div className="flex flex-col items-center gap-2">
                            <Search size={24} className="text-gray-300" />
                            <p className="text-xs font-medium text-gray-500">
                              No students found
                            </p>
                          </div>
                        </td>
                      </tr>
                    ) : (
                      filteredStudents.map((s) => (
                        <tr
                          key={s.id}
                          className="transition hover:bg-gray-50/50"
                        >
                          <td className="px-4 py-3 font-mono text-[11px] text-gray-500">
                            #{s.roll}
                          </td>
                          <td className="px-4 py-3">
                            <p className="font-semibold text-gray-800">
                              {s.name}
                            </p>
                            <p className="text-[10px] text-gray-400">{s.id}</p>
                          </td>
                          <td className="px-4 py-3 text-gray-500">
                            {s.guardian}
                          </td>
                          <td className="px-4 py-3">
                            <div className="flex items-center justify-end gap-1.5">
                              <StatusButton
                                status="Present"
                                active={currentAttendance[s.id] === "Present"}
                                onClick={() => setStatus(s.id, "Present")}
                              />
                              <StatusButton
                                status="Absent"
                                active={currentAttendance[s.id] === "Absent"}
                                onClick={() => setStatus(s.id, "Absent")}
                              />
                              <StatusButton
                                status="Late"
                                active={currentAttendance[s.id] === "Late"}
                                onClick={() => setStatus(s.id, "Late")}
                              />
                            </div>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>

              {/* Footer save bar */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-gray-100 bg-gray-50/50 px-4 py-3">
                <p className="text-[11px] text-gray-500">
                  {counts.present} present · {counts.absent} absent ·{" "}
                  {counts.late} late
                </p>
                <div className="flex items-center gap-2">
                  {saved && (
                    <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-600">
                      <CheckCircle2 size={12} /> Attendance saved
                    </span>
                  )}
                  <button
                    onClick={handleSave}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-amber-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-amber-700"
                  >
                    <Save size={14} /> Save Attendance
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ============ TAB: HISTORY ============ */}
        {tab === "History" && (
          <div className="space-y-4">
            <div className="rounded-xl border border-gray-200 bg-white p-5">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-gray-700">
                    Class
                  </label>
                  <select
                    value={selectedClassId}
                    onChange={(e) => setSelectedClassId(e.target.value)}
                    className="w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-xs text-gray-700 focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-500/20"
                  >
                    {CLASSES.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.grade} · Section {c.section} — {c.subject}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            <div className="overflow-hidden rounded-xl border border-gray-200 bg-white">
              <div className="border-b border-gray-100 px-5 py-4">
                <h3 className="text-sm font-semibold text-gray-800">
                  Past Attendance Records
                </h3>
                <p className="mt-1 text-xs text-gray-500">
                  Recent attendance history for the selected class.
                </p>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="border-b border-gray-100 bg-gray-50/50 text-[10px] font-semibold uppercase tracking-wider text-gray-500">
                    <tr>
                      <th className="px-4 py-3">Date</th>
                      <th className="px-4 py-3 text-right">Total</th>
                      <th className="px-4 py-3 text-right">Present</th>
                      <th className="px-4 py-3 text-right">Absent</th>
                      <th className="px-4 py-3 text-right">Late</th>
                      <th className="px-4 py-3 text-right">Rate</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-50">
                    {classHistory.length === 0 ? (
                      <tr>
                        <td colSpan={6} className="px-4 py-12 text-center">
                          <div className="flex flex-col items-center gap-2">
                            <AlertCircle size={24} className="text-gray-300" />
                            <p className="text-xs font-medium text-gray-500">
                              No attendance history for this class
                            </p>
                          </div>
                        </td>
                      </tr>
                    ) : (
                      classHistory.map((h, i) => (
                        <tr key={i} className="transition hover:bg-gray-50/50">
                          <td className="px-4 py-3 font-medium text-gray-700">
                            {new Date(h.date).toLocaleDateString("en-US", {
                              month: "short",
                              day: "numeric",
                              year: "numeric",
                            })}
                          </td>
                          <td className="px-4 py-3 text-right text-gray-600">
                            {h.total}
                          </td>
                          <td className="px-4 py-3 text-right font-semibold text-emerald-600">
                            {h.present}
                          </td>
                          <td className="px-4 py-3 text-right font-semibold text-rose-600">
                            {h.absent}
                          </td>
                          <td className="px-4 py-3 text-right font-semibold text-amber-600">
                            {h.late}
                          </td>
                          <td className="px-4 py-3 text-right">
                            <span
                              className={`font-semibold ${h.rate >= 95 ? "text-emerald-600" : h.rate >= 90 ? "text-amber-600" : "text-rose-600"}`}
                            >
                              {h.rate}%
                            </span>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
