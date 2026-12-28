
import { useMemo, useState } from "react";
import {
  BookOpen,
  CalendarDays,
  Clock,
  CheckCircle2,
  AlertCircle,
  ClipboardList,
  Filter,
} from "lucide-react";

export default function StudentHomework({ db }) {
  const [filter, setFilter] = useState("All");

  // Temporary student selection until login is connected
  const student = db?.students?.find(
    (item) => item.id === "ST-0001"
  );

  // Get published homework for this student's grade
  const homework = useMemo(() => {
    if (!student || !db?.homework) return [];

    return db.homework.filter(
      (item) =>
        item.grade === student.grade &&
        item.status === "Published"
    );
  }, [db, student]);

  // Get today's date in local time
  const today = new Date();
  const todayString = [
    today.getFullYear(),
    String(today.getMonth() + 1).padStart(2, "0"),
    String(today.getDate()).padStart(2, "0"),
  ].join("-");

  // Determine assignment status
  const getStatus = (item) => {
    if (item.submitted) return "Submitted";
    if (item.due < todayString) return "Overdue";
    return "Pending";
  };

  const filteredHomework =
    filter === "All"
      ? homework
      : homework.filter(
          (item) => getStatus(item) === filter
        );

  const counts = {
    All: homework.length,
    Pending: homework.filter(
      (item) => getStatus(item) === "Pending"
    ).length,
    Submitted: homework.filter(
      (item) => getStatus(item) === "Submitted"
    ).length,
    Overdue: homework.filter(
      (item) => getStatus(item) === "Overdue"
    ).length,
  };

  const statusStyle = {
    Pending: "bg-amber-50 text-amber-700",
    Submitted: "bg-emerald-50 text-emerald-700",
    Overdue: "bg-red-50 text-red-700",
  };

  const formatDate = (date) => {
    if (!date) return "Not specified";

    return new Date(`${date}T00:00:00`).toLocaleDateString(
      "en-US",
      {
        day: "numeric",
        month: "short",
        year: "numeric",
      }
    );
  };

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
          My Homework
        </h1>

        <p className="mt-1 text-sm text-slate-500">
          View and keep track of your assignments.
        </p>

        <p className="mt-2 text-sm font-medium text-slate-600">
          {student.grade} - Section {student.section}
        </p>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          {
            label: "Total Assignments",
            value: counts.All,
            icon: ClipboardList,
            color: "text-blue-600 bg-blue-50",
          },
          {
            label: "Pending",
            value: counts.Pending,
            icon: Clock,
            color: "text-amber-600 bg-amber-50",
          },
          {
            label: "Submitted",
            value: counts.Submitted,
            icon: CheckCircle2,
            color: "text-emerald-600 bg-emerald-50",
          },
          {
            label: "Overdue",
            value: counts.Overdue,
            icon: AlertCircle,
            color: "text-red-600 bg-red-50",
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

      {/* Homework list */}
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
        <div className="flex flex-col justify-between gap-4 border-b border-slate-200 p-5 sm:flex-row sm:items-center">
          <div>
            <h2 className="font-semibold text-slate-800">
              Assignment List
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Your published homework assignments.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <Filter size={17} className="text-slate-400" />

            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 outline-none focus:border-blue-500"
            >
              {["All", "Pending", "Submitted", "Overdue"].map(
                (status) => (
                  <option key={status} value={status}>
                    {status}
                  </option>
                )
              )}
            </select>
          </div>
        </div>

        {filteredHomework.length > 0 ? (
          <div className="divide-y divide-slate-100">
            {filteredHomework.map((item) => {
              const status = getStatus(item);

              return (
                <div
                  key={item.id}
                  className="flex flex-col justify-between gap-4 p-5 sm:flex-row sm:items-center"
                >
                  <div className="flex items-start gap-3">
                    <div className="rounded-lg bg-blue-50 p-3 text-blue-600">
                      <BookOpen size={21} />
                    </div>

                    <div>
                      <h3 className="font-semibold text-slate-800">
                        {item.title}
                      </h3>

                      <p className="mt-1 text-sm text-slate-500">
                        {item.subject}
                      </p>

                      <div className="mt-2 flex items-center gap-2 text-xs text-slate-500">
                        <CalendarDays size={14} />
                        Due: {formatDate(item.due)}
                      </div>
                    </div>
                  </div>

                  <div className="sm:text-right">
                    <span
                      className={`inline-flex rounded-full px-3 py-1 text-xs font-medium ${statusStyle[status]}`}
                    >
                      {status}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="px-5 py-14 text-center">
            <ClipboardList
              size={36}
              className="mx-auto mb-3 text-slate-300"
            />

            <h3 className="font-semibold text-slate-700">
              No homework found
            </h3>

            <p className="mt-1 text-sm text-slate-500">
              {filter === "All"
                ? "There are no published assignments for your grade yet."
                : `You have no ${filter.toLowerCase()} assignments.`}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
