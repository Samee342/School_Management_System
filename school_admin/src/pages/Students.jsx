import React, { useEffect, useMemo, useState } from "react";
import { Plus, Trash2, Layers } from "lucide-react";

import { AdminDetails, date } from "../AdminUI";
import { SchoolRecords, action } from "../SchoolRecords";
import { schoolGrades } from "../school-model";

/* Section management */

function SectionManager({ db, commit, notify }) {
  const [grade, setGrade] = useState(schoolGrades[0] ?? "");
  const [sectionName, setSectionName] = useState("");

  const sectionsByGrade = useMemo(() => {
    const map = {};

    schoolGrades.forEach((g) => {
      map[g] = new Set();
    });

    (db.classes ?? []).forEach((item) => {
      if (item.grade && item.section) {
        map[item.grade]?.add(item.section);
      }

      if (item.grade && Array.isArray(item.sections)) {
        item.sections.forEach((section) => map[item.grade]?.add(section));
      }
    });

    (db.students ?? []).forEach((student) => {
      if (student.grade && student.section) {
        map[student.grade]?.add(student.section);
      }
    });

    return Object.fromEntries(
      Object.entries(map).map(([g, sections]) => [g, [...sections].sort()]),
    );
  }, [db.classes, db.students]);

  function addSection() {
    const name = sectionName.trim().toUpperCase();

    if (!grade) return notify("Select a grade first.");
    if (!name) return notify("Enter a section name.");

    if (sectionsByGrade[grade]?.includes(name)) {
      return notify(`Section ${name} already exists in ${grade}.`);
    }

    commit((current) => ({
      ...current,
      classes: [
        ...(current.classes ?? []),
        {
          id: `sec-${grade}-${name}-${Date.now()}`,
          grade,
          section: name,
          status: "Active",
        },
      ],
    }));

    setSectionName("");
    notify(`Section ${name} added to ${grade}.`);
  }

  function removeSection(g, s) {
    const inUse = (db.students ?? []).some(
      (student) => student.grade === g && student.section === s,
    );

    if (inUse) {
      return notify(
        `Cannot remove Section ${s} in ${g}. Students are still assigned to it.`,
      );
    }

    commit((current) => ({
      ...current,
      classes: (current.classes ?? []).filter(
        (item) => !(item.grade === g && item.section === s),
      ),
    }));

    notify(`Section ${s} removed from ${g}.`);
  }

  return (
    <div className="space-y-5">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-2 block text-sm font-medium text-slate-700">
            Select grade
          </label>

          <select
            className="admin-control w-full"
            value={grade}
            onChange={(e) => setGrade(e.target.value)}
          >
            {schoolGrades.map((g) => (
              <option key={g} value={g}>
                {g}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-slate-700">
            New section
          </label>

          <div className="flex gap-2">
            <input
              className="admin-control w-full"
              placeholder="Example: A, B, C"
              value={sectionName}
              onChange={(e) => setSectionName(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") addSection();
              }}
            />

            <button
              type="button"
              onClick={addSection}
              className="primary-button shrink-0"
            >
              <Plus size={16} />
              Add
            </button>
          </div>
        </div>
      </div>

      <div>
        <div className="mb-3 flex items-center justify-between">
          <h3 className="font-semibold text-slate-800">Sections in {grade}</h3>

          <span className="text-xs text-slate-500">
            {sectionsByGrade[grade]?.length ?? 0} sections
          </span>
        </div>

        {sectionsByGrade[grade]?.length ? (
          <div className="flex flex-wrap gap-3">
            {sectionsByGrade[grade].map((s) => (
              <div
                key={s}
                className="flex items-center gap-3 rounded-lg border border-slate-200 bg-slate-50 px-4 py-2.5"
              >
                <div className="flex h-8 w-8 items-center justify-center rounded-md bg-white text-sm font-semibold text-slate-700">
                  {s}
                </div>

                <span className="text-sm font-medium text-slate-700">
                  Section {s}
                </span>

                <button
                  type="button"
                  aria-label={`Remove section ${s}`}
                  onClick={() => removeSection(grade, s)}
                  className="rounded-md p-1.5 text-slate-400 transition hover:bg-red-50 hover:text-red-600"
                >
                  <Trash2 size={15} />
                </button>
              </div>
            ))}
          </div>
        ) : (
          <div className="rounded-lg border border-dashed border-slate-300 py-8 text-center">
            <Layers size={28} className="mx-auto text-slate-400" />
            <p className="mt-2 text-sm text-slate-500">
              No sections created for {grade}.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

/* Students page */

export function Students({ db, showDialog, commit, notify }) {
  const [gradeFilter, setGradeFilter] = useState("");
  const [sectionFilter, setSectionFilter] = useState("");

  const allStudents = db.students ?? [];

  const sectionOptions = useMemo(() => {
    const sections = new Set();

    allStudents.forEach((student) => {
      if ((!gradeFilter || student.grade === gradeFilter) && student.section) {
        sections.add(student.section);
      }
    });

    (db.classes ?? []).forEach((item) => {
      if (gradeFilter && item.grade !== gradeFilter) return;

      if (item.section) sections.add(item.section);

      if (Array.isArray(item.sections)) {
        item.sections.forEach((s) => sections.add(s));
      }
    });

    return [...sections].sort();
  }, [gradeFilter, db.students, db.classes]);

  useEffect(() => {
    if (sectionFilter && !sectionOptions.includes(sectionFilter)) {
      setSectionFilter("");
    }
  }, [sectionOptions, sectionFilter]);

  const filteredStudents = allStudents.filter((student) => {
    return (
      (!gradeFilter || student.grade === gradeFilter) &&
      (!sectionFilter || student.section === sectionFilter)
    );
  });

  function openSectionManager() {
    showDialog({
      title: "Manage sections",
      content: (
        <SectionManager db={db} commit={commit} notify={notify ?? (() => {})} />
      ),
    });
  }

  function showStudent(student) {
    showDialog({
      title: student.name,
      content: (
        <AdminDetails
          items={[
            ["Admission no.", student.id],
            ["Grade", student.grade],
            ["Section", student.section || "—"],
            ["Guardian", student.guardian || "—"],
            ["Guardian email", student.email || "—"],
            ["Admission date", date(student.joined)],
          ]}
        />
      ),
    });
  }

  return (
    <SchoolRecords
      type="students"
      db={db}
      rows={filteredStudents}
      showDialog={showDialog}
      commit={commit}
      filters={[]}
      rowActions={(student, editButton) => (
        <>
          {action("Details", () => showStudent(student))}
          {editButton}
        </>
      )}
    >
      <div className="flex flex-wrap items-end gap-3 mb-4">
        <div className="w-full sm:w-48">
          <label className="mb-1.5 block text-xs font-semibold text-slate-600">
            GRADE
          </label>

          <select
            className="admin-control w-full"
            value={gradeFilter}
            onChange={(e) => {
              setGradeFilter(e.target.value);
              setSectionFilter("");
            }}
          >
            <option value="">All grades</option>
            {schoolGrades.map((g) => (
              <option key={g} value={g}>
                {g}
              </option>
            ))}
          </select>
        </div>

        <div className="w-full sm:w-48">
          <label className="mb-1.5 block text-xs font-semibold text-slate-600">
            SECTION
          </label>

          <select
            className="admin-control w-full"
            value={sectionFilter}
            onChange={(e) => setSectionFilter(e.target.value)}
          >
            <option value="">All sections</option>
            {sectionOptions.map((s) => (
              <option key={s} value={s}>
                Section {s}
              </option>
            ))}
          </select>
        </div>

        <button
          type="button"
          onClick={openSectionManager}
          className="text-white flex items-center bg-red-500 border border-slate-200 px-3 py-2 rounded-xl hover:bg-red-600 "
        >
          <Plus size={16} />
          Manage sections
        </button>
      </div>
    </SchoolRecords>
  );
}
