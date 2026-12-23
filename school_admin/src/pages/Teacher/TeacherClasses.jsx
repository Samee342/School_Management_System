import React, { useState, useMemo } from "react";
import {
  Users,
  BookOpen,
  CalendarCheck,
  ClipboardCheck,
  ChevronDown,
  ChevronUp,
  Search,
  GraduationCap,
  Clock,
  TrendingUp,
  Award,
  Eye,
  UserCheck,
  UserX,
  X,
  Plus,
  BarChart3,
} from "lucide-react";

/* ============================================================
   DEMO DATA — replace with your real data / props
   ============================================================ */

const MY_CLASSES = [
  {
    id: "C1",
    grade: "Grade 5",
    section: "A",
    subject: "Mathematics",
    room: "Room 204",
    period: "Period 1 · 9:00 – 9:45",
    studentsCount: 28,
    attendanceRate: 94,
    avgScore: 82,
    nextTopic: "Fractions & Decimals",
    color: "amber",
  },
  {
    id: "C2",
    grade: "Grade 5",
    section: "B",
    subject: "Mathematics",
    room: "Room 204",
    period: "Period 2 · 10:00 – 10:45",
    studentsCount: 26,
    attendanceRate: 91,
    avgScore: 78,
    nextTopic: "Fractions & Decimals",
    color: "blue",
  },
  {
    id: "C3",
    grade: "Grade 6",
    section: "A",
    subject: "Mathematics",
    room: "Room 301",
    period: "Period 3 · 11:15 – 12:00",
    studentsCount: 30,
    attendanceRate: 96,
    avgScore: 85,
    nextTopic: "Algebraic Expressions",
    color: "emerald",
  },
  {
    id: "C4",
    grade: "Grade 7",
    section: "A",
    subject: "Mathematics",
    room: "Room 302",
    period: "Period 5 · 1:15 – 2:00",
    studentsCount: 27,
    attendanceRate: 89,
    avgScore: 74,
    nextTopic: "Linear Equations",
    color: "purple",
  },
  {
    id: "C5",
    grade: "Grade 8",
    section: "B",
    subject: "Mathematics",
    room: "Room 401",
    period: "Period 6 · 2:15 – 3:00",
    studentsCount: 25,
    attendanceRate: 92,
    avgScore: 80,
    nextTopic: "Geometry: Triangles",
    color: "rose",
  },
];

const STUDENTS_BY_CLASS = {
  C1: [
    {
      id: "S001",
      name: "Aarav Sharma",
      roll: 1,
      attendance: 96,
      score: 88,
      status: "Active",
    },
    {
      id: "S002",
      name: "Sita Thapa",
      roll: 2,
      attendance: 92,
      score: 84,
      status: "Active",
    },
    {
      id: "S003",
      name: "Bibek Gurung",
      roll: 3,
      attendance: 88,
      score: 76,
      status: "Active",
    },
    {
      id: "S004",
      name: "Anisha Karki",
      roll: 4,
      attendance: 98,
      score: 91,
      status: "Active",
    },
    {
      id: "S005",
      name: "Rohan Adhikari",
      roll: 5,
      attendance: 90,
      score: 79,
      status: "Active",
    },
    {
      id: "S006",
      name: "Priya Maharjan",
      roll: 6,
      attendance: 94,
      score: 86,
      status: "Active",
    },
  ],
  C2: [
    {
      id: "S007",
      name: "Kiran Tamang",
      roll: 1,
      attendance: 90,
      score: 75,
      status: "Active",
    },
    {
      id: "S008",
      name: "Sneha Rai",
      roll: 2,
      attendance: 94,
      score: 82,
      status: "Active",
    },
    {
      id: "S009",
      name: "Arjun Limbu",
      roll: 3,
      attendance: 86,
      score: 70,
      status: "Active",
    },
    {
      id: "S010",
      name: "Nisha Shrestha",
      roll: 4,
      attendance: 92,
      score: 80,
      status: "Active",
    },
  ],
  C3: [
    {
      id: "S011",
      name: "Dipesh Bhandari",
      roll: 1,
      attendance: 96,
      score: 89,
      status: "Active",
    },
    {
      id: "S012",
      name: "Puja Bhattarai",
      roll: 2,
      attendance: 98,
      score: 93,
      status: "Active",
    },
    {
      id: "S013",
      name: "Sagar Poudel",
      roll: 3,
      attendance: 94,
      score: 85,
      status: "Active",
    },
  ],
  C4: [
    {
      id: "S014",
      name: "Rita Chaudhary",
      roll: 1,
      attendance: 88,
      score: 72,
      status: "Active",
    },
    {
      id: "S015",
      name: "Manish Yadav",
      roll: 2,
      attendance: 90,
      score: 76,
      status: "Active",
    },
  ],
  C5: [
    {
      id: "S016",
      name: "Kabita Magar",
      roll: 1,
      attendance: 92,
      score: 80,
      status: "Active",
    },
    {
      id: "S017",
      name: "Umesh Ghimire",
      roll: 2,
      attendance: 94,
      score: 84,
      status: "Active",
    },
  ],
};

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
};

/* ============================================================
   SMALL COMPONENTS
   ============================================================ */

function StatCard({ label, value, note, icon: Icon, color = "amber" }) {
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
      <p className="mt-1 text-[11px] text-gray-400">{note}</p>
    </div>
  );
}

/* ============================================================
   MAIN PAGE
   ============================================================ */

export default function TeacherClasses() {
  const [search, setSearch] = useState("");
  const [expandedClass, setExpandedClass] = useState(null);
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [sortBy, setSortBy] = useState("grade");

  const filteredClasses = useMemo(() => {
    let list = MY_CLASSES.filter((c) => {
      if (!search) return true;
      const q = search.toLowerCase();
      return (
        c.grade.toLowerCase().includes(q) ||
        c.section.toLowerCase().includes(q) ||
        c.subject.toLowerCase().includes(q) ||
        c.room.toLowerCase().includes(q)
      );
    });

    if (sortBy === "grade") {
      list = [...list].sort((a, b) => a.grade.localeCompare(b.grade));
    } else if (sortBy === "attendance") {
      list = [...list].sort((a, b) => b.attendanceRate - a.attendanceRate);
    } else if (sortBy === "score") {
      list = [...list].sort((a, b) => b.avgScore - a.avgScore);
    }
    return list;
  }, [search, sortBy]);

  const totalStudents = MY_CLASSES.reduce((a, c) => a + c.studentsCount, 0);
  const avgAttendance = Math.round(
    MY_CLASSES.reduce((a, c) => a + c.attendanceRate, 0) / MY_CLASSES.length,
  );
  const avgScore = Math.round(
    MY_CLASSES.reduce((a, c) => a + c.avgScore, 0) / MY_CLASSES.length,
  );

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
                My Classes
              </span>
            </div>
            <h1 className="text-2xl font-bold tracking-tight text-gray-900">
              My Classes
            </h1>
            <p className="mt-1 text-sm text-gray-500">
              View all classes you teach, student rosters, and class
              performance.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button className="inline-flex items-center gap-1.5 rounded-lg border border-gray-200 bg-white px-4 py-2 text-xs font-semibold text-gray-600 transition hover:bg-gray-50">
              <CalendarCheck size={14} /> Mark Attendance
            </button>
            <button className="inline-flex items-center gap-1.5 rounded-lg bg-amber-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-amber-700">
              <Plus size={14} /> Add Homework
            </button>
          </div>
        </div>

        {/* ============ STAT CARDS ============ */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard
            label="Total Classes"
            value={MY_CLASSES.length}
            note="Across all grades"
            icon={BookOpen}
            color="amber"
          />
          <StatCard
            label="Total Students"
            value={totalStudents}
            note="In your classes"
            icon={Users}
            color="blue"
          />
          <StatCard
            label="Avg. Attendance"
            value={`${avgAttendance}%`}
            note="Across all classes"
            icon={CalendarCheck}
            color="emerald"
          />
          <StatCard
            label="Avg. Score"
            value={`${avgScore}%`}
            note="Class performance"
            icon={TrendingUp}
            color="purple"
          />
        </div>

        {/* ============ SEARCH + SORT ============ */}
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
              placeholder="Search class, subject, room..."
              className="w-full rounded-lg border border-gray-200 bg-white py-2 pl-9 pr-3 text-xs text-gray-700 placeholder:text-gray-400 focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-500/20"
            />
          </div>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="rounded-lg border border-gray-200 bg-white px-3 py-2 text-xs text-gray-700 focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-500/20"
          >
            <option value="grade">Sort by Grade</option>
            <option value="attendance">Sort by Attendance</option>
            <option value="score">Sort by Score</option>
          </select>
        </div>

        {/* ============ CLASS CARDS ============ */}
        {filteredClasses.length === 0 ? (
          <div className="rounded-xl border border-gray-200 bg-white px-4 py-12 text-center">
            <div className="flex flex-col items-center gap-2">
              <Search size={24} className="text-gray-300" />
              <p className="text-xs font-medium text-gray-500">
                No classes found
              </p>
              <p className="text-[11px] text-gray-400">
                Try adjusting your search
              </p>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredClasses.map((c) => {
              const color = colorMap[c.color];
              const isExpanded = expandedClass === c.id;
              const students = STUDENTS_BY_CLASS[c.id] || [];

              return (
                <div
                  key={c.id}
                  className="overflow-hidden rounded-xl border border-gray-200 bg-white"
                >
                  {/* Class header */}
                  <div className="flex flex-wrap items-center justify-between gap-4 p-5">
                    <div className="flex items-center gap-3">
                      <div
                        className={`flex h-11 w-11 items-center justify-center rounded-lg ${color.bg} ${color.text}`}
                      >
                        <GraduationCap size={22} />
                      </div>
                      <div>
                        <h3 className="text-base font-semibold text-gray-900">
                          {c.grade} · Section {c.section}
                        </h3>
                        <p className="mt-0.5 text-xs text-gray-500">
                          {c.subject} · {c.room} · {c.period}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-6">
                      <div className="hidden text-right sm:block">
                        <p className="text-xs font-semibold text-gray-800">
                          {c.studentsCount}
                        </p>
                        <p className="text-[10px] text-gray-400">Students</p>
                      </div>
                      <div className="hidden text-right sm:block">
                        <p className="text-xs font-semibold text-emerald-600">
                          {c.attendanceRate}%
                        </p>
                        <p className="text-[10px] text-gray-400">Attendance</p>
                      </div>
                      <div className="hidden text-right sm:block">
                        <p className="text-xs font-semibold text-amber-700">
                          {c.avgScore}%
                        </p>
                        <p className="text-[10px] text-gray-400">Avg. Score</p>
                      </div>
                      <button
                        onClick={() =>
                          setExpandedClass(isExpanded ? null : c.id)
                        }
                        className="inline-flex items-center gap-1 rounded-lg border border-gray-200 px-3 py-2 text-[11px] font-medium text-gray-600 transition hover:bg-gray-50"
                      >
                        {isExpanded ? (
                          <ChevronUp size={14} />
                        ) : (
                          <ChevronDown size={14} />
                        )}
                        {isExpanded ? "Hide" : "View"} Students
                      </button>
                    </div>
                  </div>

                  {/* Progress bar */}
                  <div className="border-t border-gray-100 px-5 py-3">
                    <div className="flex items-center justify-between text-[11px] text-gray-500">
                      <span>
                        Next topic:{" "}
                        <span className="font-semibold text-gray-700">
                          {c.nextTopic}
                        </span>
                      </span>
                      <span>{c.studentsCount} students</span>
                    </div>
                  </div>

                  {/* Expanded student roster */}
                  {isExpanded && (
                    <div className="border-t border-gray-100 bg-gray-50/30">
                      <div className="overflow-x-auto">
                        <table className="w-full text-left text-xs">
                          <thead className="border-b border-gray-100 bg-gray-50/50 text-[10px] font-semibold uppercase tracking-wider text-gray-500">
                            <tr>
                              <th className="px-5 py-3">Roll</th>
                              <th className="px-5 py-3">Student</th>
                              <th className="px-5 py-3 text-right">
                                Attendance
                              </th>
                              <th className="px-5 py-3 text-right">Score</th>
                              <th className="px-5 py-3">Status</th>
                              <th className="px-5 py-3 text-right">Actions</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-gray-50 bg-white">
                            {students.map((s) => (
                              <tr
                                key={s.id}
                                className="transition hover:bg-gray-50/50"
                              >
                                <td className="px-5 py-3 font-mono text-[11px] text-gray-500">
                                  #{s.roll}
                                </td>
                                <td className="px-5 py-3">
                                  <p className="font-semibold text-gray-800">
                                    {s.name}
                                  </p>
                                  <p className="text-[10px] text-gray-400">
                                    {s.id}
                                  </p>
                                </td>
                                <td className="px-5 py-3 text-right">
                                  <span
                                    className={`font-semibold ${s.attendance >= 95 ? "text-emerald-600" : s.attendance >= 90 ? "text-amber-600" : "text-rose-600"}`}
                                  >
                                    {s.attendance}%
                                  </span>
                                </td>
                                <td className="px-5 py-3 text-right font-semibold text-gray-800">
                                  {s.score}%
                                </td>
                                <td className="px-5 py-3">
                                  <span className="inline-flex items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50 px-2 py-0.5 text-[10px] font-semibold text-emerald-700">
                                    <UserCheck size={10} /> {s.status}
                                  </span>
                                </td>
                                <td className="px-5 py-3 text-right">
                                  <button
                                    onClick={() =>
                                      setSelectedStudent({
                                        ...s,
                                        className: `${c.grade} · ${c.section}`,
                                        subject: c.subject,
                                      })
                                    }
                                    className="inline-flex items-center gap-1 rounded-md border border-gray-200 px-2 py-1 text-[10px] font-medium text-gray-600 transition hover:bg-gray-50"
                                  >
                                    <Eye size={10} /> View
                                  </button>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {/* ============ STUDENT DETAIL MODAL ============ */}
        {selectedStudent && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
            onClick={() => setSelectedStudent(null)}
          >
            <div
              className="w-full max-w-md rounded-xl bg-white p-6 shadow-xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between">
                <h3 className="text-base font-semibold text-gray-900">
                  Student Details
                </h3>
                <button
                  onClick={() => setSelectedStudent(null)}
                  className="rounded-md p-1 text-gray-400 hover:bg-gray-100"
                >
                  <X size={16} />
                </button>
              </div>
              <div className="mt-4 space-y-3">
                <div className="flex items-center justify-between border-b border-gray-100 pb-3">
                  <span className="text-xs text-gray-500">Name</span>
                  <span className="text-xs font-semibold text-gray-800">
                    {selectedStudent.name}
                  </span>
                </div>
                <div className="flex items-center justify-between border-b border-gray-100 pb-3">
                  <span className="text-xs text-gray-500">Student ID</span>
                  <span className="font-mono text-xs font-semibold text-gray-800">
                    {selectedStudent.id}
                  </span>
                </div>
                <div className="flex items-center justify-between border-b border-gray-100 pb-3">
                  <span className="text-xs text-gray-500">Class</span>
                  <span className="text-xs font-semibold text-gray-800">
                    {selectedStudent.className}
                  </span>
                </div>
                <div className="flex items-center justify-between border-b border-gray-100 pb-3">
                  <span className="text-xs text-gray-500">Roll No.</span>
                  <span className="text-xs font-semibold text-gray-800">
                    #{selectedStudent.roll}
                  </span>
                </div>
                <div className="flex items-center justify-between border-b border-gray-100 pb-3">
                  <span className="text-xs text-gray-500">Attendance</span>
                  <span className="text-xs font-semibold text-emerald-600">
                    {selectedStudent.attendance}%
                  </span>
                </div>
                <div className="flex items-center justify-between border-b border-gray-100 pb-3">
                  <span className="text-xs text-gray-500">Average Score</span>
                  <span className="text-xs font-semibold text-amber-700">
                    {selectedStudent.score}%
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-gray-500">Status</span>
                  <span className="inline-flex items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50 px-2 py-0.5 text-[10px] font-semibold text-emerald-700">
                    <UserCheck size={10} /> {selectedStudent.status}
                  </span>
                </div>
              </div>
              <div className="mt-6 flex justify-end gap-2">
                <button
                  onClick={() => setSelectedStudent(null)}
                  className="rounded-lg border border-gray-200 px-4 py-2 text-xs font-medium text-gray-600 transition hover:bg-gray-50"
                >
                  Close
                </button>
                <button className="inline-flex items-center gap-1.5 rounded-lg bg-amber-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-amber-700">
                  <BarChart3 size={14} /> View Full Report
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
