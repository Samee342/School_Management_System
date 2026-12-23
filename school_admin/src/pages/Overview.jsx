
import React from "react";
import {
  CalendarCheck,
  Coins,
  GraduationCap,
  UsersRound,
  ArrowUpRight,
  CalendarDays,
  FileText,
  BookOpen,
} from "lucide-react";

import {
  activeStudents,
  attendanceFor,
  snapshotDate,
  sum,
} from "../school-model";

import { yearSummary } from "../school-data";
import { editSchoolRecord } from "../SchoolRecords";

// --------------------------------------------------
// Helpers
// --------------------------------------------------

const money = (value) =>
  new Intl.NumberFormat("en-NP", {
    style: "currency",
    currency: "NPR",
    maximumFractionDigits: 0,
  }).format(value || 0);

const number = (value) =>
  new Intl.NumberFormat("en-IN").format(value || 0);

const formatDate = (value) => {
  if (!value) return "-";

  return new Date(value + "T00:00:00").toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

// --------------------------------------------------
// Academic performance helpers
// --------------------------------------------------

function getObtainedMark(mark) {
  if (typeof mark === "number") return mark;

  if (typeof mark === "string" && mark.trim() !== "") {
    const value = Number(mark);
    return Number.isFinite(value) ? value : null;
  }

  if (mark && typeof mark === "object") {
    const value =
      mark.obtained ??
      mark.marks ??
      mark.score ??
      mark.total;

    if (value === undefined || value === null || value === "") {
      return null;
    }

    const parsed = Number(value);
    return Number.isFinite(parsed) ? parsed : null;
  }

  return null;
}

function getAcademicPerformance(db) {
  const students = activeStudents(db);

  return (db.exams || [])
    .filter((exam) => exam.status === "Published")
    .map((exam) => {
      const examStudents = students.filter(
        (student) => student.grade === exam.grade
      );

      const examMarks = db.marks?.[exam.id] || {};

      const results = examStudents
        .map((student) => ({
          student,
          obtained: getObtainedMark(examMarks[student.id]),
        }))
        .filter((result) => result.obtained !== null);

      const full = Number(exam.full) || 0;
      const pass = Number(exam.pass) || 0;

      const average =
        results.length && full
          ? results.reduce(
              (total, result) =>
                total + (result.obtained / full) * 100,
              0
            ) / results.length
          : 0;

      const passed = results.filter(
        (result) => result.obtained >= pass
      ).length;

      return {
        id: exam.id,
        name: exam.name,
        subject: exam.subject,
        grade: exam.grade,
        average,
        passRate: results.length
          ? (passed / results.length) * 100
          : 0,
        totalStudents: examStudents.length,
        markedStudents: results.length,
        date: exam.date,
      };
    })
    .sort((a, b) => (b.date || "").localeCompare(a.date || ""))
    .slice(0, 4);
}

// --------------------------------------------------
// Recent activities helper
// --------------------------------------------------

function getRecentActivities(db) {
  const activities = [];

  // New admissions
  (db.students || []).forEach((student) => {
    if (student.joined) {
      activities.push({
        id: `student-${student.id}`,
        title: "New student admitted",
        description: `${student.name} · ${student.grade || "Student"}`,
        date: student.joined,
        type: "admission",
      });
    }
  });

  // Published examination results
  (db.exams || []).forEach((exam) => {
    if (exam.status === "Published") {
      const activityDate = exam.date || exam.updated_at;

      if (activityDate) {
        activities.push({
          id: `exam-${exam.id}`,
          title: "Examination result published",
          description: `${exam.name} · ${exam.grade || ""} · ${
            exam.subject || ""
          }`,
          date: activityDate,
          type: "exam",
        });
      }
    }
  });

  // Published notices
  (db.notices || []).forEach((notice) => {
    if (notice.status === "Published" && notice.date) {
      activities.push({
        id: `notice-${notice.id}`,
        title: "New notice published",
        description: notice.title,
        date: notice.date,
        type: "notice",
      });
    }
  });

  return activities
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 6);
}

// --------------------------------------------------
// Reusable components
// --------------------------------------------------

function MetricCard({ label, value, icon: Icon, color }) {
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-5">
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-gray-500">{label}</p>

        <div
          className={`flex h-10 w-10 items-center justify-center rounded-lg ${color}`}
        >
          <Icon size={19} />
        </div>
      </div>

      <h2 className="mt-4 text-2xl font-semibold tracking-tight text-gray-900">
        {value}
      </h2>
    </div>
  );
}

function Card({ title, action, children }) {
  return (
    <section className="min-w-0 rounded-xl border border-gray-200 bg-white p-5">
      <div className="mb-5 flex items-center justify-between gap-3">
        <h3 className="text-base font-semibold text-gray-900">
          {title}
        </h3>

        {action}
      </div>

      {children}
    </section>
  );
}

function AttendanceRing({ percent, statuses, total }) {
  const colors = {
    Present: "#008f38",
    Absent: "#ea6100",
    Leave: "#bfc2c6",
    Late: "#ffd2a9",
    Unmarked: "#e6e6e8",
  };

  let current = 0;

  const segments = statuses.map((item) => {
    const start = current;
    current += total ? (item.value / total) * 100 : 0;

    return `${colors[item.label]} ${start}% ${current}%`;
  });

  return (
    <div className="flex flex-col items-center">
      <div
        className="relative flex h-48 w-48 items-center justify-center rounded-full"
        style={{
          background: total
            ? `conic-gradient(${segments.join(", ")})`
            : "#e6e6e8",
        }}
      >
        <div className="flex h-36 w-36 flex-col items-center justify-center rounded-full bg-white">
          <span className="text-3xl font-semibold text-gray-900">
            {percent.toFixed(1)}%
          </span>

          <span className="mt-1 text-xs text-gray-500">
            Attendance
          </span>
        </div>
      </div>

      <div className="mt-6 grid w-full grid-cols-2 gap-x-5 gap-y-3">
        {statuses.map((item) => (
          <div key={item.label} className="flex items-center gap-2">
            <span
              className="h-2.5 w-2.5 shrink-0 rounded-full"
              style={{ backgroundColor: colors[item.label] }}
            />

            <span className="text-xs text-gray-600">
              {item.label}
            </span>

            <span className="ml-auto text-xs font-semibold text-gray-900">
              {item.value}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function FeeChart({ points, max }) {
  return (
    <div>
      <div className="mb-5 flex flex-wrap gap-5">
        <div className="flex items-center gap-2 text-xs text-gray-500">
          <span className="h-2.5 w-2.5 rounded-sm bg-gray-300" />
          Fees billed
        </div>

        <div className="flex items-center gap-2 text-xs text-gray-500">
          <span className="h-2.5 w-2.5 rounded-sm bg-amber-600" />
          Fees collected
        </div>
      </div>

      <div className="flex h-56 items-end gap-3 border-b border-gray-200 pb-2">
        {points.map((point) => (
          <div
            key={point.label}
            className="flex h-full min-w-0 flex-1 items-end justify-center gap-1"
          >
            <div
              title={`Billed: ${money(point.a)}`}
              className="w-full max-w-5 rounded-t-sm bg-gray-300 transition-all"
              style={{
                height: `${Math.max((point.a / max) * 100, 2)}%`,
              }}
            />

            <div
              title={`Collected: ${money(point.b)}`}
              className="w-full max-w-5 rounded-t-sm bg-amber-600 transition-all"
              style={{
                height: `${Math.max((point.b / max) * 100, 2)}%`,
              }}
            />
          </div>
        ))}
      </div>

      <div className="mt-3 flex justify-between gap-1">
        {points.map((point) => (
          <span
            key={point.label}
            className="min-w-0 flex-1 text-center text-[11px] text-gray-500"
          >
            {point.label}
          </span>
        ))}
      </div>
    </div>
  );
}

function StatusBadge({ status }) {
  const styles = {
    Active: "bg-green-50 text-green-700",
    Inactive: "bg-gray-100 text-gray-600",
    Pending: "bg-amber-50 text-amber-700",
  };

  return (
    <span
      className={`inline-flex rounded-full px-2.5 py-1 text-xs font-medium ${
        styles[status] || "bg-gray-100 text-gray-600"
      }`}
    >
      {status || "Active"}
    </span>
  );
}

// --------------------------------------------------
// Overview page
// --------------------------------------------------

export function Overview({ db, showDialog, commit }) {
  const today = snapshotDate(db.year);
  const active = activeStudents(db);

  const attendees = (name) =>
    active.filter(
      (student) => attendanceFor(db, today, student) === name
    ).length;

  const present = attendees("Present");
  const absent = attendees("Absent");
  const leave = attendees("Leave");
  const late = attendees("Late");

  const percent = active.length
    ? ((present + late) / active.length) * 100
    : 0;

  const bills = sum(db.invoices, ({ amount }) => amount);
  const collected = sum(db.invoices, ({ paid }) => paid);

  const points = yearSummary(db.year, 0).monthlyFees.map(
    ({ month, billed, collected: paid }) => ({
      label: month,
      a: month === "Dec" ? bills : billed,
      b: month === "Dec" ? collected : paid,
    })
  );

  const ceiling = Math.max(
    1000000,
    ...points.map(
      ({ a, b }) =>
        Math.ceil(Math.max(a, b) / 100000) * 100000
    )
  );

  const statuses = [
    { label: "Present", value: present },
    { label: "Absent", value: absent },
    { label: "Leave", value: leave },
    { label: "Late", value: late },
    {
      label: "Unmarked",
      value: Math.max(
        0,
        active.length - present - absent - leave - late
      ),
    },
  ].filter(
    ({ label, value }) =>
      ["Present", "Absent", "Leave"].includes(label) || value
  );

  const recent = [...db.students]
    .sort((a, b) => (b.joined || "").localeCompare(a.joined || ""))
    .slice(0, 5);

  const events = (db.notices || [])
    .filter(
      (notice) =>
        notice.status === "Published" && notice.date >= today
    )
    .sort((a, b) => a.date.localeCompare(b.date))
    .slice(0, 4);

  // New sections
  const academicPerformance = getAcademicPerformance(db);
  const recentActivities = getRecentActivities(db);

  const quickActions = [
    {
      label: "Take attendance",
      id: "attendance",
      icon: CalendarCheck,
    },
    {
      label: "Create invoice",
      id: "fees",
      icon: Coins,
    },
    {
      label: "Enter marks",
      id: "exams",
      icon: BookOpen,
    },
    {
      label: "Publish notice",
      id: "notices",
      icon: FileText,
    },
  ];

  return (
    <div className="space-y-6">

      {/* Page heading */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-gray-900">
            School overview
          </h1>

          <p className="mt-1 text-sm text-gray-500">
            Academic session {db.year} · School operations at a glance.
          </p>
        </div>

        <button
          onClick={() =>
            editSchoolRecord("students", db, showDialog, commit)
          }
          className="inline-flex items-center gap-2 rounded-lg bg-amber-600 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-amber-700"
        >
          <UsersRound size={17} />
          Add student
        </button>
      </div>

      {/* Metrics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <MetricCard
          label="Total students"
          value={number(db.students.length)}
          icon={UsersRound}
          color="bg-amber-50 text-amber-700"
        />

        <MetricCard
          label="Staff members"
          value={number(
            db.staff.filter(({ status }) => status === "Active").length
          )}
          icon={GraduationCap}
          color="bg-purple-50 text-purple-700"
        />

        <MetricCard
          label="Attendance today"
          value={`${percent.toFixed(1)}%`}
          icon={CalendarCheck}
          color="bg-green-50 text-green-700"
        />

        <MetricCard
          label="Fees collected"
          value={money(collected)}
          icon={Coins}
          color="bg-orange-50 text-orange-700"
        />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 gap-5 xl:grid-cols-[1.5fr_1fr]">
        <Card title="Monthly fee collection">
          <FeeChart points={points} max={ceiling} />
        </Card>

        <Card title="Today's attendance">
          <AttendanceRing
            percent={percent}
            statuses={statuses}
            total={active.length}
          />
        </Card>
      </div>

      {/* Recent admissions and events */}
      <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">

        {/* Recent admissions */}
        <Card
          title="Recent admissions"
          action={
            <a
              href="#students"
              className="inline-flex items-center gap-1 text-sm font-medium text-amber-700 hover:text-amber-800"
            >
              View all <ArrowUpRight size={15} />
            </a>
          }
        >
          <div className="overflow-x-auto">
            <table className="w-full min-w-[480px] text-left">
              <thead>
                <tr className="border-b border-gray-100 text-xs text-gray-500">
                  <th className="pb-3 font-medium">Student name</th>
                  <th className="pb-3 font-medium">Class</th>
                  <th className="pb-3 font-medium">Admission date</th>
                  <th className="pb-3 font-medium">Status</th>
                </tr>
              </thead>

              <tbody>
                {recent.map((student) => (
                  <tr
                    key={student.id}
                    className="border-b border-gray-100 last:border-0"
                  >
                    <td className="py-3 pr-3">
                      <span className="font-medium text-gray-800">
                        {student.name}
                      </span>
                    </td>

                    <td className="py-3 pr-3 text-sm text-gray-600">
                      {student.grade}
                    </td>

                    <td className="py-3 pr-3 text-sm text-gray-600">
                      {formatDate(student.joined)}
                    </td>

                    <td className="py-3">
                      <StatusBadge status={student.status} />
                    </td>
                  </tr>
                ))}

                {!recent.length && (
                  <tr>
                    <td
                      colSpan="4"
                      className="py-8 text-center text-sm text-gray-400"
                    >
                      No recent admissions found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </Card>

        {/* Upcoming events */}
        <Card
          title="Upcoming events"
          action={
            <a
              href="#notices"
              className="inline-flex items-center gap-1 text-sm font-medium text-amber-700 hover:text-amber-800"
            >
              View all <ArrowUpRight size={15} />
            </a>
          }
        >
          {events.length ? (
            <div className="divide-y divide-gray-100">
              {events.map((event) => (
                <div
                  key={event.id}
                  className="flex gap-4 py-4 first:pt-0 last:pb-0"
                >
                  <div className="flex h-12 w-12 shrink-0 flex-col items-center justify-center rounded-lg bg-amber-50 text-amber-700">
                    <CalendarDays size={17} />

                    <span className="mt-0.5 text-[10px] font-semibold">
                      {new Date(
                        event.date + "T00:00:00"
                      ).toLocaleDateString("en", {
                        day: "2-digit",
                        month: "short",
                      })}
                    </span>
                  </div>

                  <div className="min-w-0">
                    <h4 className="text-sm font-semibold text-gray-800">
                      {event.title}
                    </h4>

                    <p className="mt-1 text-xs text-gray-500">
                      {event.audience} · {event.body}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="py-8 text-center text-sm text-gray-400">
              No upcoming events.
            </p>
          )}
        </Card>
      </div>

      {/* Academic Performance and Recent Activities */}
      <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">

        {/* Academic Performance */}
        <Card title="Academic performance">
          <div className="mb-5 grid grid-cols-2 gap-3">
            <div className="rounded-lg bg-amber-50 p-4">
              <p className="text-xs font-medium text-amber-700">
                Published examinations
              </p>

              <h3 className="mt-2 text-2xl font-semibold text-gray-900">
                {academicPerformance.length}
              </h3>
            </div>

            <div className="rounded-lg bg-green-50 p-4">
              <p className="text-xs font-medium text-green-700">
                Average performance
              </p>

              <h3 className="mt-2 text-2xl font-semibold text-gray-900">
                {academicPerformance.length
                  ? (
                      academicPerformance.reduce(
                        (total, exam) => total + exam.average,
                        0
                      ) / academicPerformance.length
                    ).toFixed(1) + "%"
                  : "—"}
              </h3>
            </div>
          </div>

          <div className="space-y-5">
            {academicPerformance.length ? (
              academicPerformance.map((exam) => (
                <div key={exam.id}>
                  <div className="mb-2 flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <h4 className="truncate text-sm font-semibold text-gray-800">
                        {exam.name}
                      </h4>

                      <p className="mt-1 text-xs text-gray-500">
                        {exam.grade} · {exam.subject}
                      </p>
                    </div>

                    <div className="shrink-0 text-right">
                      <p className="text-sm font-semibold text-gray-900">
                        {exam.average.toFixed(1)}%
                      </p>

                      <p className="text-xs text-gray-500">
                        Average
                      </p>
                    </div>
                  </div>

                  <div className="h-2 overflow-hidden rounded-full bg-gray-100">
                    <div
                      className="h-full rounded-full bg-amber-600 transition-all"
                      style={{
                        width: `${Math.min(exam.average, 100)}%`,
                      }}
                    />
                  </div>

                  <div className="mt-2 flex items-center justify-between gap-2 text-xs text-gray-500">
                    <span>
                      Pass rate:{" "}
                      <span className="font-medium text-green-700">
                        {exam.passRate.toFixed(1)}%
                      </span>
                    </span>

                    <span>
                      {exam.markedStudents}/{exam.totalStudents} students marked
                    </span>
                  </div>
                </div>
              ))
            ) : (
              <p className="py-8 text-center text-sm text-gray-400">
                No published examination results yet.
              </p>
            )}
          </div>
        </Card>

        {/* Recent Activities */}
        <Card title="Recent activities">
          <div className="space-y-5">
            {recentActivities.length ? (
              recentActivities.map((activity) => {
                const activityStyles = {
                  admission: {
                    icon: UsersRound,
                    color: "bg-amber-50 text-amber-700",
                  },
                  exam: {
                    icon: GraduationCap,
                    color: "bg-green-50 text-green-700",
                  },
                  notice: {
                    icon: FileText,
                    color: "bg-purple-50 text-purple-700",
                  },
                };

                const style = activityStyles[activity.type];
                const Icon = style.icon;

                return (
                  <div key={activity.id} className="flex gap-3">
                    <div
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${style.color}`}
                    >
                      <Icon size={18} />
                    </div>

                    <div className="min-w-0 flex-1">
                      <h4 className="text-sm font-semibold text-gray-800">
                        {activity.title}
                      </h4>

                      <p className="mt-1 truncate text-xs text-gray-500">
                        {activity.description}
                      </p>

                      <p className="mt-1 text-[11px] text-gray-400">
                        {formatDate(activity.date)}
                      </p>
                    </div>
                  </div>
                );
              })
            ) : (
              <p className="py-8 text-center text-sm text-gray-400">
                No recent activities available.
              </p>
            )}
          </div>
        </Card>
      </div>

      {/* Quick actions */}
      <Card title="Quick actions">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {quickActions.map(({ label, id, icon: Icon }) => (
            <a
              key={id}
              href={`#${id}`}
              className="group flex items-center justify-between gap-3 rounded-lg border border-gray-200 px-4 py-4 transition hover:border-amber-300 hover:bg-amber-50/50"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gray-100 text-gray-600 transition group-hover:bg-amber-100 group-hover:text-amber-700">
                  <Icon size={19} />
                </div>

                <span className="text-sm font-medium text-gray-700">
                  {label}
                </span>
              </div>

              <ArrowUpRight
                size={16}
                className="text-gray-400 transition group-hover:text-amber-700"
              />
            </a>
          ))}
        </div>
      </Card>
    </div>
  );
}
