import { useOutletContext } from "react-router-dom";
import { useMemo } from "react";
import {
  CalendarDays,
  Clock3,
  BookOpen,
  GraduationCap,
  MapPin,
} from "lucide-react";

const weekDays = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
];

const periods = [
  { start: "10:00", end: "10:45" },
  { start: "10:45", end: "11:30" },
  { start: "11:30", end: "12:15" },
  { start: "12:15", end: "13:00" },
  { start: "13:00", end: "13:45" },
  { start: "13:45", end: "14:30" },
  { start: "14:30", end: "15:15" },
  { start: "15:15", end: "16:00" },
];

const formatTime = (time) => {
  const [hours, minutes] = time.split(":").map(Number);
  const suffix = hours >= 12 ? "PM" : "AM";
  const displayHour = hours % 12 || 12;

  return `${displayHour}:${String(minutes).padStart(2, "0")} ${suffix}`;
};

const StudentTimetable = ({ db }) => {
  const { selectedChildId } = useOutletContext();

  const student = db?.students?.find(
    (item) => item.id === selectedChildId
  );

  const timetable = useMemo(() => {
    if (!student) return [];

    return (db?.timetable || [])
      .filter(
        (item) =>
          item.grade === student.grade &&
          item.section === student.section,
      )
      .sort((a, b) => a.period.localeCompare(b.period));
  }, [db?.timetable, student?.grade, student?.section]);

  const totalClasses = timetable.length;

  const teachingHours = ((totalClasses * 45) / 60).toFixed(1);

  const subjects = [...new Set(timetable.map((item) => item.subject))];

  const teacherName = (teacherId) =>
    db.staff?.find((person) => person.id === teacherId)?.name ||
    "Not assigned";

  if (!student) {
    return <p className="p-6">Student record not found.</p>;
  }

  return (
    <div className="min-h-screen space-y-6 bg-[#f8f9fb]">
      {/* Header */}
      <div>
        <div className="mb-1 flex items-center gap-2 text-sm text-slate-500">
          <CalendarDays size={16} />
          Student Portal / Timetable
        </div>

        <h1 className="text-2xl font-bold text-slate-900">
          My Timetable
        </h1>

        <p className="mt-1 text-sm text-slate-500">
          View your complete weekly class schedule.
        </p>
      </div>

      {/* Student information */}
      <section className="flex flex-col justify-between gap-4 rounded-lg border border-orange-100 bg-white p-5 sm:flex-row sm:items-center">
        <div>
          <p className="text-sm text-slate-500">Class Schedule</p>
          <h2 className="mt-1 text-xl font-bold text-slate-900">
            {student.grade} - Section {student.section}
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Roll No. {student.roll}
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="rounded-lg bg-orange-50 p-3 text-orange-600">
            <CalendarDays size={24} />
          </div>
          <div>
            <p className="text-xs text-slate-500">School Hours</p>
            <p className="font-semibold text-slate-800">
              10:00 AM – 4:00 PM
            </p>
          </div>
        </div>
      </section>

      {/* Summary */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <SummaryCard
          icon={BookOpen}
          label="Total Classes"
          value={totalClasses}
          detail="Scheduled this week"
        />

        <SummaryCard
          icon={Clock3}
          label="Teaching Hours"
          value={`${teachingHours} hrs`}
          detail="Based on 45-minute periods"
        />

        <SummaryCard
          icon={GraduationCap}
          label="Subjects"
          value={subjects.length}
          detail="Subjects in your timetable"
        />
      </div>

      {/* Subject legend */}
      <section className="flex flex-wrap items-center gap-3 rounded-lg border border-slate-200 bg-white px-5 py-4">
        <span className="text-sm font-semibold text-slate-700">
          Subject Legend
        </span>

        {subjects.map((subject) => (
          <span
            key={subject}
            className="flex items-center gap-2 text-sm text-slate-600"
          >
            <span className="h-2.5 w-2.5 rounded-full bg-orange-500" />
            {subject}
          </span>
        ))}
      </section>

      {/* Weekly timetable */}
      <section className="overflow-hidden rounded-lg border border-slate-200 bg-white">
        <div className="border-b border-slate-200 px-5 py-4">
          <h2 className="font-semibold text-slate-900">
            Weekly Schedule
          </h2>
          <p className="mt-1 text-xs text-slate-500">
            Your daily classes and assigned periods
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[1050px] border-collapse text-left">
            <thead>
              <tr className="bg-orange-50 text-xs uppercase tracking-wide text-slate-600">
                <th className="w-40 border-b border-orange-100 px-5 py-4 font-semibold">
                  Period / Time
                </th>

                {weekDays.map((day) => (
                  <th
                    key={day}
                    className="border-b border-orange-100 px-4 py-4 font-semibold"
                  >
                    {day}
                  </th>
                ))}
              </tr>
            </thead>

            <tbody>
              {periods.map((period, index) => {
                const periodLabel = `${period.start}–${period.end}`;

                return (
                  <tr
                    key={period.start}
                    className="border-b border-slate-100 last:border-0"
                  >
                    <td className="px-5 py-4 align-top">
                      <p className="text-sm font-semibold text-slate-800">
                        Period {index + 1}
                      </p>
                      <p className="mt-1 whitespace-nowrap text-xs text-slate-500">
                        {formatTime(period.start)} – {formatTime(period.end)}
                      </p>
                    </td>

                    {weekDays.map((day) => {
                      const lesson = timetable.find(
                        (item) =>
                          item.day === day &&
                          item.period === periodLabel,
                      );

                      return (
                        <td
                          key={day}
                          className="min-w-[145px] px-2 py-3 align-top"
                        >
                          {lesson ? (
                            <div className="min-h-[105px] rounded-md border border-orange-200 border-l-4 border-l-orange-500 bg-orange-50 p-3 text-orange-900">
                              <p className="text-sm font-bold">
                                {lesson.subject}
                              </p>

                              <p className="mt-2 flex items-center gap-1 text-xs text-orange-800">
                                <GraduationCap size={13} />
                                {teacherName(lesson.teacher)}
                              </p>

                              <p className="mt-1 flex items-center gap-1 text-xs text-orange-800">
                                <MapPin size={13} />
                                {lesson.room || "Room not assigned"}
                              </p>
                            </div>
                          ) : (
                            <div className="flex min-h-[105px] items-center justify-center rounded-md border border-dashed border-slate-200 bg-slate-50">
                              <span className="text-xs text-slate-400">
                                Free Period
                              </span>
                            </div>
                          )}
                        </td>
                      );
                    })}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <div className="border-t border-slate-200 px-5 py-3 text-xs text-slate-500">
          Showing {totalClasses} scheduled classes across {weekDays.length} working days.
        </div>
      </section>
    </div>
  );
};

function SummaryCard({ icon: Icon, label, value, detail }) {
  return (
    <div className="rounded-lg border border-slate-200 bg-white p-5">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-slate-500">{label}</p>
          <p className="mt-2 text-2xl font-bold text-slate-900">
            {value}
          </p>
          <p className="mt-1 text-xs text-slate-500">{detail}</p>
        </div>

        <div className="rounded-lg bg-orange-50 p-2.5 text-orange-700">
          <Icon size={20} />
        </div>
      </div>
    </div>
  );
}

export default StudentTimetable;
