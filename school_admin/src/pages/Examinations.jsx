
import React, { useMemo, useState } from "react";
import {
  CalendarCheck,
  FileText,
  Trophy,
  Users,
  TrendingUp,
  ClipboardCheck,
  AlertTriangle,
  Clock,
  CheckCircle2,
  BookOpen,
  Eye,
  BarChart3,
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

/* -------------------------------------------------------------------------- */
/* Grading scheme                                                             */
/* -------------------------------------------------------------------------- */

const GRADE_SCHEME = [
  { grade: "A+", min: 90, gpa: 4.0, remark: "Outstanding" },
  { grade: "A", min: 80, gpa: 3.6, remark: "Excellent" },
  { grade: "B+", min: 70, gpa: 3.2, remark: "Very good" },
  { grade: "B", min: 60, gpa: 2.8, remark: "Good" },
  { grade: "C+", min: 50, gpa: 2.4, remark: "Satisfactory" },
  { grade: "C", min: 40, gpa: 2.0, remark: "Acceptable" },
  { grade: "D", min: 35, gpa: 1.6, remark: "Needs improvement" },
  { grade: "NG", min: 0, gpa: 0, remark: "Not graded" },
];

function gradeFor(percentage) {
  const p = Number(percentage);

  return (
    GRADE_SCHEME.find(({ min }) => p >= min) ??
    GRADE_SCHEME[GRADE_SCHEME.length - 1]
  );
}

function resultFor(score, exam) {
  const obtained = Number(score);
  const full = Number(exam?.full ?? 0);
  const pass = Number(exam?.pass ?? 0);
  const percentage = full > 0 ? (obtained / full) * 100 : 0;
  const grade = gradeFor(percentage);

  return {
    obtained,
    percentage,
    grade: grade.grade,
    gpa: grade.gpa,
    remark: grade.remark,
    passed: obtained >= pass,
  };
}

/* -------------------------------------------------------------------------- */
/* Result helpers                                                             */
/* -------------------------------------------------------------------------- */

function termExams(exams, exam) {
  return exams.filter(
    (e) => e.name === exam.name && e.grade === exam.grade
  );
}

function termResultForStudent(studentId, exams, marks) {
  let totalObtained = 0;
  let totalFull = 0;
  let passedSubjects = 0;
  let completedSubjects = 0;

  const perSubject = [];

  for (const exam of exams) {
    const raw = marks?.[exam.id]?.[studentId];

    if (raw == null || raw === "") {
      perSubject.push({
        exam,
        obtained: null,
        result: null,
      });
      continue;
    }

    const result = resultFor(raw, exam);

    completedSubjects += 1;
    totalObtained += result.obtained;
    totalFull += Number(exam.full);

    if (result.passed) passedSubjects += 1;

    perSubject.push({
      exam,
      ...result,
    });
  }

  const percentage =
    totalFull > 0 ? (totalObtained / totalFull) * 100 : 0;

  const complete = exams.length > 0 && completedSubjects === exams.length;
  const grade = gradeFor(percentage);

  return {
    totalObtained,
    totalFull,
    percentage,
    grade: grade.grade,
    gpa: grade.gpa,
    remark: grade.remark,
    passedSubjects,
    completedSubjects,
    subjectCount: exams.length,
    complete,
    result: !complete
      ? "Pending"
      : passedSubjects === exams.length
        ? "Passed"
        : "Failed",
    perSubject,
  };
}

function assignRanks(rows, scoreKey) {
  const sorted = [...rows].sort(
    (a, b) => b[scoreKey] - a[scoreKey]
  );

  const ranks = {};
  let previousScore = null;
  let previousRank = 0;

  sorted.forEach((row, index) => {
    const rank =
      row[scoreKey] === previousScore
        ? previousRank
        : index + 1;

    ranks[row.id] = rank;
    previousScore = row[scoreKey];
    previousRank = rank;
  });

  return { sorted, ranks };
}

/* -------------------------------------------------------------------------- */
/* Small UI helpers                                                           */
/* -------------------------------------------------------------------------- */

function ProgressBar({ value }) {
  const safeValue = Math.min(100, Math.max(0, value));

  return (
    <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
      <div
        className="h-full rounded-full bg-amber-600 transition-all"
        style={{ width: `${safeValue}%` }}
      />
    </div>
  );
}

function CompletionBadge({ complete, submitted, total }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1 text-[11px] font-semibold ${
        complete
          ? "bg-green-50 text-green-700"
          : "bg-amber-50 text-amber-700"
      }`}
    >
      {complete ? (
        <CheckCircle2 size={13} />
      ) : (
        <Clock size={13} />
      )}
      {submitted}/{total} submitted
    </span>
  );
}

/* -------------------------------------------------------------------------- */
/* Page                                                                       */
/* -------------------------------------------------------------------------- */

export function Examinations({ db, commit, showDialog, notify }) {
  const [examId, setExamId] = useState(db.exams?.[0]?.id ?? "");
  const [gradeFilter, setGradeFilter] = useState("");
  const [termFilter, setTermFilter] = useState("");
  const [subjectFilter, setSubjectFilter] = useState("");
  const [resultSearch, setResultSearch] = useState("");

  const allExams = db.exams ?? [];
  const allMarks = db.marks ?? {};

  const exam = byId(allExams, examId) ?? allExams[0];

  const grades = useMemo(
    () =>
      [...new Set(allExams.map((e) => e.grade).filter(Boolean))],
    [allExams]
  );

  const terms = useMemo(
    () =>
      [...new Set(allExams.map((e) => e.name).filter(Boolean))],
    [allExams]
  );

  const filteredExams = allExams.filter(
    (e) =>
      (!gradeFilter || e.grade === gradeFilter) &&
      (!termFilter || e.name === termFilter) &&
      (!subjectFilter || e.subject === subjectFilter)
  );

  const activeExam =
    filteredExams.find((e) => e.id === examId) ??
    filteredExams[0] ??
    exam;

  const students = activeExam
    ? activeStudents(db).filter(
        (student) => student.grade === activeExam.grade
      )
    : [];

  const examsInTerm = activeExam
    ? termExams(allExams, activeExam)
    : [];

  /* ---------------------------------------------------------------------- */
  /* Schedule monitoring                                                    */
  /* ---------------------------------------------------------------------- */

  const examMonitoring = allExams.map((item) => {
    const classStudents = activeStudents(db).filter(
      (student) => student.grade === item.grade
    );

    const submitted = classStudents.filter((student) => {
      const score = allMarks?.[item.id]?.[student.id];

      return score !== undefined && score !== null && score !== "";
    }).length;

    const total = classStudents.length;
    const percentage =
      total > 0 ? (submitted / total) * 100 : 0;

    return {
      ...item,
      totalStudents: total,
      submitted,
      pending: Math.max(0, total - submitted),
      percentage,
      complete: total > 0 && submitted === total,
    };
  });

  const selectedMonitoring = examMonitoring.find(
    (item) => item.id === activeExam?.id
  );

  /* ---------------------------------------------------------------------- */
  /* Summary metrics                                                        */
  /* ---------------------------------------------------------------------- */

  const publishedCount = allExams.filter(
    (e) => e.status === "Published"
  ).length;

  const draftCount = allExams.filter(
    (e) => e.status === "Draft"
  ).length;

  const pendingCount = examMonitoring.filter(
    (e) => e.status !== "Published" && !e.complete
  ).length;

  const completedCount = examMonitoring.filter(
    (e) => e.complete
  ).length;

  /* ---------------------------------------------------------------------- */
  /* Term results                                                           */
  /* ---------------------------------------------------------------------- */

  const termRows = students.map((student) => {
    const result = termResultForStudent(
      student.id,
      examsInTerm,
      allMarks
    );

    return {
      ...student,
      ...result,
    };
  });

  const completedTermRows = termRows.filter(
    (row) => row.complete
  );

  const { sorted: rankedTermRows, ranks: termRanks } =
    assignRanks(completedTermRows, "percentage");

  const visibleResultRows = rankedTermRows.filter((row) =>
    row.name?.toLowerCase().includes(resultSearch.toLowerCase())
  );

  /* ---------------------------------------------------------------------- */
  /* Active exam statistics                                                 */
  /* ---------------------------------------------------------------------- */

  const evaluated = activeExam
    ? students
        .map((student) => {
          const raw = allMarks?.[activeExam.id]?.[student.id];

          if (raw == null || raw === "") return null;

          return {
            ...student,
            ...resultFor(raw, activeExam),
          };
        })
        .filter(Boolean)
    : [];

  const passedCount = evaluated.filter((r) => r.passed).length;
  const failedCount = evaluated.length - passedCount;

  const average =
    evaluated.length > 0
      ? evaluated.reduce((sum, row) => sum + row.obtained, 0) /
        evaluated.length
      : 0;

  const highest =
    evaluated.length > 0
      ? Math.max(...evaluated.map((row) => row.obtained))
      : 0;

  const passPercent =
    evaluated.length > 0
      ? (passedCount / evaluated.length) * 100
      : 0;

  /* ---------------------------------------------------------------------- */
  /* Exam management                                                        */
  /* ---------------------------------------------------------------------- */

  const editExam = (row) =>
    editSchoolRecord("exams", db, showDialog, commit, row);

  /* ---------------------------------------------------------------------- */
  /* Publish results                                                        */
  /* ---------------------------------------------------------------------- */

  function publishResults() {
    if (!activeExam) return;

    try {
      if (activeExam.status === "Published") {
        throw new Error("These results have already been published.");
      }

      const missing = students.filter((student) => {
        const score = allMarks?.[activeExam.id]?.[student.id];

        return score == null || score === "";
      });

      if (students.length === 0) {
        throw new Error("There are no active students in this grade.");
      }

      if (missing.length > 0) {
        throw new Error(
          `${missing.length} student(s) still have pending marks. Ask the subject teacher to complete mark submission before publishing.`
        );
      }

      commit((current) => {
        if (
          byId(current.exams, activeExam.id)?.status === "Published"
        ) {
          throw new Error("These results have already been published.");
        }

        return putRecord(
          current,
          "exams",
          { status: "Published" },
          activeExam.id
        );
      });

      notify("Examination results published successfully.");
    } catch (error) {
      notify(error.message);
    }
  }

  function confirmPublish() {
    if (!selectedMonitoring) return;

    if (!selectedMonitoring.complete) {
      notify(
        "Some marks are still pending. Teachers must submit all marks before publication."
      );
      return;
    }

    showDialog({
      title: "Publish examination results",
      note:
        "All marks have been submitted for this examination. Publishing will make the results available to students and parents. This action cannot be undone.",
      submit: "Publish results",
      save: publishResults,
    });
  }

  /* ---------------------------------------------------------------------- */
  /* Student report card                                                    */
  /* ---------------------------------------------------------------------- */

  function viewReport(student) {
    const term = termResultForStudent(
      student.id,
      examsInTerm,
      allMarks
    );

    if (!term.subjectCount) {
      notify("There are no examinations scheduled for this term.");
      return;
    }

    const rank = term.complete ? termRanks[student.id] : null;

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
            <table className="w-full min-w-[520px] text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 text-xs uppercase text-slate-500">
                  <th className="py-2 pr-3">Subject</th>
                  <th className="py-2 pr-3 text-right">Marks</th>
                  <th className="py-2 pr-3 text-right">Percentage</th>
                  <th className="py-2 pr-3 text-center">Grade</th>
                  <th className="py-2 text-center">Result</th>
                </tr>
              </thead>

              <tbody>
                {term.perSubject.map((row) => (
                  <tr
                    key={row.exam.id}
                    className="border-b border-slate-100"
                  >
                    <td className="py-2 pr-3 font-medium text-slate-700">
                      {row.exam.subject}
                    </td>

                    <td className="py-2 pr-3 text-right">
                      {row.obtained == null
                        ? "Pending"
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
                      {row.result ? (
                        <Status value={row.result} />
                      ) : (
                        <span className="text-xs text-amber-600">
                          Pending
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>

              {term.complete && (
                <tfoot>
                  <tr className="font-semibold text-slate-800">
                    <td className="py-2 pr-3">Total</td>

                    <td className="py-2 pr-3 text-right">
                      {term.totalObtained} / {term.totalFull}
                    </td>

                    <td className="py-2 pr-3 text-right">
                      {term.percentage.toFixed(2)}%
                    </td>

                    <td className="py-2 pr-3 text-center">
                      {term.grade}
                    </td>

                    <td className="py-2 text-center">
                      <Status value={term.result} />
                    </td>
                  </tr>
                </tfoot>
              )}
            </table>
          </div>

          {!term.complete && (
            <div className="rounded-lg border border-amber-200 bg-amber-50 p-3 text-sm text-amber-800">
              This report is incomplete because some subject marks have not
              been submitted by teachers.
            </div>
          )}

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            <div className="rounded-xl border border-slate-200 p-3">
              <p className="text-xs text-slate-500">GPA</p>
              <p className="mt-1 text-lg font-bold text-slate-800">
                {term.complete ? term.gpa.toFixed(2) : "—"}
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
                {term.complete ? term.remark : "Pending"}
              </p>
            </div>
          </div>
        </div>
      ),
    });
  }

  /* ---------------------------------------------------------------------- */
  /* Render                                                                 */
  /* ---------------------------------------------------------------------- */

  return (
    <div className="admin-page space-y-6">
      <AdminHeading
        title="Examinations"
        description="Manage examination schedules, monitor teacher mark submissions, review student performance and publish results."
        action="Create exam"
        onAction={() => editExam()}
      />

      {/* Overview metrics */}
      <AdminMetrics
        items={[
          metric("Total exam papers", allExams.length, FileText),
          metric("Published results", publishedCount, CalendarCheck),
          metric("Completed submissions", completedCount, CheckCircle2),
          metric("Pending submissions", pendingCount, Clock),
        ]}
      />

      {/* Exam schedules */}
      <AdminCard heading="Examination schedules">
        <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <select
            aria-label="Filter by grade"
            className="admin-control w-full sm:w-auto"
            value={gradeFilter}
            onChange={(e) => setGradeFilter(e.target.value)}
          >
            <option value="">All grades</option>
            {grades.map((grade) => (
              <option key={grade} value={grade}>
                {grade}
              </option>
            ))}
          </select>

          <select
            aria-label="Filter by term"
            className="admin-control w-full sm:w-auto"
            value={termFilter}
            onChange={(e) => setTermFilter(e.target.value)}
          >
            <option value="">All terms</option>
            {terms.map((term) => (
              <option key={term} value={term}>
                {term}
              </option>
            ))}
          </select>

          <select
            aria-label="Filter by subject"
            className="admin-control w-full sm:w-auto"
            value={subjectFilter}
            onChange={(e) => setSubjectFilter(e.target.value)}
          >
            <option value="">All subjects</option>
            {[...new Set(allExams.map((e) => e.subject).filter(Boolean))].map(
              (subject) => (
                <option key={subject} value={subject}>
                  {subject}
                </option>
              )
            )}
          </select>
        </div>

        <AdminTable
          label="Exam schedules"
          rows={filteredExams}
          columns={columnsFor("exams", db)}
          actions={(row) =>
            action("Edit", () => editExam(row))
          }
        />
      </AdminCard>

      {/* No examinations */}
      {!activeExam ? (
        <div className="rounded-xl border border-dashed border-slate-300 bg-white px-6 py-12 text-center">
          <CalendarCheck
            size={36}
            className="mx-auto text-slate-400"
          />

          <h3 className="mt-4 text-lg font-semibold text-slate-800">
            No examinations available
          </h3>

          <p className="mt-2 text-sm text-slate-500">
            Create an examination schedule to start monitoring submissions.
          </p>
        </div>
      ) : (
        <>
          {/* Mark submission monitoring */}
          <AdminCard heading="Teacher mark submission monitoring">
            <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <label className="admin-field w-full sm:max-w-md">
                <span>Select examination</span>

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

              <div className="flex flex-wrap items-center gap-2">
                <Status value={activeExam.status} />

                <button
                  type="button"
                  className="primary-button"
                  disabled={
                    activeExam.status === "Published" ||
                    !selectedMonitoring?.complete
                  }
                  onClick={confirmPublish}
                >
                  <CheckCircle2 size={16} />
                  Publish results
                </button>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              <div className="rounded-xl bg-slate-50 p-4">
                <p className="text-xs text-slate-500">Grade</p>
                <p className="mt-1 font-semibold text-slate-800">
                  {activeExam.grade}
                </p>
              </div>

              <div className="rounded-xl bg-slate-50 p-4">
                <p className="text-xs text-slate-500">Subject</p>
                <p className="mt-1 font-semibold text-slate-800">
                  {activeExam.subject}
                </p>
              </div>

              <div className="rounded-xl bg-slate-50 p-4">
                <p className="text-xs text-slate-500">Full marks</p>
                <p className="mt-1 font-semibold text-slate-800">
                  {activeExam.full}
                </p>
              </div>

              <div className="rounded-xl bg-slate-50 p-4">
                <p className="text-xs text-slate-500">Pass marks</p>
                <p className="mt-1 font-semibold text-slate-800">
                  {activeExam.pass}
                </p>
              </div>
            </div>

            {/* Submission progress */}
            <div className="mt-5 rounded-xl border border-slate-200 p-4">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <div>
                  <p className="font-semibold text-slate-800">
                    Marks submission progress
                  </p>

                  <p className="mt-1 text-xs text-slate-500">
                    Submitted by teachers for this subject
                  </p>
                </div>

                <CompletionBadge
                  complete={selectedMonitoring?.complete}
                  submitted={selectedMonitoring?.submitted ?? 0}
                  total={selectedMonitoring?.totalStudents ?? 0}
                />
              </div>

              <ProgressBar
                value={selectedMonitoring?.percentage ?? 0}
              />

              <div className="mt-3 flex flex-wrap justify-between gap-2 text-xs text-slate-500">
                <span>
                  {selectedMonitoring?.submitted ?? 0} submitted
                </span>

                <span>
                  {selectedMonitoring?.pending ?? 0} pending
                </span>
              </div>
            </div>

            {activeExam.status === "Published" ? (
              <div className="mt-4 rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-800">
                <CheckCircle2 size={16} className="mr-2 inline" />
                Results for this examination have been published.
              </div>
            ) : selectedMonitoring?.complete ? (
              <div className="mt-4 rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-800">
                <CheckCircle2 size={16} className="mr-2 inline" />
                All student marks have been submitted. Results are ready for
                publication.
              </div>
            ) : (
              <div className="mt-4 rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800">
                <AlertTriangle size={16} className="mr-2 inline" />
                Waiting for teachers to submit marks for all students before
                results can be published.
              </div>
            )}
          </AdminCard>

          {/* Submission overview table */}
          <AdminCard heading="Submission overview">
            <AdminTable
              label="Teacher submission overview"
              rows={examMonitoring.filter(
                (item) =>
                  item.grade === activeExam.grade &&
                  item.name === activeExam.name
              )}
              columns={[
                column("Subject", "subject"),
                column("Grade", "grade"),
                column("Total students", "totalStudents"),
                column("Submitted", "submitted"),
                column("Pending", "pending"),
                column("Progress", (row) => (
                  <div className="min-w-[100px]">
                    <ProgressBar value={row.percentage} />
                    <p className="mt-1 text-[10px] text-slate-500">
                      {row.percentage.toFixed(0)}%
                    </p>
                  </div>
                )),
                column("Submission status", (row) => (
                  <CompletionBadge
                    complete={row.complete}
                    submitted={row.submitted}
                    total={row.totalStudents}
                  />
                )),
              ]}
            />
          </AdminCard>

          {/* Performance overview */}
          <AdminCard heading="Examination performance overview">
            <div className="mb-4">
              <p className="text-sm text-slate-500">
                Performance summary for
              </p>

              <p className="mt-1 font-semibold text-slate-800">
                {activeExam.name} · {activeExam.grade} · {activeExam.subject}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
              <div className="rounded-xl border border-slate-200 p-4">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-xs text-slate-500 sm:text-sm">
                    Average marks
                  </p>
                  <TrendingUp
                    size={18}
                    className="text-slate-400"
                  />
                </div>

                <p className="mt-3 text-2xl font-bold text-slate-800">
                  {average.toFixed(2)}
                </p>
              </div>

              <div className="rounded-xl border border-slate-200 p-4">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-xs text-slate-500 sm:text-sm">
                    Highest marks
                  </p>
                  <Trophy size={18} className="text-slate-400" />
                </div>

                <p className="mt-3 text-2xl font-bold text-slate-800">
                  {highest}
                </p>
              </div>

              <div className="rounded-xl border border-slate-200 p-4">
                <p className="text-xs text-slate-500 sm:text-sm">
                  Students passed
                </p>

                <p className="mt-3 text-2xl font-bold text-green-600">
                  {passedCount}
                </p>
              </div>

              <div className="rounded-xl border border-slate-200 p-4">
                <p className="text-xs text-slate-500 sm:text-sm">
                  Students failed
                </p>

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

              <p className="mt-2 text-xs text-slate-400">
                Based on {evaluated.length} submitted student results.
              </p>
            </div>

            {failedCount > 0 && (
              <div className="mt-4 rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800">
                <AlertTriangle
                  size={15}
                  className="mr-2 inline"
                />
                {failedCount} student(s) did not meet the pass mark of{" "}
                {activeExam.pass}.
              </div>
            )}
          </AdminCard>

          {/* Student results */}
          <AdminCard heading="Student results and rankings">
            <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-sm text-slate-500">
                  Term aggregate performance
                </p>

                <p className="mt-1 text-sm font-medium text-slate-700">
                  {activeExam.name} · {activeExam.grade}
                </p>
              </div>

              <input
                type="search"
                placeholder="Search student..."
                value={resultSearch}
                onChange={(e) => setResultSearch(e.target.value)}
                className="admin-control w-full sm:max-w-xs"
              />
            </div>

            <div className="mb-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
              <div className="rounded-lg bg-slate-50 p-3">
                <p className="text-xs text-slate-500">
                  Total students
                </p>
                <p className="mt-1 text-lg font-bold text-slate-800">
                  {students.length}
                </p>
              </div>

              <div className="rounded-lg bg-slate-50 p-3">
                <p className="text-xs text-slate-500">
                  Complete results
                </p>
                <p className="mt-1 text-lg font-bold text-green-600">
                  {completedTermRows.length}
                </p>
              </div>

              <div className="col-span-2 rounded-lg bg-slate-50 p-3 sm:col-span-1">
                <p className="text-xs text-slate-500">
                  Pending results
                </p>
                <p className="mt-1 text-lg font-bold text-amber-600">
                  {termRows.length - completedTermRows.length}
                </p>
              </div>
            </div>

            {rankedTermRows.length === 0 ? (
              <div className="py-10 text-center">
                <FileText
                  size={32}
                  className="mx-auto text-slate-400"
                />

                <p className="mt-3 font-medium text-slate-700">
                  No complete term results available
                </p>

                <p className="mt-1 text-sm text-slate-500">
                  Results will appear here after teachers submit all subject
                  marks.
                </p>
              </div>
            ) : (
              <AdminTable
                label="Student results"
                rows={visibleResultRows}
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
                    (row) => `${row.percentage.toFixed(2)}%`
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
                    (value) => <Status value={value} />
                  ),
                ]}
                actions={(row) =>
                  action("View report", () => viewReport(row))
                }
              />
            )}
          </AdminCard>
        </>
      )}
    </div>
  );
}
