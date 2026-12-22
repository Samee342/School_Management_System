import React, { useMemo, useState } from "react";
import {
  CalendarCheck,
  FileText,
  Trophy,
  Users,
  TrendingUp,
  ClipboardCheck,
  AlertTriangle,
} from "lucide-react";

import {
  AdminCard,
  AdminHeading,
  AdminMetrics,
  AdminTable,
  Status,
  column,
} from "../AdminUI";

import { activeStudents, byId, putRecord } from "../school-model";
import { schoolSections } from "../school-sections";
import { action, columnsFor, editSchoolRecord, metric } from "../SchoolRecords";

/* ------------------------------------------------------------------ */
/* Grading scheme — single source of truth                             */
/* ------------------------------------------------------------------ */

const GRADE_SCHEME = [
  { grade: "A+", min: 90, gpa: 4.0, remark: "Outstanding" },
  { grade: "A",  min: 80, gpa: 3.6, remark: "Excellent" },
  { grade: "B+", min: 70, gpa: 3.2, remark: "Very good" },
  { grade: "B",  min: 60, gpa: 2.8, remark: "Good" },
  { grade: "C+", min: 50, gpa: 2.4, remark: "Satisfactory" },
  { grade: "C",  min: 40, gpa: 2.0, remark: "Acceptable" },
  { grade: "D",  min: 35, gpa: 1.6, remark: "Needs improvement" },
  { grade: "NG", min: 0,  gpa: 0,   remark: "Not graded" },
];

function gradeFor(percentage) {
  const p = Number(percentage);
  return GRADE_SCHEME.find(({ min }) => p >= min) ?? GRADE_SCHEME.at(-1);
}

function resultFor(score, exam) {
  const obtained = Number(score);
  const full = Number(exam?.full ?? 0);
  const pass = Number(exam?.pass ?? 0);
  const percentage = full > 0 ? (obtained / full) * 100 : 0;
  return {
    obtained,
    percentage,
    grade: gradeFor(percentage).grade,
    gpa: gradeFor(percentage).gpa,
    remark: gradeFor(percentage).remark,
    passed: obtained >= pass,
  };
}

/* ------------------------------------------------------------------ */
/* Aggregation helpers                                                 */
/* ------------------------------------------------------------------ */

// All exams that belong to the same term as `exam` (same name + grade)
function termExams(exams, exam) {
  return exams.filter((e) => e.name === exam.name && e.grade === exam.grade);
}

// Compute a student's full-term result across every exam in the term
function termResultForStudent(studentId, exams, marks) {
  let totalObtained = 0;
  let totalFull = 0;
  let passedSubjects = 0;
  const perSubject = [];

  for (const e of exams) {
    const raw = marks?.[e.id]?.[studentId];
    if (raw == null || raw === "") {
      perSubject.push({ exam: e, obtained: null, result: null });
      continue;
    }
    const r = resultFor(raw, e);
    totalObtained += r.obtained;
    totalFull += Number(e.full);
    if (r.passed) passedSubjects += 1;
    perSubject.push({ exam: e, ...r });
  }

  const percentage = totalFull > 0 ? (totalObtained / totalFull) * 100 : 0;
  const allPassed = passedSubjects === exams.length;
  return {
    totalObtained,
    totalFull,
    percentage,
    grade: gradeFor(percentage).grade,
    gpa: gradeFor(percentage).gpa,
    passedSubjects,
    subjectCount: exams.length,
    result: allPassed ? "Passed" : "Failed",
    perSubject,
  };
}

// Standard competition ranking (1, 2, 2, 4)
function assignRanks(rows, scoreKey) {
  const sorted = [...rows].sort((a, b) => b[scoreKey] - a[scoreKey]);
  const ranks = {};
  let prev = null;
  let prevRank = 0;
  sorted.forEach((row, i) => {
    const rank = row[scoreKey] === prev ? prevRank : i + 1;
    ranks[row.id] = rank;
    prev = row[scoreKey];
    prevRank = rank;
  });
  return { sorted, ranks };
}

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */

export function Examinations({ db, commit, showDialog, notify }) {
  const [examId, setExamId] = useState(db.exams[0]?.id ?? "");
  const [gradeFilter, setGradeFilter] = useState("");
  const [termFilter, setTermFilter] = useState("");
  const [subjectFilter, setSubjectFilter] = useState("");
  const [edits, setEdits] = useState({});

  const exam = byId(db.exams, examId) ?? db.exams[0];
  const allExams = db.exams ?? [];

  const grades = useMemo(
    () => [...new Set(allExams.map(({ grade }) => grade).filter(Boolean))],
    [allExams],
  );
  const terms = useMemo(
    () => [...new Set(allExams.map(({ name }) => name).filter(Boolean))],
    [allExams],
  );

  const filteredExams = allExams.filter(
    (e) =>
      (!gradeFilter || e.grade === gradeFilter) &&
      (!termFilter || e.name === termFilter) &&
      (!subjectFilter || e.subject === subjectFilter),
  );

  const activeExam =
    filteredExams.find((e) => e.id === examId) ?? filteredExams[0] ?? exam;

  const students = activeExam
    ? activeStudents(db).filter(({ grade }) => grade === activeExam.grade)
    : [];

  // Merge persisted marks with unsaved edits for the active exam
  const marks = activeExam
    ? {
        ...(db.marks?.[activeExam.id] ?? {}),
        ...(edits[activeExam.id] ?? {}),
      }
    : {};

  // All exams in the same term (same name + grade) for aggregate result
  const examsInTerm = activeExam ? termExams(allExams, activeExam) : [];

  const editExam = (row) =>
    editSchoolRecord("exams", db, showDialog, commit, row);

  // Per-student term results (aggregate across all subjects)
  const termRows = students.map((student) => {
    const tr = termResultForStudent(student.id, examsInTerm, db.marks ?? {});
    return { ...student, ...tr };
  });

  const { sorted: rankedTermRows, ranks: termRanks } = assignRanks(
    termRows.filter((r) => r.result),
    "percentage",
  );

  // Class-level stats for the active exam
  const evaluated = students
    .map((s) => {
      const raw = marks[s.id];
      if (raw == null || raw === "") return null;
      return { ...s, ...resultFor(raw, activeExam) };
    })
    .filter(Boolean);

  const passedCount = evaluated.filter((r) => r.passed).length;
  const failedCount = evaluated.length - passedCount;
  const average =
    evaluated.length > 0
      ? evaluated.reduce((s, r) => s + r.obtained, 0) / evaluated.length
      : 0;
  const highest =
    evaluated.length > 0
      ? Math.max(...evaluated.map((r) => r.obtained))
      : 0;
  const passPercent =
    evaluated.length > 0 ? (passedCount / evaluated.length) * 100 : 0;

  const publishedCount = allExams.filter(
    ({ status }) => status === "Published",
  ).length;
  const draftCount = allExams.filter(({ status }) => status === "Draft").length;

  /* ---------------------------- save / publish ---------------------------- */

  function save(publish) {
    if (!activeExam) return;

    try {
      const updates = Object.entries(edits[activeExam.id] ?? {});
      const bad = updates.some(([, score]) => {
        if (score === "") return false;
        const n = Number(score);
        return !Number.isFinite(n) || n < 0 || n > Number(activeExam.full);
      });
      if (bad) throw new Error("Scores must be between 0 and the full marks.");

      if (publish) {
        const missing = students.filter(
          ({ id }) =>
            marks[id] == null || marks[id] === "",
        );
        if (missing.length) {
          throw new Error(
            `${missing.length} student(s) in ${activeExam.grade} have no marks for ${activeExam.subject}. Enter all marks before publishing.`,
          );
        }
      }

      commit((current) => {
        if (byId(current.exams, activeExam.id)?.status === "Published") {
          throw new Error("This exam has already been published.");
        }
        const scores = { ...(current.marks?.[activeExam.id] ?? {}) };
        for (const [id, score] of updates) {
          if (score === "") delete scores[id];
          else scores[id] = Number(score);
        }
        const next = {
          ...current,
          marks: { ...current.marks, [activeExam.id]: scores },
        };
        return publish
          ? putRecord(next, "exams", { status: "Published" }, activeExam.id)
          : next;
      });

      setEdits((c) => ({ ...c, [activeExam.id]: {} }));
      notify(
        publish ? "Results published successfully." : "Marks saved successfully.",
      );
    } catch (error) {
      if (publish) throw error;
      notify(error.message);
    }
  }

  /* ------------------------------ report card ----------------------------- */

  function viewReport(student) {
    const term = termResultForStudent(student.id, examsInTerm, db.marks ?? {});
    if (!term.subjectCount) {
      notify("This term has no exams scheduled yet.");
      return;
    }
    const rank = termRanks[student.id];

    showDialog({
      title: "Student Report Card",
      content: (
        <div className="space-y-4">
          <div className="rounded-xl bg-slate-50 p-4">
            <h3 className="text-lg font-semibold text-slate-800">
              {student.name}
            </h3>
            <p className="mt-1 text-sm text-slate-500">
              Student ID: {student.student_id ?? student.id}
            </p>
            <p className="text-sm text-slate-500">
              Grade: {student.grade} · {activeExam.name}
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 text-xs uppercase text-slate-500">
                  <th className="py-2 pr-3">Subject</th>
                  <th className="py-2 pr-3 text-right">Marks</th>
                  <th className="py-2 pr-3 text-right">%</th>
                  <th className="py-2 pr-3 text-center">Grade</th>
                  <th className="py-2 text-center">Result</th>
                </tr>
              </thead>
              <tbody>
                {term.perSubject.map((row) => (
                  <tr key={row.exam.id} className="border-b border-slate-100">
                    <td className="py-2 pr-3 font-medium text-slate-700">
                      {row.exam.subject}
                    </td>
                    <td className="py-2 pr-3 text-right">
                      {row.obtained == null
                        ? "—"
                        : `${row.obtained} / ${row.exam.full}`}
                    </td>
                    <td className="py-2 pr-3 text-right">
                      {row.percentage == null
                        ? "—"
                        : `${row.percentage.toFixed(1)}%`}
                    </td>
                    <td className="py-2 pr-3 text-center font-semibold">
                      {row.grade ?? "—"}
                    </td>
                    <td className="py-2 text-center">
                      {row.result ? <Status value={row.result} /> : "—"}
                    </td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr className="font-semibold text-slate-800">
                  <td className="py-2 pr-3">Total</td>
                  <td className="py-2 pr-3 text-right">
                    {term.totalObtained} / {term.totalFull}
                  </td>
                  <td className="py-2 pr-3 text-right">
                    {term.percentage.toFixed(2)}%
                  </td>
                  <td className="py-2 pr-3 text-center">{term.grade}</td>
                  <td className="py-2 text-center">
                    <Status value={term.result} />
                  </td>
                </tr>
              </tfoot>
            </table>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            <div className="rounded-xl border border-slate-200 p-3">
              <p className="text-xs text-slate-500">GPA</p>
              <p className="mt-1 text-lg font-bold text-slate-800">
                {term.gpa.toFixed(2)}
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 p-3">
              <p className="text-xs text-slate-500">Position</p>
              <p className="mt-1 text-lg font-bold text-slate-800">
                {rank ? `#${rank}` : "—"}
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 p-3">
              <p className="text-xs text-slate-500">Subjects passed</p>
              <p className="mt-1 text-lg font-bold text-slate-800">
                {term.passedSubjects} / {term.subjectCount}
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 p-3">
              <p className="text-xs text-slate-500">Remark</p>
              <p className="mt-1 text-sm font-semibold text-slate-800">
                {gradeFor(term.percentage).remark}
              </p>
            </div>
          </div>
        </div>
      ),
    });
  }

  /* --------------------------------- render -------------------------------- */

  return (
    <div className="admin-page space-y-6">
      <AdminHeading
        title="Examinations"
        description={schoolSections.exams.description}
        action="Create exam"
        onAction={() => editExam()}
      />

      <AdminMetrics
        items={[
          metric("Exam papers", allExams.length),
          metric("Published", publishedCount, CalendarCheck),
          metric("Draft", draftCount),
          metric(
            "Active students",
            activeExam ? students.length : 0,
            Users,
          ),
        ]}
      />

      {/* ---------------------------- Exam schedules --------------------------- */}
      <AdminCard heading="Exam schedules">
        <div className="mb-4 flex flex-wrap gap-2">
          <select
            aria-label="Filter by grade"
            className="admin-control"
            value={gradeFilter}
            onChange={(e) => setGradeFilter(e.target.value)}
          >
            <option value="">All grades</option>
            {grades.map((g) => (
              <option key={g} value={g}>
                {g}
              </option>
            ))}
          </select>
          <select
            aria-label="Filter by term"
            className="admin-control"
            value={termFilter}
            onChange={(e) => setTermFilter(e.target.value)}
          >
            <option value="">All terms</option>
            {terms.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>

        <AdminTable
          label="Exam schedules"
          rows={filteredExams}
          columns={columnsFor("exams", db)}
          actions={(row) => action("Edit", () => editExam(row))}
        />
      </AdminCard>

      {!activeExam ? (
        <div className="rounded-xl border border-dashed border-slate-300 bg-white px-6 py-12 text-center">
          <CalendarCheck size={36} className="mx-auto text-slate-400" />
          <h3 className="mt-4 text-lg font-semibold text-slate-800">
            No examinations yet
          </h3>
          <p className="mt-2 text-sm text-slate-500">
            Create an examination to begin entering marks.
          </p>
        </div>
      ) : (
        <>
          {/* ------------------------------- Marks ------------------------------ */}
          <AdminCard heading="Marks entry">
            <div className="mb-5 flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
              <div className="grid w-full gap-3 sm:grid-cols-2 lg:max-w-2xl">
                <label className="admin-field">
                  <span>Examination</span>
                  <select
                    className="admin-control"
                    value={activeExam.id}
                    onChange={(e) => setExamId(e.target.value)}
                  >
                    {filteredExams.map((item) => (
                      <option key={item.id} value={item.id}>
                        {item.name} · {item.grade} · {item.subject}
                      </option>
                    ))}
                  </select>
                </label>
                <div className="admin-field">
                  <span>Status</span>
                  <div className="admin-control flex items-center">
                    <Status value={activeExam.status} />
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  className="secondary-button"
                  disabled={activeExam.status === "Published"}
                  onClick={() => save(false)}
                >
                  <ClipboardCheck size={16} aria-hidden="true" />
                  Save marks
                </button>
                <button
                  type="button"
                  className="primary-button"
                  disabled={activeExam.status === "Published"}
                  onClick={() =>
                    showDialog({
                      title: "Publish results",
                      note: "Publishing locks marks and makes results visible to parents and students. This cannot be undone.",
                      submit: "Publish results",
                      save: () => save(true),
                    })
                  }
                >
                  Publish results
                </button>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 rounded-xl bg-slate-50 p-4 sm:grid-cols-4">
              <div>
                <p className="text-xs text-slate-500">Term</p>
                <p className="mt-1 font-semibold text-slate-800">
                  {activeExam.name}
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-500">Grade</p>
                <p className="mt-1 font-semibold text-slate-800">
                  {activeExam.grade}
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-500">Subject</p>
                <p className="mt-1 font-semibold text-slate-800">
                  {activeExam.subject}
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-500">Full / Pass</p>
                <p className="mt-1 font-semibold text-slate-800">
                  {activeExam.full} / {activeExam.pass}
                </p>
              </div>
            </div>

            {activeExam.status === "Published" && (
              <p className="admin-note mt-4">
                Results for this paper are published. Marks are read-only.
              </p>
            )}

            <div className="mt-4">
              {students.length === 0 ? (
                <div className="rounded-lg border border-dashed border-slate-300 px-5 py-10 text-center">
                  <Users size={30} className="mx-auto text-slate-400" />
                  <p className="mt-3 font-medium text-slate-700">
                    No active students in {activeExam.grade}
                  </p>
                </div>
              ) : (
                <AdminTable
                  label="Marks entry"
                  rows={students}
                  columns={[
                    column("Student", "name"),
                    column("Grade", "grade"),
                    column(
                      `Score / ${activeExam.full}`,
                      (row) => marks[row.id] ?? "",
                      (score, row) => (
                        <input
                          aria-label={`Score for ${row.name}`}
                          className="admin-control w-24"
                          type="number"
                          min="0"
                          max={activeExam.full}
                          step="any"
                          value={score}
                          disabled={activeExam.status === "Published"}
                          onChange={(e) => {
                            const value = e.target.value;
                            setEdits((c) => ({
                              ...c,
                              [activeExam.id]: {
                                ...c[activeExam.id],
                                [row.id]: value,
                              },
                            }));
                          }}
                        />
                      ),
                    ),
                    column(
                      "Result",
                      (row) =>
                        marks[row.id] == null || marks[row.id] === ""
                          ? ""
                          : Number(marks[row.id]) >= Number(activeExam.pass)
                            ? "Passed"
                            : "Failed",
                      (value) => (value ? <Status value={value} /> : "—"),
                    ),
                  ]}
                />
              )}
            </div>
          </AdminCard>

          {/* --------------------------- Result overview -------------------------- */}
          <AdminCard heading="Result overview">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
              <div>
                <p className="text-sm text-slate-500">Performance summary</p>
                <p className="mt-1 font-semibold text-slate-800">
                  {activeExam.name} · {activeExam.grade} ·{" "}
                  {activeExam.subject}
                </p>
              </div>
              <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">
                {evaluated.length} of {students.length} evaluated
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
              <div className="rounded-xl border border-slate-200 p-4">
                <div className="flex items-center justify-between">
                  <p className="text-sm text-slate-500">Average</p>
                  <TrendingUp size={18} className="text-slate-400" />
                </div>
                <p className="mt-3 text-2xl font-bold text-slate-800">
                  {average.toFixed(2)}
                </p>
              </div>
              <div className="rounded-xl border border-slate-200 p-4">
                <div className="flex items-center justify-between">
                  <p className="text-sm text-slate-500">Highest</p>
                  <Trophy size={18} className="text-slate-400" />
                </div>
                <p className="mt-3 text-2xl font-bold text-slate-800">
                  {highest}
                </p>
              </div>
              <div className="rounded-xl border border-slate-200 p-4">
                <p className="text-sm text-slate-500">Passed</p>
                <p className="mt-3 text-2xl font-bold text-green-600">
                  {passedCount}
                </p>
              </div>
              <div className="rounded-xl border border-slate-200 p-4">
                <p className="text-sm text-slate-500">Failed</p>
                <p className="mt-3 text-2xl font-bold text-red-600">
                  {failedCount}
                </p>
              </div>
            </div>

            <div className="mt-6">
              <div className="mb-2 flex items-center justify-between">
                <p className="text-sm font-medium text-slate-700">
                  Pass percentage
                </p>
                <p className="text-sm font-semibold text-slate-800">
                  {passPercent.toFixed(1)}%
                </p>
              </div>
              <div className="h-2.5 overflow-hidden rounded-full bg-slate-100">
                <div
                  className="h-full rounded-full bg-green-600 transition-all"
                  style={{ width: `${passPercent}%` }}
                />
              </div>
            </div>

            {failedCount > 0 && (
              <div className="mt-4 rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800">
                <AlertTriangle size={15} className="mr-2 inline" />
                {failedCount} student{failedCount === 1 ? "" : "s"} did not
                meet the pass mark ({activeExam.pass}).
              </div>
            )}
          </AdminCard>

          {/* ---------------------------- Student results ------------------------- */}
          <AdminCard heading="Student results (term aggregate)">
            {rankedTermRows.length === 0 ? (
              <div className="py-10 text-center">
                <FileText size={32} className="mx-auto text-slate-400" />
                <p className="mt-3 font-medium text-slate-700">
                  No results available
                </p>
                <p className="mt-1 text-sm text-slate-500">
                  Enter marks to generate results.
                </p>
              </div>
            ) : (
              <AdminTable
                label="Student results"
                rows={rankedTermRows}
                columns={[
                  column("Position", (row) => (
                    <span className="font-semibold text-slate-700">
                      #{termRanks[row.id]}
                    </span>
                  )),
                  column("Student", "name"),
                  column("Marks", (row) => (
                    <span className="font-medium text-slate-700">
                      {row.totalObtained} / {row.totalFull}
                    </span>
                  )),
                  column(
                    "Percentage",
                    (row) => `${row.percentage.toFixed(2)}%`,
                  ),
                  column("Grade", (row) => (
                    <span className="font-semibold text-slate-700">
                      {row.grade}
                    </span>
                  )),
                  column("GPA", (row) => row.gpa.toFixed(2)),
                  column(
                    "Result",
                    (row) => row.result,
                    (value) => <Status value={value} />,
                  ),
                ]}
                actions={(row) => action("View report", () => viewReport(row))}
              />
            )}
          </AdminCard>
        </>
      )}
    </div>
  );
}