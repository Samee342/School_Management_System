import React from "react";
import {
  BookOpen,
  Users,
  CalendarDays,
  ClipboardCheck,
  Clock3,
  FileText,
  Bell,
  MapPin,
  GraduationCap,
  TrendingUp,
  ArrowUpRight,
  CheckCircle2,
  CalendarCheck,
  ClipboardList,
  ChevronRight,
  AlertCircle,
} from "lucide-react";

const Dashboard = () => {
  const teacher = {
    name: "Ramesh Shrestha",
    subject: "Mathematics",
    employeeId: "TCH-1024",
  };

  const stats = [
    {
      title: "Total Students",
      value: "184",
      change: "+12",
      description: "Compared to last term",
      icon: Users,
      positive: true,
    },
    {
      title: "My Classes",
      value: "06",
      change: "4 Today",
      description: "Assigned classes",
      icon: BookOpen,
    },
    {
      title: "Attendance",
      value: "92%",
      change: "+4.5%",
      description: "Compared to last week",
      icon: ClipboardCheck,
      positive: true,
    },
    {
      title: "Pending Reviews",
      value: "12",
      change: "Needs attention",
      description: "Assignments to review",
      icon: FileText,
    },
  ];

  const weeklyAttendance = [
    { day: "Mon", value: 88 },
    { day: "Tue", value: 94 },
    { day: "Wed", value: 82 },
    { day: "Thu", value: 96 },
    { day: "Fri", value: 91 },
    { day: "Sat", value: 85 },
  ];

  const performance = [
    { grade: "Grade 6", value: 78 },
    { grade: "Grade 7", value: 85 },
    { grade: "Grade 8", value: 92 },
    { grade: "Grade 9", value: 74 },
    { grade: "Grade 10", value: 88 },
  ];

  const todayClasses = [
    {
      time: "09:00 - 09:45 AM",
      subject: "Mathematics",
      className: "Grade 8 - A",
      room: "Room 204",
      status: "Completed",
    },
    {
      time: "10:00 - 10:45 AM",
      subject: "Mathematics",
      className: "Grade 9 - B",
      room: "Room 105",
      status: "Ongoing",
    },
    {
      time: "11:15 - 12:00 PM",
      subject: "Mathematics",
      className: "Grade 7 - A",
      room: "Room 202",
      status: "Upcoming",
    },
    {
      time: "01:00 - 01:45 PM",
      subject: "Mathematics",
      className: "Grade 10 - A",
      room: "Room 301",
      status: "Upcoming",
    },
  ];

  const pendingTasks = [
    {
      title: "Grade 8 - Algebra Worksheet",
      detail: "8 student submissions",
      due: "Today",
      type: "Assignment",
    },
    {
      title: "Grade 9 - Chapter 5 Homework",
      detail: "4 student submissions",
      due: "Tomorrow",
      type: "Homework",
    },
    {
      title: "Grade 7 - Mathematics Quiz",
      detail: "32 students",
      due: "Dec 29",
      type: "Marks Entry",
    },
  ];

  const announcements = [
    {
      title: "Monthly Staff Meeting",
      description:
        "All teachers are requested to attend the monthly staff meeting.",
      date: "Today",
      type: "Meeting",
    },
    {
      title: "Winter Examination Schedule",
      description:
        "The examination timetable has been published. Please review it.",
      date: "Dec 25",
      type: "Academic",
    },
    {
      title: "Submit Student Progress Reports",
      description: "Submit the progress reports for your assigned classes.",
      date: "Dec 24",
      type: "Reminder",
    },
  ];

  const upcomingEvents = [
    {
      day: "29",
      month: "DEC",
      title: "Mathematics Department Meeting",
      time: "02:00 PM",
    },
    {
      day: "31",
      month: "DEC",
      title: "Assignment Submission Deadline",
      time: "04:00 PM",
    },
    {
      day: "04",
      month: "JAN",
      title: "New Academic Session",
      time: "09:00 AM",
    },
  ];

  const date = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  const averageAttendance = (
    weeklyAttendance.reduce((sum, item) => sum + item.value, 0) /
    weeklyAttendance.length
  ).toFixed(1);

  const SectionHeading = ({ title, subtitle, action }) => (
    <div className="mb-5 flex items-center justify-between gap-3">
      <div>
        <h2 className="text-[16px] font-bold text-gray-800">{title}</h2>
        <p className="mt-1 text-xs text-gray-400">{subtitle}</p>
      </div>
      {action}
    </div>
  );

  const Card = ({ children, className = "" }) => (
    <section
      className={`min-w-0 rounded-xl border border-gray-200 bg-white p-5 ${className}`}
    >
      {children}
    </section>
  );

  return (
    <div className="w-full space-y-5 pb-8">
      {/* Welcome Section */}
      <section className="relative overflow-hidden rounded-xl bg-gradient-to-r from-orange-50 via-orange-100 to-orange-200 px-6 py-7 sm:px-8">
        <div className="relative z-10 flex items-center justify-between gap-5">
          <div className="max-w-2xl">
            <div className="mb-3 flex items-center gap-2 text-[11px] font-bold tracking-[1.5px] text-orange-700">
              <GraduationCap size={17} />
              TEACHER DASHBOARD
            </div>

            <h1 className="text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">
              Good morning, {teacher.name.split(" ")[0]}!
            </h1>

            <p className="mt-2 max-w-lg text-sm leading-6 text-gray-600">
              Welcome back. Here's an overview of your teaching activities and
              what needs your attention today.
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-gray-600">
              <span className="flex items-center gap-2">
                <CalendarDays size={15} className="text-orange-600" />
                {date}
              </span>

              <span className="flex items-center gap-2">
                <BookOpen size={15} className="text-orange-600" />
                {teacher.subject} Teacher
              </span>
            </div>
          </div>

          <div className="relative hidden h-36 w-36 shrink-0 items-center justify-center rounded-full bg-orange-200/70 text-orange-700 md:flex">
            <GraduationCap size={76} strokeWidth={1.3} />

            <div className="absolute -right-2 bottom-1 flex h-11 w-11 items-center justify-center rounded-xl bg-white text-orange-600 shadow-sm">
              <BookOpen size={22} />
            </div>

            <div className="absolute -left-2 top-1 flex h-9 w-9 items-center justify-center rounded-full bg-white text-green-600 shadow-sm">
              <CheckCircle2 size={19} />
            </div>
          </div>
        </div>

        <div className="pointer-events-none absolute -right-12 -top-20 h-64 w-64 rounded-full border-[35px] border-white/20" />
      </section>

      {/* Statistics */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div
              key={stat.title}
              className="rounded-xl border border-gray-200 bg-white p-5 transition-colors hover:border-orange-200"
            >
              <div className="flex items-center justify-between">
                <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-orange-50 text-orange-600">
                  <Icon size={21} />
                </div>

                <ArrowUpRight size={18} className="text-gray-300" />
              </div>

              <h3 className="mt-4 text-2xl font-bold text-gray-900">
                {stat.value}
              </h3>

              <p className="mt-1 text-sm font-semibold text-gray-700">
                {stat.title}
              </p>

              <div className="mt-3 flex flex-wrap items-center gap-2">
                {stat.positive ? (
                  <span className="flex items-center gap-1 text-[11px] font-bold text-green-600">
                    <TrendingUp size={13} />
                    {stat.change}
                  </span>
                ) : (
                  <span className="text-[11px] font-bold text-orange-600">
                    {stat.change}
                  </span>
                )}

                <span className="text-[10px] text-gray-400">
                  {stat.description}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 gap-4 xl:grid-cols-12">
        {/* Weekly Attendance */}
        <Card className="xl:col-span-8">
          <SectionHeading
            title="Weekly Attendance"
            subtitle="Student attendance across your classes"
            action={
              <span className="whitespace-nowrap rounded-md bg-orange-50 px-3 py-2 text-[11px] font-semibold text-orange-700">
                This Week
              </span>
            }
          />

          <div className="flex h-56 gap-3">
            <div className="flex flex-col justify-between pb-7 pt-1 text-[10px] text-gray-400">
              <span>100%</span>
              <span>75%</span>
              <span>50%</span>
              <span>25%</span>
              <span>0%</span>
            </div>

            <div className="relative flex min-w-0 flex-1">
              <div className="absolute inset-0 flex flex-col justify-between pb-7">
                {[0, 1, 2, 3, 4].map((line) => (
                  <div
                    key={line}
                    className="w-full border-t border-dashed border-gray-200"
                  />
                ))}
              </div>

              <div className="relative z-10 flex w-full items-end justify-around gap-2 pb-7">
                {weeklyAttendance.map((item) => (
                  <div
                    key={item.day}
                    className="flex h-full flex-1 flex-col items-center justify-end"
                  >
                    <span className="mb-2 text-[10px] font-bold text-orange-700">
                      {item.value}%
                    </span>

                    <div
                      className="w-full max-w-10 rounded-t-md bg-gradient-to-t from-orange-600 to-orange-400 transition-all hover:from-orange-700 hover:to-orange-500"
                      style={{ height: `${item.value}%` }}
                    />

                    <span className="absolute mt-[220px] text-[10px] text-gray-500">
                      {item.day}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-3 flex flex-wrap items-center justify-between gap-3 border-t border-gray-100 pt-4">
            <span className="flex items-center gap-2 text-[11px] text-gray-500">
              <span className="h-2.5 w-2.5 rounded-sm bg-orange-500" />
              Average student attendance
            </span>

            <strong className="text-sm font-bold text-orange-700">
              {averageAttendance}% Average
            </strong>
          </div>
        </Card>

        {/* Class Performance */}
        <Card className="xl:col-span-4">
          <SectionHeading
            title="Class Performance"
            subtitle="Average student scores"
            action={<TrendingUp size={19} className="text-orange-500" />}
          />

          <div className="space-y-5">
            {performance.map((item) => (
              <div key={item.grade}>
                <div className="mb-2 flex items-center justify-between">
                  <span className="text-xs font-medium text-gray-600">
                    {item.grade}
                  </span>

                  <span className="text-xs font-bold text-gray-800">
                    {item.value}%
                  </span>
                </div>

                <div className="h-2 w-full overflow-hidden rounded-full bg-gray-100">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-orange-300 to-orange-600"
                    style={{ width: `${item.value}%` }}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 flex items-center justify-between border-t border-gray-100 pt-4">
            <div>
              <h3 className="text-2xl font-bold text-orange-600">
                {(
                  performance.reduce((sum, item) => sum + item.value, 0) /
                  performance.length
                ).toFixed(1)}
                %
              </h3>
              <p className="mt-1 text-[10px] text-gray-400">
                Overall class average
              </p>
            </div>

            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-green-50 text-green-600">
              <TrendingUp size={20} />
            </div>
          </div>
        </Card>
      </div>

      {/* Timetable and Attendance */}
      <div className="grid grid-cols-1 gap-4 xl:grid-cols-12">
        {/* Today's Timetable */}
        <Card className="xl:col-span-8">
          <SectionHeading
            title="Today's Timetable"
            subtitle="Your scheduled teaching sessions"
            action={
              <span className="rounded-md bg-orange-50 px-3 py-2 text-[11px] font-semibold text-orange-700">
                4 Classes
              </span>
            }
          />

          <div className="overflow-x-auto">
            <table className="w-full min-w-[650px] text-left">
              <thead>
                <tr className="border-y border-gray-100 bg-gray-50 text-[10px] font-bold tracking-wide text-gray-400">
                  <th className="px-3 py-3">TIME</th>
                  <th className="px-3 py-3">SUBJECT</th>
                  <th className="px-3 py-3">CLASS</th>
                  <th className="px-3 py-3">ROOM</th>
                  <th className="px-3 py-3">STATUS</th>
                </tr>
              </thead>

              <tbody>
                {todayClasses.map((item, index) => (
                  <tr
                    key={index}
                    className="border-b border-gray-100 last:border-0 hover:bg-orange-50/40"
                  >
                    <td className="whitespace-nowrap px-3 py-4 text-[11px] text-gray-500">
                      <span className="flex items-center gap-2">
                        <Clock3 size={14} className="text-gray-400" />
                        {item.time}
                      </span>
                    </td>

                    <td className="px-3 py-4 text-xs font-semibold text-gray-700">
                      {item.subject}
                    </td>

                    <td className="px-3 py-4 text-xs text-gray-600">
                      {item.className}
                    </td>

                    <td className="px-3 py-4 text-xs text-gray-500">
                      <span className="flex items-center gap-1">
                        <MapPin size={13} />
                        {item.room}
                      </span>
                    </td>

                    <td className="px-3 py-4">
                      <span
                        className={`whitespace-nowrap rounded-md px-2 py-1.5 text-[10px] font-semibold ${
                          item.status === "Completed"
                            ? "bg-green-50 text-green-700"
                            : item.status === "Ongoing"
                              ? "bg-orange-50 text-orange-700"
                              : "bg-blue-50 text-blue-700"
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
        </Card>

        {/* Attendance Donut */}
        <Card className="xl:col-span-4">
          <SectionHeading
            title="Today's Attendance"
            subtitle="Student attendance summary"
            action={<CalendarCheck size={19} className="text-orange-500" />}
          />

          <div className="flex justify-center py-2">
            <div
              className="flex h-40 w-40 items-center justify-center rounded-full"
              style={{
                background: "conic-gradient(#e87518 0% 92%, #f1e8df 92% 100%)",
              }}
            >
              <div className="flex h-[122px] w-[122px] flex-col items-center justify-center rounded-full bg-white">
                <strong className="text-3xl font-bold text-gray-900">
                  92%
                </strong>
                <span className="mt-1 text-[11px] text-gray-400">Present</span>
              </div>
            </div>
          </div>

          <div className="mt-5 space-y-3">
            <div className="flex items-center gap-2 text-xs text-gray-500">
              <span className="h-2.5 w-2.5 rounded-full bg-orange-500" />
              Present
              <strong className="ml-auto text-gray-800">169</strong>
            </div>

            <div className="flex items-center gap-2 text-xs text-gray-500">
              <span className="h-2.5 w-2.5 rounded-full bg-gray-200" />
              Absent
              <strong className="ml-auto text-gray-800">15</strong>
            </div>

            <div className="flex justify-between border-t border-gray-100 pt-3 text-xs">
              <span className="text-gray-500">Total Students</span>
              <strong className="text-gray-800">184</strong>
            </div>
          </div>
        </Card>
      </div>

      {/* Tasks and Events */}
      <div className="grid grid-cols-1 gap-4 xl:grid-cols-12">
        {/* Pending Tasks */}
        <Card className="xl:col-span-7">
          <SectionHeading
            title="Pending Tasks"
            subtitle="Assignments and academic activities"
            action={
              <span className="rounded-md bg-orange-50 px-3 py-2 text-[10px] font-bold text-orange-700">
                12 Pending
              </span>
            }
          />

          <div className="space-y-4">
            {pendingTasks.map((task, index) => (
              <div
                key={index}
                className="flex items-center gap-3 border-b border-gray-100 pb-4 last:border-0 last:pb-0"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-orange-50 text-orange-600">
                  <ClipboardList size={19} />
                </div>

                <div className="min-w-0 flex-1">
                  <h3 className="truncate text-xs font-semibold text-gray-800">
                    {task.title}
                  </h3>

                  <p className="mt-1 text-[10px] text-gray-400">
                    {task.type} · {task.detail}
                  </p>
                </div>

                <div className="shrink-0 text-right">
                  <span className="block text-[9px] text-gray-400">
                    Due date
                  </span>
                  <strong className="mt-1 block text-[11px] text-orange-700">
                    {task.due}
                  </strong>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Upcoming Events */}
        <Card className="xl:col-span-5">
          <SectionHeading
            title="Upcoming Events"
            subtitle="Important school activities"
            action={<CalendarDays size={19} className="text-orange-500" />}
          />

          <div className="space-y-4">
            {upcomingEvents.map((event, index) => (
              <div key={index} className="flex items-center gap-3">
                <div className="flex h-12 w-12 shrink-0 flex-col items-center justify-center rounded-lg bg-orange-50">
                  <strong className="text-base leading-none text-orange-700">
                    {event.day}
                  </strong>
                  <span className="mt-1 text-[9px] font-bold text-orange-500">
                    {event.month}
                  </span>
                </div>

                <div className="min-w-0 flex-1">
                  <h3 className="text-xs font-semibold text-gray-800">
                    {event.title}
                  </h3>

                  <span className="mt-1 flex items-center gap-1 text-[10px] text-gray-400">
                    <Clock3 size={12} />
                    {event.time}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Announcements */}
      <Card>
        <SectionHeading
          title="School Announcements"
          subtitle="Latest updates from school administration"
          action={<Bell size={19} className="text-orange-500" />}
        />

        <div className="grid grid-cols-1 gap-3 lg:grid-cols-3">
          {announcements.map((item, index) => (
            <div
              key={index}
              className="rounded-lg border border-orange-100 border-l-[3px] border-l-orange-500 bg-orange-50/40 p-4"
            >
              <div className="mb-3 flex items-center justify-between gap-2">
                <span className="rounded bg-orange-100 px-2 py-1 text-[9px] font-bold text-orange-700">
                  {item.type}
                </span>

                <span className="text-[10px] text-gray-400">{item.date}</span>
              </div>

              <h3 className="text-xs font-bold text-gray-800">{item.title}</h3>

              <p className="mt-2 text-[11px] leading-5 text-gray-500">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </Card>

      {/* Teacher Information */}
      <div className="flex flex-col justify-between gap-4 rounded-xl border border-gray-200 bg-white px-5 py-4 sm:flex-row sm:items-center">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-full bg-orange-100 text-sm font-bold text-orange-700">
            {teacher.name
              .split(" ")
              .map((part) => part[0])
              .join("")}
          </div>

          <div>
            <h3 className="text-sm font-bold text-gray-800">{teacher.name}</h3>
            <p className="mt-1 text-[10px] text-gray-400">
              {teacher.subject} Teacher · {teacher.employeeId}
            </p>
          </div>
        </div>

        <span className="text-xs text-gray-400">Academic Year 2026 - 2027</span>
      </div>
    </div>
  );
};

export default Dashboard;
