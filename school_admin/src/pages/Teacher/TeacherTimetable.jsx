
import React, { useMemo, useState } from "react";
import {
  CalendarDays,
  Clock3,
  BookOpen,
  GraduationCap,
  MapPin,
  ChevronLeft,
  ChevronRight,
  Filter,
  Coffee,
} from "lucide-react";

const weekDays = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];

const timetable = [
  { id: 1, day: "Sunday", start: "09:00", end: "09:45", subject: "Mathematics", className: "Grade 8", section: "A", room: "Room 201", color: "bg-amber-100 border-amber-300 text-amber-800" },
  { id: 2, day: "Sunday", start: "10:00", end: "10:45", subject: "Mathematics", className: "Grade 9", section: "B", room: "Room 302", color: "bg-amber-100 border-amber-300 text-amber-800" },
  { id: 3, day: "Sunday", start: "11:15", end: "12:00", subject: "Science", className: "Grade 7", section: "A", room: "Science Lab", color: "bg-emerald-100 border-emerald-300 text-emerald-800" },
  { id: 4, day: "Sunday", start: "13:00", end: "13:45", subject: "Mathematics", className: "Grade 10", section: "A", room: "Room 401", color: "bg-amber-100 border-amber-300 text-amber-800" },

  { id: 5, day: "Monday", start: "09:00", end: "09:45", subject: "Mathematics", className: "Grade 8", section: "A", room: "Room 201", color: "bg-amber-100 border-amber-300 text-amber-800" },
  { id: 6, day: "Monday", start: "10:00", end: "10:45", subject: "Science", className: "Grade 9", section: "B", room: "Science Lab", color: "bg-emerald-100 border-emerald-300 text-emerald-800" },
  { id: 7, day: "Monday", start: "11:15", end: "12:00", subject: "Mathematics", className: "Grade 7", section: "A", room: "Room 105", color: "bg-amber-100 border-amber-300 text-amber-800" },
  { id: 8, day: "Monday", start: "13:00", end: "13:45", subject: "Science", className: "Grade 10", section: "A", room: "Science Lab", color: "bg-emerald-100 border-emerald-300 text-emerald-800" },

  { id: 9, day: "Tuesday", start: "09:00", end: "09:45", subject: "Science", className: "Grade 8", section: "A", room: "Science Lab", color: "bg-emerald-100 border-emerald-300 text-emerald-800" },
  { id: 10, day: "Tuesday", start: "10:00", end: "10:45", subject: "Mathematics", className: "Grade 9", section: "B", room: "Room 302", color: "bg-amber-100 border-amber-300 text-amber-800" },
  { id: 11, day: "Tuesday", start: "11:15", end: "12:00", subject: "Mathematics", className: "Grade 10", section: "A", room: "Room 401", color: "bg-amber-100 border-amber-300 text-amber-800" },

  { id: 12, day: "Wednesday", start: "09:00", end: "09:45", subject: "Mathematics", className: "Grade 7", section: "A", room: "Room 105", color: "bg-amber-100 border-amber-300 text-amber-800" },
  { id: 13, day: "Wednesday", start: "10:00", end: "10:45", subject: "Science", className: "Grade 8", section: "A", room: "Science Lab", color: "bg-emerald-100 border-emerald-300 text-emerald-800" },
  { id: 14, day: "Wednesday", start: "13:00", end: "13:45", subject: "Mathematics", className: "Grade 9", section: "B", room: "Room 302", color: "bg-amber-100 border-amber-300 text-amber-800" },

  { id: 15, day: "Thursday", start: "09:00", end: "09:45", subject: "Mathematics", className: "Grade 10", section: "A", room: "Room 401", color: "bg-amber-100 border-amber-300 text-amber-800" },
  { id: 16, day: "Thursday", start: "10:00", end: "10:45", subject: "Science", className: "Grade 7", section: "A", room: "Science Lab", color: "bg-emerald-100 border-emerald-300 text-emerald-800" },
  { id: 17, day: "Thursday", start: "11:15", end: "12:00", subject: "Mathematics", className: "Grade 8", section: "A", room: "Room 201", color: "bg-amber-100 border-amber-300 text-amber-800" },

  { id: 18, day: "Friday", start: "09:00", end: "09:45", subject: "Science", className: "Grade 9", section: "B", room: "Science Lab", color: "bg-emerald-100 border-emerald-300 text-emerald-800" },
  { id: 19, day: "Friday", start: "10:00", end: "10:45", subject: "Mathematics", className: "Grade 10", section: "A", room: "Room 401", color: "bg-amber-100 border-amber-300 text-amber-800" },
];

const periods = [
  { start: "09:00", end: "09:45", label: "Period 1" },
  { start: "10:00", end: "10:45", label: "Period 2" },
  { start: "11:15", end: "12:00", label: "Period 3" },
  { start: "13:00", end: "13:45", label: "Period 4" },
];

function formatTime(time) {
  const [hours, minutes] = time.split(":").map(Number);
  const suffix = hours >= 12 ? "PM" : "AM";
  const displayHour = hours % 12 || 12;
  return `${displayHour}:${String(minutes).padStart(2, "0")} ${suffix}`;
}

export default function TeacherTimetable() {
  const [selectedDay, setSelectedDay] = useState("All Days");

  const filteredTimetable = useMemo(
    () => timetable.filter((item) => selectedDay === "All Days" || item.day === selectedDay),
    [selectedDay]
  );

  const totalClasses = timetable.length;
  const teachingHours = ((totalClasses * 45) / 60).toFixed(1);
  const classGroups = [...new Set(timetable.map((item) => `${item.className}-${item.section}`))];

  return (
    <div className="min-h-screen bg-[#f8f9fb] p-5 sm:p-7">
      <div className="mx-auto max-w-7xl space-y-6">

        {/* Header */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <div className="mb-1 flex items-center gap-2 text-sm text-gray-500">
              <CalendarDays size={16} />
              Teacher Portal / Timetable
            </div>
            <h1 className="text-2xl font-bold text-gray-900">My Timetable</h1>
            <p className="mt-1 text-sm text-gray-500">
              View your weekly teaching schedule, classes and assigned subjects.
            </p>
          </div>

          <div className="flex items-center gap-2 rounded-lg border border-gray-200 bg-white px-4 py-2.5 text-sm text-gray-600">
            <CalendarDays size={17} className="text-gray-500" />
            Academic Year 2083
          </div>
        </div>

        {/* Summary */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <SummaryCard
            icon={CalendarDays}
            label="Total Classes / Week"
            value={totalClasses}
            detail="Assigned teaching periods"
            color="text-amber-700 bg-amber-50"
          />
          <SummaryCard
            icon={Clock3}
            label="Teaching Hours"
            value={`${teachingHours} hrs`}
            detail="Based on 45-minute periods"
            color="text-blue-700 bg-blue-50"
          />
          <SummaryCard
            icon={GraduationCap}
            label="Assigned Classes"
            value={classGroups.length}
            detail="Different class sections"
            color="text-emerald-700 bg-emerald-50"
          />
          <SummaryCard
            icon={BookOpen}
            label="Subjects"
            value={[...new Set(timetable.map((item) => item.subject))].length}
            detail="Assigned subjects"
            color="text-purple-700 bg-purple-50"
          />
        </div>

        {/* Subject legend */}
        <div className="flex flex-wrap items-center gap-4 rounded-lg border border-gray-200 bg-white px-5 py-4">
          <span className="text-sm font-semibold text-gray-700">Subject Legend</span>
          <span className="flex items-center gap-2 text-sm text-gray-600">
            <span className="h-2.5 w-2.5 rounded-full bg-amber-500" /> Mathematics
          </span>
          <span className="flex items-center gap-2 text-sm text-gray-600">
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" /> Science
          </span>
        </div>

        {/* Weekly timetable */}
        <section className="overflow-hidden rounded-lg border border-gray-200 bg-white">
          <div className="flex flex-col justify-between gap-3 border-b border-gray-200 px-5 py-4 sm:flex-row sm:items-center">
            <div>
              <h2 className="font-semibold text-gray-900">Weekly Schedule</h2>
              <p className="mt-1 text-xs text-gray-500">
                Your assigned classes and teaching periods
              </p>
            </div>

            <div className="flex items-center gap-2">
              <Filter size={16} className="text-gray-500" />
              <select
                value={selectedDay}
                onChange={(e) => setSelectedDay(e.target.value)}
                className="rounded-md border border-gray-200 bg-white px-3 py-2 text-sm text-gray-700 outline-none focus:border-gray-400"
              >
                <option value="All Days">All Days</option>
                {weekDays.map((day) => (
                  <option key={day} value={day}>{day}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[900px] border-collapse text-left">
              <thead>
                <tr className="bg-gray-50 text-xs uppercase tracking-wide text-gray-500">
                  <th className="border-b border-gray-200 px-5 py-4 font-semibold">Period / Time</th>
                  {weekDays.map((day) => (
                    <th key={day} className="border-b border-gray-200 px-4 py-4 font-semibold">
                      {day}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {periods.map((period) => (
                  <tr key={period.start} className="border-b border-gray-100 last:border-0">
                    <td className="w-40 px-5 py-4 align-top">
                      <p className="text-sm font-semibold text-gray-800">{period.label}</p>
                      <p className="mt-1 whitespace-nowrap text-xs text-gray-500">
                        {formatTime(period.start)} – {formatTime(period.end)}
                      </p>
                    </td>
                    {weekDays.map((day) => {
                      const lesson = timetable.find(
                        (item) => item.day === day && item.start === period.start
                      );
                      return (
                        <td key={day} className="min-w-[145px] px-2 py-3 align-top">
                          {lesson ? (
                            <div className={`min-h-[100px] rounded-md border-l-4 p-3 ${lesson.color}`}>
                              <p className="text-sm font-bold">{lesson.subject}</p>
                              <p className="mt-1 text-xs font-medium">
                                {lesson.className} - {lesson.section}
                              </p>
                              <p className="mt-2 flex items-center gap-1 text-[11px] opacity-80">
                                <MapPin size={12} /> {lesson.room}
                              </p>
                              <p className="mt-1 text-[11px] opacity-80">
                                {formatTime(lesson.start)} – {formatTime(lesson.end)}
                              </p>
                            </div>
                          ) : (
                            <div className="flex min-h-[100px] items-center justify-center rounded-md border border-dashed border-gray-200 bg-gray-50/60">
                              <span className="text-xs text-gray-400">Free Period</span>
                            </div>
                          )}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="border-t border-gray-200 px-5 py-3 text-xs text-gray-500">
            Showing {totalClasses} assigned teaching periods across {weekDays.length} working days.
          </div>
        </section>

        {/* Daily list */}
        <section className="rounded-lg border border-gray-200 bg-white">
          <div className="border-b border-gray-200 px-5 py-4">
            <h2 className="font-semibold text-gray-900">Class Assignment Details</h2>
            <p className="mt-1 text-xs text-gray-500">
              Complete list of your assigned subjects, classes and timings
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[700px] text-left">
              <thead className="bg-gray-50 text-xs uppercase tracking-wide text-gray-500">
                <tr>
                  <th className="px-5 py-3 font-semibold">Day</th>
                  <th className="px-5 py-3 font-semibold">Time</th>
                  <th className="px-5 py-3 font-semibold">Subject</th>
                  <th className="px-5 py-3 font-semibold">Class / Section</th>
                  <th className="px-5 py-3 font-semibold">Room</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {filteredTimetable.map((item) => (
                  <tr key={item.id} className="transition hover:bg-gray-50">
                    <td className="px-5 py-3.5 text-sm font-medium text-gray-800">{item.day}</td>
                    <td className="whitespace-nowrap px-5 py-3.5 text-sm text-gray-600">
                      {formatTime(item.start)} – {formatTime(item.end)}
                    </td>
                    <td className="px-5 py-3.5">
                      <span className={`inline-flex rounded-md border px-2.5 py-1 text-xs font-semibold ${item.color}`}>
                        {item.subject}
                      </span>
                    </td>
                    <td className="px-5 py-3.5 text-sm text-gray-700">
                      {item.className} - {item.section}
                    </td>
                    <td className="px-5 py-3.5 text-sm text-gray-600">{item.room}</td>
                  </tr>
                ))}
                {filteredTimetable.length === 0 && (
                  <tr>
                    <td colSpan="5" className="px-5 py-10 text-center text-sm text-gray-500">
                      No classes assigned for this day.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>

        {/* Note */}
        <div className="flex items-start gap-3 rounded-lg border border-gray-200 bg-white p-4">
          <Coffee size={18} className="mt-0.5 text-gray-500" />
          <div>
            <p className="text-sm font-semibold text-gray-800">Free Periods</p>
            <p className="mt-1 text-xs leading-5 text-gray-500">
              Periods without a class assignment are available as free periods.
              Use this time for lesson preparation, checking assignments and student support.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function SummaryCard({ icon: Icon, label, value, detail, color }) {
  return (
    <div className="rounded-lg border border-gray-200 bg-white p-5">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-gray-500">{label}</p>
          <p className="mt-2 text-2xl font-bold text-gray-900">{value}</p>
          <p className="mt-1 text-xs text-gray-500">{detail}</p>
        </div>
        <div className={`rounded-lg p-2.5 ${color}`}>
          <Icon size={20} />
        </div>
      </div>
    </div>
  );
}
