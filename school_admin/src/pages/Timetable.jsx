import React, { useMemo, useState } from "react";
import { Layers, UsersRound } from "lucide-react";
import { SchoolRecords, metric, gradeFilter } from "../SchoolRecords";

export function Timetable({ db, ...props }) {
  const timetable = db.timetable ?? [];
  const classes = db.classes ?? [];
  const staff = db.staff ?? [];

  const [selectedGrade, setSelectedGrade] = useState("");
  const [selectedSection, setSelectedSection] = useState("");
  const [selectedDay, setSelectedDay] = useState("");

  const gradeOptions = useMemo(() => {
    return [
      ...new Set(
        [
          ...timetable.map((row) => row.grade),
          ...classes.map((item) => item.grade),
        ].filter(Boolean),
      ),
    ].sort();
  }, [timetable, classes]);

  const sectionOptions = useMemo(() => {
    return [
      ...new Set(
        timetable
          .filter((row) => !selectedGrade || row.grade === selectedGrade)
          .map((row) => row.section)
          .filter(Boolean),
      ),
    ].sort();
  }, [timetable, selectedGrade]);

  const dayOptions = [
    ...new Set(timetable.map((row) => row.day).filter(Boolean)),
  ];

  const filteredTimetable = useMemo(() => {
    return timetable.filter((row) => {
      return (
        (!selectedGrade || row.grade === selectedGrade) &&
        (!selectedSection || row.section === selectedSection) &&
        (!selectedDay || row.day === selectedDay)
      );
    });
  }, [timetable, selectedGrade, selectedSection, selectedDay]);

  const metrics = [
    metric("Scheduled periods", filteredTimetable.length),
    metric("Class sections", classes.length, Layers),
    metric(
      "Teachers",
      staff.filter(({ role }) => role === "Teacher").length,
      UsersRound,
    ),
  ];

  const filters = [
    {
      ...gradeFilter,
      options: gradeOptions,
      value: selectedGrade,
    },
    {
      key: "section",
      label: "sections",
      options: sectionOptions,
    },
    {
      key: "day",
      label: "days",
      options: dayOptions,
    },
  ];

  return (
    <SchoolRecords
      {...props}
      db={db}
      type="timetable"
      metrics={metrics}
      rows={filteredTimetable}
      filters={[]}
    >
      <div className="mb-4 flex flex-wrap items-end gap-3">
        <div className="w-full sm:w-40">
          <label className="mb-1.5 block text-xs font-medium text-gray-600">
            Grade
          </label>
          <select
            value={selectedGrade}
            onChange={(e) => {
              setSelectedGrade(e.target.value);
              setSelectedSection("");
            }}
            className="h-10 w-full rounded-md border border-gray-200 bg-white px-3 text-sm text-gray-700 outline-none transition focus:border-gray-400 focus:ring-2 focus:ring-gray-100"
          >
            <option value="">All Grades</option>
            {gradeOptions.map((grade) => (
              <option key={grade} value={grade}>
                {grade}
              </option>
            ))}
          </select>
        </div>

        <div className="w-full sm:w-40">
          <label className="mb-1.5 block text-xs font-medium text-gray-600">
            Section
          </label>
          <select
            value={selectedSection}
            onChange={(e) => setSelectedSection(e.target.value)}
            className="h-10 w-full rounded-md border border-gray-200 bg-white px-3 text-sm text-gray-700 outline-none transition focus:border-gray-400 focus:ring-2 focus:ring-gray-100"
          >
            <option value="">All Sections</option>
            {sectionOptions.map((section) => (
              <option key={section} value={section}>
                Section {section}
              </option>
            ))}
          </select>
        </div>

        <div className="w-full sm:w-40">
          <label className="mb-1.5 block text-xs font-medium text-gray-600">
            Day
          </label>
          <select
            value={selectedDay}
            onChange={(e) => setSelectedDay(e.target.value)}
            className="h-10 w-full rounded-md border border-gray-200 bg-white px-3 text-sm text-gray-700 outline-none transition focus:border-gray-400 focus:ring-0 focus:outline-none"
          >
            <option value="">All Days</option>
            {dayOptions.map((day) => (
              <option key={day} value={day}>
                {day}
              </option>
            ))}
          </select>
        </div>

        {(selectedGrade || selectedSection || selectedDay) && (
          <button
            type="button"
            onClick={() => {
              setSelectedGrade("");
              setSelectedSection("");
              setSelectedDay("");
            }}
            className="h-10 px-3 text-sm font-medium text-gray-500 transition hover:text-gray-900"
          >
            Reset
          </button>
        )}
      </div>
    </SchoolRecords>
  );
}
