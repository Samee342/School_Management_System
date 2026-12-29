import { useOutletContext } from "react-router-dom";
import { useMemo } from "react";
import {
  Award,
  BookOpen,
  ClipboardList,
  TrendingUp,
  AlertCircle,
  CheckCircle2,
  XCircle,
} from "lucide-react";

export default function StudentResults({ db }) {
    const { selectedChildId } = useOutletContext();
  // Temporary student selection until login is connected
  const student = db?.students?.find(
    (item) => item.id === selectedChildId
  );

  // Get published exam results for this student
  const results = useMemo(() => {
    if (!student || !db?.exams || !db?.marks) return [];

    return Object.entries(db.marks)
      .flatMap(([examId, marks]) => {
        const exam = db.exams.find(
          (item) => item.id === examId
        );

        if (
          !exam ||
          exam.status !== "Published" ||
          exam.grade !== student.grade ||
          !Array.isArray(marks)
        ) {
          return [];
        }

        return marks
          .filter((mark) => mark.student === student.id)
          .map((mark) => ({
            ...mark,
            exam,
          }));
      });
  }, [db, student]);

  // Calculate percentage and result status
  const getPercentage = (score, full) => {
    if (!full || Number(full) <= 0) return 0;
    return (Number(score) / Number(full)) * 100;
  };

  const getGrade = (percentage) => {
    if (percentage >= 90) return "A+";
    if (percentage >= 80) return "A";
    if (percentage >= 70) return "B+";
    if (percentage >= 60) return "B";
    if (percentage >= 50) return "C+";
    if (percentage >= 40) return "C";
    return "D";
  };

  const totalMarks = results.reduce(
    (total, item) => total + Number(item.score || 0),
    0
  );

  const totalFullMarks = results.reduce(
    (total, item) => total + Number(item.exam.full || 0),
    0
  );

  const overallPercentage =
    totalFullMarks > 0
      ? (totalMarks / totalFullMarks) * 100
      : 0;

  const passedSubjects = results.filter(
    (item) =>
      Number(item.score) >= Number(item.exam.pass || 0)
  ).length;

  if (!student) {
    return (
      <div className="rounded-xl border border-slate-200 bg-white p-8 text-center">
        <AlertCircle className="mx-auto mb-3 text-slate-400" size={32} />
        <h2 className="font-semibold text-slate-800">
          Student not found
        </h2>
        <p className="mt-1 text-sm text-slate-500">
          Unable to load student information.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Page heading */}
      <div>
        <p className="text-sm text-slate-500">
          Student Portal / Academics
        </p>

        <h1 className="mt-1 text-2xl font-bold text-slate-800">
          My Results
        </h1>

        <p className="mt-1 text-sm text-slate-500">
          View your published examination results.
        </p>

        <p className="mt-2 text-sm font-medium text-slate-600">
          {student.grade} - Section {student.section} | Roll No. {student.roll}
        </p>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          {
            label: "Subjects Published",
            value: results.length,
            icon: BookOpen,
            color: "bg-blue-50 text-blue-600",
          },
          {
            label: "Total Marks",
            value: `${totalMarks} / ${totalFullMarks}`,
            icon: ClipboardList,
            color: "bg-violet-50 text-violet-600",
          },
          {
            label: "Overall Percentage",
            value:
              totalFullMarks > 0
                ? `${overallPercentage.toFixed(1)}%`
                : "—",
            icon: TrendingUp,
            color: "bg-amber-50 text-amber-600",
          },
          {
            label: "Subjects Passed",
            value: `${passedSubjects} / ${results.length}`,
            icon: Award,
            color: "bg-emerald-50 text-emerald-600",
          },
        ].map((card) => {
          const Icon = card.icon;

          return (
            <div
              key={card.label}
              className="rounded-xl border border-slate-200 bg-white p-5"
            >
              <div className="flex items-center justify-between">
                <p className="text-sm text-slate-500">
                  {card.label}
                </p>

                <div className={`rounded-lg p-2 ${card.color}`}>
                  <Icon size={19} />
                </div>
              </div>

              <p className="mt-3 text-2xl font-bold text-slate-800">
                {card.value}
              </p>
            </div>
          );
        })}
      </div>

      {/* Overall performance */}
      {results.length > 0 && (
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <div className="flex items-center justify-between gap-3">
            <div>
              <h2 className="font-semibold text-slate-800">
                Overall Performance
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Based on published subject results.
              </p>
            </div>

            <span className="text-2xl font-bold text-blue-600">
              {getGrade(overallPercentage)}
            </span>
          </div>

          <div className="mt-5 h-3 overflow-hidden rounded-full bg-slate-100">
            <div
              className="h-full rounded-full bg-blue-600"
              style={{
                width: `${Math.min(overallPercentage, 100)}%`,
              }}
            />
          </div>

          <p className="mt-2 text-sm text-slate-500">
            {overallPercentage.toFixed(1)}% overall score
          </p>
        </div>
      )}

      {/* Subject results */}
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
        <div className="border-b border-slate-200 p-5">
          <h2 className="font-semibold text-slate-800">
            Examination Results
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            Subject-wise marks from published examinations.
          </p>
        </div>

        {results.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-50 text-slate-500">
                <tr>
                  <th className="px-5 py-3 font-medium">Examination</th>
                  <th className="px-5 py-3 font-medium">Subject</th>
                  <th className="px-5 py-3 font-medium">Marks</th>
                  <th className="px-5 py-3 font-medium">Percentage</th>
                  <th className="px-5 py-3 font-medium">Grade</th>
                  <th className="px-5 py-3 font-medium">Result</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100">
                {results.map((item) => {
                  const percentage = getPercentage(
                    item.score,
                    item.exam.full
                  );

                  const passed =
                    Number(item.score) >= Number(item.exam.pass || 0);

                  return (
                    <tr key={`${item.exam.id}-${item.student}`}>
                      <td className="px-5 py-4 font-medium text-slate-700">
                        {item.exam.name}
                        <p className="mt-1 text-xs font-normal text-slate-400">
                          {item.exam.term}
                        </p>
                      </td>

                      <td className="px-5 py-4 text-slate-600">
                        {item.exam.subject}
                      </td>

                      <td className="px-5 py-4 font-medium text-slate-700">
                        {item.score} / {item.exam.full}
                      </td>

                      <td className="px-5 py-4 text-slate-600">
                        {percentage.toFixed(1)}%
                      </td>

                      <td className="px-5 py-4 font-semibold text-slate-700">
                        {getGrade(percentage)}
                      </td>

                      <td className="px-5 py-4">
                        {passed ? (
                          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-700">
                            <CheckCircle2 size={14} />
                            Pass
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 rounded-full bg-red-50 px-3 py-1 text-xs font-medium text-red-700">
                            <XCircle size={14} />
                            Fail
                          </span>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="px-5 py-14 text-center">
            <ClipboardList
              size={38}
              className="mx-auto mb-3 text-slate-300"
            />

            <h3 className="font-semibold text-slate-700">
              No published results
            </h3>

            <p className="mt-1 text-sm text-slate-500">
              Your examination results will appear here once published by the school.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
