
import { useMemo, useState } from "react";
import {useOutletContext} from 'react-router-dom'
import {
  CalendarCheck,
  CheckCircle2,
  XCircle,
  Clock,
  CalendarDays,
  ClipboardCheck,
  TrendingUp,
} from "lucide-react";

const statusStyles = {
  Present: "bg-emerald-50 text-emerald-700",
  Absent: "bg-rose-50 text-rose-700",
  Leave: "bg-amber-50 text-amber-700",
  Late: "bg-blue-50 text-blue-700",
};

const StudentAttendance = ({ db }) => {
  const { selectedChildId } = useOutletContext();

  const student = db?.students?.find(
    (item) => item.id === selectedChildId
  );

  const [selectedMonth, setSelectedMonth] = useState("all");

  if (!student) {
    return (
      <div className="rounded-xl border bg-white p-8 text-center">
        Student record not found.
      </div>
    );
  }

  // Extract this student's attendance records
  const records = useMemo(() => {
    return Object.entries(db.attendance || {})
      .map(([date, students]) => ({
        date,
        status: students?.[student.id],
      }))
      .filter((item) =>
        ["Present", "Absent", "Leave", "Late"].includes(item.status)
      )
      .sort((a, b) => b.date.localeCompare(a.date));
  }, [db.attendance, student.id]);

  const totalDays = records.length;

  const countStatus = (status) =>
    records.filter((item) => item.status === status).length;

  const present = countStatus("Present");
  const absent = countStatus("Absent");
  const leave = countStatus("Leave");
  const late = countStatus("Late");

  const attendancePercentage = totalDays
    ? Math.round(((present + late) / totalDays) * 100)
    : 0;

  // Available months
  const months = [
    ...new Set(records.map((item) => item.date.slice(0, 7))),
  ].sort((a, b) => b.localeCompare(a));

  const filteredRecords =
    selectedMonth === "all"
      ? records
      : records.filter((item) =>
          item.date.startsWith(selectedMonth)
        );

  const formatDate = (date) =>
    new Date(date + "T00:00:00").toLocaleDateString("en-US", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });

  const formatMonth = (month) =>
    new Date(month + "-01T00:00:00").toLocaleDateString("en-US", {
      month: "long",
      year: "numeric",
    });

  const StatCard = ({ title, value, subtitle, icon: Icon, color }) => (
    <div className="rounded-xl border border-slate-200 bg-white p-5">
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-slate-500">{title}</p>
        <div className={`rounded-lg p-2 ${color}`}>
          <Icon size={20} />
        </div>
      </div>
      <h2 className="mt-4 text-2xl font-bold text-slate-800">
        {value}
      </h2>
      <p className="mt-1 text-xs text-slate-500">{subtitle}</p>
    </div>
  );

  return (
    <div className="space-y-6">

      {/* Page heading */}
      <div>
        <p className="text-sm text-slate-500">
          Student Portal / Attendance
        </p>
        <h1 className="mt-2 text-2xl font-bold text-slate-800">
          My Attendance
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          Track your attendance and review your daily records.
        </p>
      </div>

      {/* Student information */}
      <section className="flex flex-col justify-between gap-4 rounded-xl bg-amber-700 p-6 text-white sm:flex-row sm:items-center">
        <div>
          <p className="text-sm text-slate-300">Student</p>
          <h2 className="mt-1 text-xl font-semibold">
            {student.name}
          </h2>
          <p className="mt-1 text-sm text-slate-300">
            {student.grade} · Section {student.section} · Roll No. {student.roll}
          </p>
        </div>

        <div>
          <p className="text-sm text-slate-300">Overall Attendance</p>
          <p className="mt-1 text-3xl font-bold">
            {totalDays ? `${attendancePercentage}%` : "N/A"}
          </p>
        </div>
      </section>

      {/* Summary cards */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Present"
          value={present}
          subtitle="Days attended"
          icon={CheckCircle2}
          color="bg-emerald-50 text-emerald-600"
        />

        <StatCard
          title="Absent"
          value={absent}
          subtitle="Days absent"
          icon={XCircle}
          color="bg-rose-50 text-rose-600"
        />

        <StatCard
          title="Leave"
          value={leave}
          subtitle="Approved leave records"
          icon={CalendarCheck}
          color="bg-amber-50 text-amber-600"
        />

        <StatCard
          title="Late"
          value={late}
          subtitle="Late arrivals"
          icon={Clock}
          color="bg-blue-50 text-blue-600"
        />
      </section>

      {/* Attendance progress */}
      <section className="rounded-xl border border-slate-200 bg-white p-6">
        <div className="flex items-center gap-3">
          <div className="rounded-lg bg-indigo-50 p-2 text-indigo-600">
            <TrendingUp size={21} />
          </div>
          <div>
            <h2 className="font-semibold text-slate-800">
              Attendance Performance
            </h2>
            <p className="text-xs text-slate-500">
              Present and late days compared with total recorded days
            </p>
          </div>
        </div>

        {totalDays > 0 ? (
          <div className="mt-6">
            <div className="mb-2 flex justify-between">
              <span className="text-sm text-slate-600">
                Attendance rate
              </span>
              <span className="font-semibold text-slate-800">
                {attendancePercentage}%
              </span>
            </div>

            <div className="h-3 overflow-hidden rounded-full bg-slate-100">
              <div
                className="h-full rounded-full bg-emerald-500 transition-all"
                style={{ width: `${attendancePercentage}%` }}
              />
            </div>

            <div className="mt-4 flex flex-wrap gap-5 text-xs text-slate-500">
              <span>Present: {present}</span>
              <span>Late: {late}</span>
              <span>Absent: {absent}</span>
              <span>Leave: {leave}</span>
            </div>
          </div>
        ) : (
          <div className="py-10 text-center">
            <ClipboardCheck
              size={36}
              className="mx-auto text-slate-300"
            />
            <p className="mt-3 font-medium text-slate-700">
              No attendance data available
            </p>
            <p className="mt-1 text-sm text-slate-500">
              Your attendance performance will appear here after records are added.
            </p>
          </div>
        )}
      </section>

      {/* Attendance history */}
      <section className="overflow-hidden rounded-xl border border-slate-200 bg-white">
        <div className="flex flex-col justify-between gap-4 border-b border-slate-100 p-5 sm:flex-row sm:items-center">
          <div>
            <h2 className="font-semibold text-slate-800">
              Attendance History
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              Daily attendance records
            </p>
          </div>

          <select
            value={selectedMonth}
            onChange={(e) => setSelectedMonth(e.target.value)}
            className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 outline-none focus:border-slate-400"
          >
            <option value="all">All Months</option>
            {months.map((month) => (
              <option key={month} value={month}>
                {formatMonth(month)}
              </option>
            ))}
          </select>
        </div>

        {filteredRecords.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[600px] text-left">
              <thead className="bg-slate-50 text-xs uppercase text-slate-500">
                <tr>
                  <th className="px-5 py-4 font-medium">Date</th>
                  <th className="px-5 py-4 font-medium">Day</th>
                  <th className="px-5 py-4 font-medium">Status</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100">
                {filteredRecords.map((record) => (
                  <tr key={record.date}>
                    <td className="px-5 py-4 text-sm text-slate-700">
                      {formatDate(record.date)}
                    </td>
                    <td className="px-5 py-4 text-sm text-slate-500">
                      {new Date(
                        record.date + "T00:00:00"
                      ).toLocaleDateString("en-US", {
                        weekday: "long",
                      })}
                    </td>
                    <td className="px-5 py-4">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-medium ${statusStyles[record.status]}`}
                      >
                        {record.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="px-5 py-12 text-center">
            <CalendarDays
              size={36}
              className="mx-auto text-slate-300"
            />
            <p className="mt-3 font-medium text-slate-700">
              No attendance records found
            </p>
            <p className="mt-1 text-sm text-slate-500">
              Records will appear here when the school marks attendance.
            </p>
          </div>
        )}
      </section>

    </div>
  );
};

export default StudentAttendance;
