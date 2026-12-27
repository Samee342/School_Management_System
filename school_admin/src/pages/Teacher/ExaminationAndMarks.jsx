import React, { useState, useMemo } from "react";
import {
  BookOpen,
  Plus,
  Search,
  Calendar,
  ClipboardList,
  GraduationCap,
  TrendingUp,
  Users,
  Award,
  ChevronDown,
  X,
  Save,
  Pencil,
  Trash2,
  Filter,
} from "lucide-react";

/* ---------------- MOCK DATA ---------------- */
const initialExams = [
  {
    id: 1,
    name: "Mid-Term Examination",
    subject: "Mathematics",
    className: "Class 10 - A",
    date: "2026-01-15",
    totalMarks: 100,
    status: "Completed",
  },
  {
    id: 2,
    name: "Unit Test 2",
    subject: "Science",
    className: "Class 10 - A",
    date: "2026-02-08",
    totalMarks: 50,
    status: "Ongoing",
  },
  {
    id: 3,
    name: "Final Examination",
    subject: "English",
    className: "Class 9 - B",
    date: "2026-03-20",
    totalMarks: 100,
    status: "Upcoming",
  },
];

const initialStudents = [
  { id: 1, name: "Aarav Sharma", roll: "10A-01", marks: 88 },
  { id: 2, name: "Diya Patel", roll: "10A-02", marks: 92 },
  { id: 3, name: "Rohan Verma", roll: "10A-03", marks: 74 },
  { id: 4, name: "Isha Singh", roll: "10A-04", marks: 65 },
  { id: 5, name: "Kabir Mehta", roll: "10A-05", marks: 45 },
  { id: 6, name: "Ananya Rao", roll: "10A-06", marks: 81 },
];

/* ---------------- HELPERS ---------------- */
const getGrade = (marks, total) => {
  const pct = (marks / total) * 100;
  if (pct >= 90)
    return { grade: "A+", color: "text-emerald-600 bg-emerald-50" };
  if (pct >= 80) return { grade: "A", color: "text-emerald-600 bg-emerald-50" };
  if (pct >= 70) return { grade: "B", color: "text-blue-600 bg-blue-50" };
  if (pct >= 60) return { grade: "C", color: "text-amber-600 bg-amber-50" };
  if (pct >= 50) return { grade: "D", color: "text-orange-600 bg-orange-50" };
  return { grade: "F", color: "text-red-600 bg-red-50" };
};

const statusStyles = {
  Completed: "bg-emerald-50 text-emerald-700 border-emerald-200",
  Ongoing: "bg-amber-50 text-amber-700 border-amber-200",
  Upcoming: "bg-blue-50 text-blue-700 border-blue-200",
};

/* ---------------- COMPONENT ---------------- */
const Examination = () => {
  const [exams, setExams] = useState(initialExams);
  const [students, setStudents] = useState(initialStudents);
  const [selectedExamId, setSelectedExamId] = useState(1);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState(false);

  const [newExam, setNewExam] = useState({
    name: "",
    subject: "",
    className: "",
    date: "",
    totalMarks: 100,
    status: "Upcoming",
  });

  const selectedExam = exams.find((e) => e.id === selectedExamId);

  /* ---- filtered exams ---- */
  const filteredExams = useMemo(() => {
    return exams.filter((e) => {
      const matchSearch =
        e.name.toLowerCase().includes(search.toLowerCase()) ||
        e.subject.toLowerCase().includes(search.toLowerCase()) ||
        e.className.toLowerCase().includes(search.toLowerCase());
      const matchStatus = statusFilter === "All" || e.status === statusFilter;
      return matchSearch && matchStatus;
    });
  }, [exams, search, statusFilter]);

  /* ---- stats ---- */
  const stats = useMemo(() => {
    if (!selectedExam) return { avg: 0, highest: 0, pass: 0, total: 0 };
    const total = selectedExam.totalMarks;
    const marksArr = students.map((s) => Number(s.marks) || 0);
    const avg = marksArr.reduce((a, b) => a + b, 0) / (marksArr.length || 1);
    const highest = Math.max(...marksArr, 0);
    const pass = marksArr.filter((m) => (m / total) * 100 >= 50).length;
    return {
      avg: avg.toFixed(1),
      highest,
      pass,
      total: students.length,
    };
  }, [students, selectedExam]);

  /* ---- handlers ---- */
  const handleMarksChange = (id, value) => {
    const max = selectedExam?.totalMarks || 100;
    const clamped = Math.max(0, Math.min(max, Number(value) || 0));
    setStudents((prev) =>
      prev.map((s) => (s.id === id ? { ...s, marks: clamped } : s)),
    );
  };

  const handleAddExam = (e) => {
    e.preventDefault();
    const id = Date.now();
    setExams((prev) => [
      ...prev,
      { ...newExam, id, totalMarks: Number(newExam.totalMarks) },
    ]);
    setNewExam({
      name: "",
      subject: "",
      className: "",
      date: "",
      totalMarks: 100,
      status: "Upcoming",
    });
    setShowModal(false);
  };

  const handleDeleteExam = (id) => {
    setExams((prev) => prev.filter((e) => e.id !== id));
    if (selectedExamId === id) {
      const next = exams.find((e) => e.id !== id);
      setSelectedExamId(next?.id || null);
    }
  };

  return (
    <div className="min-h-screen w-full bg-[#FFF7ED] px-4 py-6 font-sans sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        {/* ---------- HEADER ---------- */}
        <header className="mb-7 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="flex items-center gap-2 text-sm font-semibold text-[#D9660D]">
              <ClipboardList size={16} />
              Academics
            </div>
            <h1 className="mt-1 text-2xl font-extrabold tracking-tight text-gray-900 sm:text-3xl">
              Examination &amp; Marks
            </h1>
            <p className="mt-1 text-sm text-gray-500">
              Manage exams, enter marks and track student performance.
            </p>
          </div>

          <button
            onClick={() => setShowModal(true)}
            className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-[#E87518] px-5 text-sm font-bold text-white shadow-sm transition-all hover:bg-[#C85A0A] active:scale-[0.98]"
          >
            <Plus size={18} />
            Add Exam
          </button>
        </header>

        {/* ---------- STAT CARDS ---------- */}
        <div className="mb-7 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {[
            {
              label: "Total Exams",
              value: exams.length,
              icon: BookOpen,
              tint: "bg-orange-50 text-orange-600",
            },
            {
              label: "Average Marks",
              value: `${stats.avg}%`,
              icon: TrendingUp,
              tint: "bg-emerald-50 text-emerald-600",
            },
            {
              label: "Highest Score",
              value: stats.highest,
              icon: Award,
              tint: "bg-amber-50 text-amber-600",
            },
            {
              label: "Passed Students",
              value: `${stats.pass}/${stats.total}`,
              icon: Users,
              tint: "bg-blue-50 text-blue-600",
            },
          ].map((s) => (
            <div
              key={s.label}
              className="rounded-2xl border border-orange-100 bg-white p-4 shadow-sm transition-all hover:shadow-md"
            >
              <div
                className={`mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl ${s.tint}`}
              >
                <s.icon size={20} />
              </div>
              <p className="text-xs font-medium text-gray-500">{s.label}</p>
              <p className="mt-0.5 text-xl font-extrabold text-gray-900 sm:text-2xl">
                {s.value}
              </p>
            </div>
          ))}
        </div>

        {/* ---------- MAIN GRID ---------- */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[38%_62%]">
          {/* ----- EXAM LIST ----- */}
          <section className="rounded-2xl border border-orange-100 bg-white p-4 shadow-sm sm:p-5">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-base font-bold text-gray-900">Exams</h2>
              <span className="rounded-full bg-orange-50 px-2.5 py-1 text-xs font-semibold text-[#C85A0A]">
                {filteredExams.length} found
              </span>
            </div>

            {/* search + filter */}
            <div className="mb-4 flex flex-col gap-2 sm:flex-row">
              <div className="flex h-10 flex-1 items-center gap-2 rounded-xl border border-gray-200 px-3 focus-within:border-[#E87518] focus-within:ring-2 focus-within:ring-[#E87518]/10">
                <Search size={17} className="text-gray-400" />
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search exams..."
                  className="w-full bg-transparent text-sm text-gray-800 outline-none placeholder:text-gray-400"
                />
              </div>

              <div className="relative">
                <Filter
                  size={15}
                  className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                />
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="h-10 w-full appearance-none rounded-xl border border-gray-200 bg-white pl-8 pr-8 text-sm text-gray-700 outline-none focus:border-[#E87518] sm:w-auto"
                >
                  <option>All</option>
                  <option>Upcoming</option>
                  <option>Ongoing</option>
                  <option>Completed</option>
                </select>
                <ChevronDown
                  size={15}
                  className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
                />
              </div>
            </div>

            {/* exam cards */}
            <div className="max-h-[520px] space-y-2.5 overflow-y-auto pr-1">
              {filteredExams.length === 0 && (
                <p className="py-10 text-center text-sm text-gray-400">
                  No exams match your search.
                </p>
              )}

              {filteredExams.map((exam) => {
                const active = exam.id === selectedExamId;
                return (
                  <div
                    key={exam.id}
                    onClick={() => setSelectedExamId(exam.id)}
                    className={`group cursor-pointer rounded-xl border p-3.5 transition-all ${
                      active
                        ? "border-[#E87518] bg-orange-50/60 ring-2 ring-[#E87518]/15"
                        : "border-gray-100 hover:border-orange-200 hover:bg-orange-50/30"
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <p className="truncate text-sm font-bold text-gray-900">
                          {exam.name}
                        </p>
                        <p className="mt-0.5 truncate text-xs text-gray-500">
                          {exam.subject} • {exam.className}
                        </p>
                      </div>

                      <span
                        className={`shrink-0 rounded-full border px-2 py-0.5 text-[11px] font-semibold ${statusStyles[exam.status]}`}
                      >
                        {exam.status}
                      </span>
                    </div>

                    <div className="mt-2.5 flex items-center justify-between text-xs text-gray-500">
                      <span className="inline-flex items-center gap-1.5">
                        <Calendar size={13} />
                        {exam.date}
                      </span>
                      <span className="font-semibold text-gray-600">
                        Total: {exam.totalMarks}
                      </span>
                    </div>

                    <div className="mt-2 flex justify-end gap-1 opacity-0 transition-opacity group-hover:opacity-100">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleDeleteExam(exam.id);
                        }}
                        className="rounded-lg p-1.5 text-gray-400 transition-colors hover:bg-red-50 hover:text-red-500"
                        aria-label="Delete exam"
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* ----- MARKS ENTRY ----- */}
          <section className="rounded-2xl border border-orange-100 bg-white p-4 shadow-sm sm:p-5">
            {selectedExam ? (
              <>
                {/* header */}
                <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <h2 className="flex items-center gap-2 text-base font-bold text-gray-900">
                      <GraduationCap size={18} className="text-[#E87518]" />
                      {selectedExam.name}
                    </h2>
                    <p className="mt-0.5 text-sm text-gray-500">
                      {selectedExam.subject} • {selectedExam.className} • Total{" "}
                      {selectedExam.totalMarks} marks
                    </p>
                  </div>

                  <button
                    onClick={() => setEditing((v) => !v)}
                    className={`inline-flex h-9 items-center gap-2 rounded-xl px-3.5 text-sm font-semibold transition-all ${
                      editing
                        ? "bg-emerald-600 text-white hover:bg-emerald-700"
                        : "border border-orange-200 bg-orange-50 text-[#A84305] hover:bg-orange-100"
                    }`}
                  >
                    {editing ? <Save size={16} /> : <Pencil size={16} />}
                    {editing ? "Save Marks" : "Edit Marks"}
                  </button>
                </div>

                {/* table */}
                <div className="overflow-x-auto rounded-xl border border-gray-100">
                  <table className="w-full min-w-[560px] text-left text-sm">
                    <thead className="bg-orange-50/70 text-xs uppercase tracking-wide text-gray-500">
                      <tr>
                        <th className="px-4 py-3 font-semibold">Student</th>
                        <th className="px-4 py-3 font-semibold">Roll No.</th>
                        <th className="px-4 py-3 font-semibold">Marks</th>
                        <th className="px-4 py-3 font-semibold">Percentage</th>
                        <th className="px-4 py-3 font-semibold">Grade</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-50">
                      {students.map((s) => {
                        const pct = (
                          (s.marks / selectedExam.totalMarks) *
                          100
                        ).toFixed(1);
                        const { grade, color } = getGrade(
                          s.marks,
                          selectedExam.totalMarks,
                        );
                        return (
                          <tr
                            key={s.id}
                            className="transition-colors hover:bg-orange-50/40"
                          >
                            <td className="px-4 py-3">
                              <div className="flex items-center gap-2.5">
                                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-orange-100 text-xs font-bold text-[#C85A0A]">
                                  {s.name
                                    .split(" ")
                                    .map((n) => n[0])
                                    .join("")}
                                </div>
                                <span className="font-semibold text-gray-800">
                                  {s.name}
                                </span>
                              </div>
                            </td>
                            <td className="px-4 py-3 text-gray-500">
                              {s.roll}
                            </td>
                            <td className="px-4 py-3">
                              {editing ? (
                                <input
                                  type="number"
                                  value={s.marks}
                                  min={0}
                                  max={selectedExam.totalMarks}
                                  onChange={(e) =>
                                    handleMarksChange(s.id, e.target.value)
                                  }
                                  className="h-9 w-20 rounded-lg border border-orange-200 bg-white px-2.5 text-sm font-semibold text-gray-800 outline-none focus:border-[#E87518] focus:ring-2 focus:ring-[#E87518]/10"
                                />
                              ) : (
                                <span className="font-bold text-gray-800">
                                  {s.marks}
                                  <span className="text-gray-400">
                                    {" "}
                                    / {selectedExam.totalMarks}
                                  </span>
                                </span>
                              )}
                            </td>
                            <td className="px-4 py-3 text-gray-600">{pct}%</td>
                            <td className="px-4 py-3">
                              <span
                                className={`inline-flex rounded-lg px-2.5 py-1 text-xs font-bold ${color}`}
                              >
                                {grade}
                              </span>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>

                {/* footer note */}
                <p className="mt-3 text-xs text-gray-400">
                  {editing
                    ? "Marks are editable. Click 'Save Marks' when done."
                    : "Click 'Edit Marks' to update student scores."}
                </p>
              </>
            ) : (
              <div className="flex h-64 flex-col items-center justify-center text-center">
                <BookOpen size={40} className="text-orange-200" />
                <p className="mt-3 text-sm font-medium text-gray-500">
                  Select an exam to view and enter marks.
                </p>
              </div>
            )}
          </section>
        </div>
      </div>

      {/* ---------- ADD EXAM MODAL ---------- */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl">
            <div className="mb-5 flex items-center justify-between">
              <h3 className="text-lg font-bold text-gray-900">Add New Exam</h3>
              <button
                onClick={() => setShowModal(false)}
                className="rounded-lg p-1.5 text-gray-400 transition-colors hover:bg-gray-100 hover:text-gray-600"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleAddExam} className="space-y-4">
              <div>
                <label className="mb-1.5 block text-sm font-semibold text-gray-700">
                  Exam Name
                </label>
                <input
                  required
                  value={newExam.name}
                  onChange={(e) =>
                    setNewExam({ ...newExam, name: e.target.value })
                  }
                  placeholder="e.g. Final Examination"
                  className="h-11 w-full rounded-xl border border-gray-200 px-4 text-sm outline-none focus:border-[#E87518] focus:ring-2 focus:ring-[#E87518]/10"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-1.5 block text-sm font-semibold text-gray-700">
                    Subject
                  </label>
                  <input
                    required
                    value={newExam.subject}
                    onChange={(e) =>
                      setNewExam({ ...newExam, subject: e.target.value })
                    }
                    placeholder="Mathematics"
                    className="h-11 w-full rounded-xl border border-gray-200 px-4 text-sm outline-none focus:border-[#E87518] focus:ring-2 focus:ring-[#E87518]/10"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-sm font-semibold text-gray-700">
                    Class
                  </label>
                  <input
                    required
                    value={newExam.className}
                    onChange={(e) =>
                      setNewExam({ ...newExam, className: e.target.value })
                    }
                    placeholder="Class 10 - A"
                    className="h-11 w-full rounded-xl border border-gray-200 px-4 text-sm outline-none focus:border-[#E87518] focus:ring-2 focus:ring-[#E87518]/10"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-1.5 block text-sm font-semibold text-gray-700">
                    Date
                  </label>
                  <input
                    required
                    type="date"
                    value={newExam.date}
                    onChange={(e) =>
                      setNewExam({ ...newExam, date: e.target.value })
                    }
                    className="h-11 w-full rounded-xl border border-gray-200 px-4 text-sm outline-none focus:border-[#E87518] focus:ring-2 focus:ring-[#E87518]/10"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-sm font-semibold text-gray-700">
                    Total Marks
                  </label>
                  <input
                    required
                    type="number"
                    min={1}
                    value={newExam.totalMarks}
                    onChange={(e) =>
                      setNewExam({ ...newExam, totalMarks: e.target.value })
                    }
                    className="h-11 w-full rounded-xl border border-gray-200 px-4 text-sm outline-none focus:border-[#E87518] focus:ring-2 focus:ring-[#E87518]/10"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-semibold text-gray-700">
                  Status
                </label>
                <select
                  value={newExam.status}
                  onChange={(e) =>
                    setNewExam({ ...newExam, status: e.target.value })
                  }
                  className="h-11 w-full rounded-xl border border-gray-200 bg-white px-4 text-sm outline-none focus:border-[#E87518] focus:ring-2 focus:ring-[#E87518]/10"
                >
                  <option>Upcoming</option>
                  <option>Ongoing</option>
                  <option>Completed</option>
                </select>
              </div>

              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="h-11 flex-1 rounded-xl border border-gray-200 text-sm font-semibold text-gray-600 transition-colors hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="h-11 flex-1 rounded-xl bg-[#E87518] text-sm font-bold text-white transition-all hover:bg-[#C85A0A] active:scale-[0.98]"
                >
                  Add Exam
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Examination;
