import React, { useState } from "react";
import {
  BookOpen,
  UsersRound,
  CalendarCheck,
  ClipboardList,
  Clock,
  MapPin,
  ChevronRight,
  Bell,
  FileText,
  CalendarDays,
  CheckCircle2,
  CircleAlert,
  GraduationCap,
  ArrowUpRight,
  Plus,
  ClipboardCheck,
} from "lucide-react";

const todayClasses = [
  {
    time: "08:00 - 08:45",
    subject: "Mathematics",
    className: "Grade 10",
    section: "A",
    room: "Room 201",
    status: "Completed",
  },
  {
    time: "09:00 - 09:45",
    subject: "Mathematics",
    className: "Grade 9",
    section: "B",
    room: "Room 105",
    status: "Ongoing",
  },
  {
    time: "10:00 - 10:45",
    subject: "Mathematics",
    className: "Grade 8",
    section: "A",
    room: "Room 103",
    status: "Upcoming",
  },
  {
    time: "11:15 - 12:00",
    subject: "Mathematics",
    className: "Grade 10",
    section: "B",
    room: "Room 202",
    status: "Upcoming",
  },
];

const initialAttendance = [
  {
    className: "Grade 10",
    section: "A",
    total: 35,
    present: 33,
    absent: 2,
  },
  {
    className: "Grade 9",
    section: "B",
    total: 32,
    present: 30,
    absent: 2,
  },
  {
    className: "Grade 8",
    section: "A",
    total: 30,
    present: 28,
    absent: 2,
  },
];

const assignments = [
  {
    title: "Algebra Exercise",
    className: "Grade 10 - A",
    dueDate: "Dec 24, 2026",
    submitted: 28,
    total: 35,
    status: "Review Pending",
  },
  {
    title: "Geometry Worksheet",
    className: "Grade 9 - B",
    dueDate: "Dec 25, 2026",
    submitted: 32,
    total: 32,
    status: "Completed",
  },
  {
    title: "Fractions Practice",
    className: "Grade 8 - A",
    dueDate: "Dec 26, 2026",
    submitted: 18,
    total: 30,
    status: "In Progress",
  },
];

const announcements = [
  {
    title: "Staff Meeting",
    description:
      "All teachers are requested to attend the monthly staff meeting.",
    date: "Dec 24, 2026",
    type: "Meeting",
  },
  {
    title: "Winter Examination",
    description:
      "Submit your examination question papers to the academic department.",
    date: "Dec 26, 2026",
    type: "Academic",
  },
  {
    title: "Holiday Notice",
    description:
      "The school will remain closed on the upcoming public holiday.",
    date: "Dec 28, 2026",
    type: "Notice",
  },
];

function MetricCard({ title, value, subtitle, icon: Icon }) {
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-5">
      <div className="flex items-center justify-between">
        <p className="text-sm text-gray-500">{title}</p>
        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gray-100 text-gray-600">
          <Icon size={18} />
        </div>
      </div>

      <p className="mt-4 text-2xl font-semibold text-gray-900">{value}</p>
      <p className="mt-1 text-xs text-gray-500">{subtitle}</p>
    </div>
  );
}

function SectionHeader({ title, subtitle, action }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3">
      <div>
        <h2 className="font-semibold text-gray-900">{title}</h2>
        {subtitle && <p className="mt-1 text-xs text-gray-500">{subtitle}</p>}
      </div>

      {action}
    </div>
  );
}

export default function Dashboard() {
  const [attendance, setAttendance] = useState(initialAttendance);

  const markAttendance = (index) => {
    setAttendance((previous) =>
      previous.map((item, i) => {
        if (i !== index) return item;

        const newPresent = Math.min(item.total, item.present + 1);

        return {
          ...item,
          present: newPresent,
          absent: item.total - newPresent,
        };
      }),
    );
  };

  const totalStudents = attendance.reduce((sum, item) => sum + item.total, 0);

  const totalPresent = attendance.reduce((sum, item) => sum + item.present, 0);

  const totalAbsent = totalStudents - totalPresent;

  const attendancePercentage = totalStudents
    ? Math.round((totalPresent / totalStudents) * 100)
    : 0;

  return (
    <div className="space-y-6">
      {/* Welcome Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-sm text-gray-500">Tuesday, December 23, 2026</p>
          <h1 className="mt-1 text-xl font-semibold text-gray-900">
            Good Morning, Mr. Sharma
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            Here's what's happening with your classes today.
          </p>
        </div>
      </div>

      {/* Metrics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <MetricCard
          title="My Students"
          value="97"
          subtitle="Across 3 assigned classes"
          icon={UsersRound}
        />
        <MetricCard
          title="Today's Classes"
          value="4"
          subtitle="1 completed · 3 remaining"
          icon={BookOpen}
        />
        <MetricCard
          title="Attendance Today"
          value={`${attendancePercentage}%`}
          subtitle={`${totalPresent} present · ${totalAbsent} absent`}
          icon={CalendarCheck}
        />
        <MetricCard
          title="Pending Reviews"
          value="17"
          subtitle="Assignments awaiting evaluation"
          icon={ClipboardList}
        />
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        {/* Today's Schedule */}
        <div className="space-y-4 xl:col-span-2">
          <div className="rounded-xl border border-gray-200 bg-white p-5">
            <SectionHeader
              title="Today's Schedule"
              subtitle="Your teaching schedule for today"
              action={
                <button className="flex items-center gap-1 text-xs font-medium text-gray-600 hover:text-gray-900">
                  Full timetable <ChevronRight size={15} />
                </button>
              }
            />

            <div className="mt-5 space-y-3">
              {todayClasses.map((item, index) => (
                <div
                  key={index}
                  className="flex flex-col gap-3 rounded-lg border border-gray-100 p-4 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="flex items-start gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-gray-100 text-gray-600">
                      <BookOpen size={19} />
                    </div>

                    <div>
                      <h3 className="text-sm font-semibold text-gray-900">
                        {item.subject}
                      </h3>
                      <p className="mt-1 text-xs text-gray-500">
                        {item.className} - Section {item.section}
                      </p>

                      <div className="mt-2 flex flex-wrap items-center gap-3 text-xs text-gray-400">
                        <span className="flex items-center gap-1">
                          <Clock size={13} />
                          {item.time}
                        </span>
                        <span className="flex items-center gap-1">
                          <MapPin size={13} />
                          {item.room}
                        </span>
                      </div>
                    </div>
                  </div>

                  <span
                    className={`w-fit rounded-full px-3 py-1 text-xs font-medium ${
                      item.status === "Completed"
                        ? "bg-emerald-50 text-emerald-700"
                        : item.status === "Ongoing"
                          ? "bg-amber-50 text-amber-700"
                          : "bg-gray-100 text-gray-600"
                    }`}
                  >
                    {item.status}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Attendance */}
          <div className="rounded-xl border border-gray-200 bg-white p-5">
            <SectionHeader
              title="Class Attendance"
              subtitle="Attendance overview for your assigned classes"
              action={
                <button className="flex items-center gap-1 text-xs font-medium text-gray-600 hover:text-gray-900">
                  View attendance <ChevronRight size={15} />
                </button>
              }
            />

            <div className="mt-5 overflow-x-auto">
              <table className="w-full whitespace-nowrap text-left text-sm">
                <thead className="bg-gray-50 text-xs uppercase tracking-wide text-gray-500">
                  <tr>
                    <th className="px-4 py-3">Class</th>
                    <th className="px-4 py-3">Total</th>
                    <th className="px-4 py-3">Present</th>
                    <th className="px-4 py-3">Absent</th>
                    <th className="px-4 py-3">Action</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-gray-100">
                  {attendance.map((item, index) => (
                    <tr key={index} className="hover:bg-gray-50">
                      <td className="px-4 py-4 font-medium text-gray-900">
                        {item.className} - {item.section}
                      </td>
                      <td className="px-4 py-4 text-gray-600">{item.total}</td>
                      <td className="px-4 py-4 text-emerald-700">
                        {item.present}
                      </td>
                      <td className="px-4 py-4 text-rose-600">{item.absent}</td>
                      <td className="px-4 py-4">
                        <button
                          onClick={() => markAttendance(index)}
                          disabled={item.absent === 0}
                          className="text-xs font-medium text-gray-700 hover:text-gray-950 disabled:cursor-not-allowed disabled:text-gray-300"
                        >
                          Mark present
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Right Column */}
        <div className="space-y-6">
          {/* Attendance Summary */}
          <div className="rounded-xl border border-gray-200 bg-white p-5">
            <SectionHeader
              title="Attendance Summary"
              subtitle="Today's overall class attendance"
            />

            <div className="mt-5 flex items-center gap-5">
              <div
                className="relative flex h-28 w-28 shrink-0 items-center justify-center rounded-full"
                style={{
                  background: `conic-gradient(#16a34a ${attendancePercentage}%, #e5e7eb 0)`,
                }}
              >
                <div className="flex h-20 w-20 items-center justify-center rounded-full bg-white">
                  <span className="text-xl font-semibold text-gray-900">
                    {attendancePercentage}%
                  </span>
                </div>
              </div>

              <div className="space-y-3">
                <div>
                  <p className="text-xs text-gray-500">Present</p>
                  <p className="text-lg font-semibold text-emerald-700">
                    {totalPresent}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-gray-500">Absent</p>
                  <p className="text-lg font-semibold text-rose-600">
                    {totalAbsent}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="rounded-xl border border-gray-200 bg-white p-5">
            <SectionHeader
              title="Quick Actions"
              subtitle="Frequently used teacher tools"
            />

            <div className="mt-4 space-y-2">
              {[
                {
                  title: "Take Attendance",
                  icon: ClipboardCheck,
                },
                {
                  title: "Create Assignment",
                  icon: Plus,
                },
                {
                  title: "Upload Study Material",
                  icon: FileText,
                },
                {
                  title: "View Timetable",
                  icon: CalendarDays,
                },
              ].map((action) => (
                <button
                  key={action.title}
                  className="flex w-full items-center justify-between rounded-lg border border-gray-100 px-3 py-3 text-left transition hover:bg-gray-50"
                >
                  <span className="flex items-center gap-3 text-sm font-medium text-gray-700">
                    <action.icon size={17} className="text-gray-500" />
                    {action.title}
                  </span>
                  <ChevronRight size={16} className="text-gray-400" />
                </button>
              ))}
            </div>
          </div>

          {/* Upcoming Events */}
          <div className="rounded-xl border border-gray-200 bg-white p-5">
            <SectionHeader
              title="Upcoming Events"
              subtitle="Important school dates"
            />

            <div className="mt-4 space-y-4">
              {[
                {
                  day: "24",
                  month: "DEC",
                  title: "Staff Meeting",
                  time: "10:00 AM",
                },
                {
                  day: "26",
                  month: "DEC",
                  title: "Exam Paper Submission",
                  time: "Before 3:00 PM",
                },
                {
                  day: "28",
                  month: "DEC",
                  title: "School Holiday",
                  time: "All Day",
                },
              ].map((event) => (
                <div key={event.title} className="flex items-center gap-3">
                  <div className="flex h-12 w-12 shrink-0 flex-col items-center justify-center rounded-lg bg-gray-100">
                    <span className="text-base font-semibold text-gray-900">
                      {event.day}
                    </span>
                    <span className="text-[10px] font-medium text-gray-500">
                      {event.month}
                    </span>
                  </div>

                  <div>
                    <p className="text-sm font-medium text-gray-900">
                      {event.title}
                    </p>
                    <p className="mt-1 text-xs text-gray-500">{event.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Assignments */}
      <div className="rounded-xl border border-gray-200 bg-white p-5">
        <SectionHeader
          title="Assignments & Homework"
          subtitle="Track submissions and review student work"
          action={
            <button className="flex items-center gap-1 text-xs font-medium text-gray-600 hover:text-gray-900">
              All assignments <ChevronRight size={15} />
            </button>
          }
        />

        <div className="mt-5 overflow-x-auto">
          <table className="w-full whitespace-nowrap text-left text-sm">
            <thead className="bg-gray-50 text-xs uppercase tracking-wide text-gray-500">
              <tr>
                <th className="px-4 py-3">Assignment</th>
                <th className="px-4 py-3">Class</th>
                <th className="px-4 py-3">Due Date</th>
                <th className="px-4 py-3">Submissions</th>
                <th className="px-4 py-3">Status</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">
              {assignments.map((item) => (
                <tr key={item.title} className="hover:bg-gray-50">
                  <td className="px-4 py-4 font-medium text-gray-900">
                    {item.title}
                  </td>
                  <td className="px-4 py-4 text-gray-600">{item.className}</td>
                  <td className="px-4 py-4 text-gray-600">{item.dueDate}</td>
                  <td className="px-4 py-4">
                    <div className="flex items-center gap-2">
                      <span className="text-gray-700">
                        {item.submitted}/{item.total}
                      </span>
                      <div className="h-1.5 w-16 overflow-hidden rounded-full bg-gray-100">
                        <div
                          className="h-full rounded-full bg-gray-700"
                          style={{
                            width: `${(item.submitted / item.total) * 100}%`,
                          }}
                        />
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-4">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-medium ${
                        item.status === "Completed"
                          ? "bg-emerald-50 text-emerald-700"
                          : item.status === "Review Pending"
                            ? "bg-amber-50 text-amber-700"
                            : "bg-gray-100 text-gray-600"
                      }`}
                    >
                      {item.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Announcements */}
      <div className="rounded-xl border border-gray-200 bg-white p-5">
        <SectionHeader
          title="School Announcements"
          subtitle="Latest updates from the school administration"
          action={
            <button className="flex items-center gap-1 text-xs font-medium text-gray-600 hover:text-gray-900">
              View all <ChevronRight size={15} />
            </button>
          }
        />

        <div className="mt-5 grid grid-cols-1 gap-3 lg:grid-cols-3">
          {announcements.map((item) => (
            <div
              key={item.title}
              className="rounded-lg border border-gray-100 p-4 transition hover:border-gray-300"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="rounded-full bg-gray-100 px-2.5 py-1 text-[11px] font-medium text-gray-600">
                  {item.type}
                </span>
                <span className="text-xs text-gray-400">{item.date}</span>
              </div>

              <h3 className="mt-3 text-sm font-semibold text-gray-900">
                {item.title}
              </h3>

              <p className="mt-2 text-xs leading-5 text-gray-500">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
