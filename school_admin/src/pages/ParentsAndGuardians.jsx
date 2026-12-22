import React, { useState } from "react";
import {
  CalendarCheck,
  GraduationCap,
  UsersRound,
  UserPlus,
  Search,
} from "lucide-react";

import {
  AdminDirectory,
  AdminHeading,
  AdminMetrics,
  column,
  statusColumn,
} from "../AdminUI";

import { activeStudents, schoolGrades } from "../school-model";
import { gradeFilter, metric } from "../SchoolRecords";

/* -------------------------------------------------- */
/* Add Parent Modal                                    */
/* -------------------------------------------------- */

function AddParentForm({ db, commit, notify }) {
  const students = db.students ?? [];

  const [studentSearch, setStudentSearch] = useState("");
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [guardian, setGuardian] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [showResults, setShowResults] = useState(false);

  const matchedStudents = students.filter((student) => {
    const query = studentSearch.trim().toLowerCase();

    if (!query) return false;

    return (
      student.name?.toLowerCase().includes(query) ||
      String(student.id).toLowerCase().includes(query)
    );
  });

  function handleSubmit(e) {
    e.preventDefault();

    if (!selectedStudent || !guardian.trim() || !phone.trim()) {
      notify?.("Please complete all required fields.");
      return;
    }

    commit((current) => ({
      ...current,
      students: (current.students ?? []).map((student) =>
        String(student.id) === String(selectedStudent.id)
          ? {
              ...student,
              guardian: guardian.trim(),
              guardianPhone: phone.trim(),
              email: email.trim(),
            }
          : student,
      ),
    }));

    notify?.(`Parent linked to ${selectedStudent.name}.`);
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {/* Search Student */}
      <div className="relative">
        <label className="mb-2 block text-sm font-medium text-slate-700">
          Search Student *
        </label>

        <div className="relative">
          <Search
            size={17}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
          />

          <input
            type="text"
            className="admin-control w-full pl-10"
            placeholder="Search by student name or admission ID..."
            value={studentSearch}
            onChange={(e) => {
              setStudentSearch(e.target.value);
              setSelectedStudent(null);
              setShowResults(true);
            }}
            onFocus={() => setShowResults(true)}
            required
          />
        </div>

        {showResults && studentSearch.trim() && !selectedStudent && (
          <div className="absolute z-20 mt-1 max-h-52 w-full overflow-y-auto rounded-lg border border-slate-200 bg-white shadow-lg">
            {matchedStudents.length > 0 ? (
              matchedStudents.map((student) => (
                <button
                  key={student.id}
                  type="button"
                  className="flex w-full flex-col border-b border-slate-100 px-4 py-3 text-left last:border-0 hover:bg-slate-50"
                  onClick={() => {
                    setSelectedStudent(student);
                    setStudentSearch(student.name);
                    setShowResults(false);
                  }}
                >
                  <span className="text-sm font-medium text-slate-800">
                    {student.name}
                  </span>

                  <span className="text-xs text-slate-500">
                    ID: {student.id} · {student.grade} · Section{" "}
                    {student.section || "—"}
                  </span>
                </button>
              ))
            ) : (
              <p className="px-4 py-3 text-sm text-slate-500">
                No students found.
              </p>
            )}
          </div>
        )}

        {selectedStudent && (
          <div className="mt-2 rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2">
            <p className="text-sm font-medium text-emerald-800">
              Selected: {selectedStudent.name}
            </p>

            <p className="text-xs text-emerald-700">
              {selectedStudent.grade} · Section {selectedStudent.section || "—"}
            </p>
          </div>
        )}
      </div>

      {/* Parent Name */}
      <div>
        <label className="mb-2 block text-sm font-medium text-slate-700">
          Parent / Guardian Name *
        </label>

        <input
          type="text"
          className="admin-control w-full"
          placeholder="Enter parent name"
          value={guardian}
          onChange={(e) => setGuardian(e.target.value)}
          required
        />
      </div>

      {/* Parent Mobile */}
      <div>
        <label className="mb-2 block text-sm font-medium text-slate-700">
          Parent Mobile Number *
        </label>

        <input
          type="tel"
          className="admin-control w-full"
          placeholder="Enter parent mobile number"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          required
        />
      </div>

      {/* Parent Email */}
      <div>
        <label className="mb-2 block text-sm font-medium text-slate-700">
          Email Address
        </label>

        <input
          type="email"
          className="admin-control w-full"
          placeholder="parent@example.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
      </div>

      {/* Submit */}
      <div className="flex justify-end pt-2">
        <button
          type="submit"
          className="primary-button"
          disabled={!selectedStudent || !guardian.trim() || !phone.trim()}
        >
          <UserPlus size={16} />
          Add Parent
        </button>
      </div>
    </form>
  );
}

/* -------------------------------------------------- */
/* Parents & Guardians Page                            */
/* -------------------------------------------------- */

export function ParentsAndGuardians({ db, showDialog, commit, notify }) {
  const students = db.students ?? [];

  const rows = students.filter(
    (student) => student.guardian || student.email || student.guardianPhone,
  );

  const sectionOptions = [
    ...new Set(rows.map((student) => student.section).filter(Boolean)),
  ].sort();

  const sectionFilter = {
    key: "section",
    label: "sections",
    options: sectionOptions,
  };

  function openAddParent() {
    showDialog({
      title: "Add Parent / Guardian",
      content: <AddParentForm db={db} commit={commit} notify={notify} />,
    });
  }

  return (
    <div className="admin-page">
      <AdminHeading
        title="Parents & Guardians"
        description="Review and manage family contacts linked to enrolled students."
        action="Add Parent"
        onAction={openAddParent}
      />

      <AdminMetrics
        items={[
          metric("Guardian links", rows.length, UsersRound),
          metric("Active students", activeStudents(db).length, CalendarCheck),
          metric("Grade levels", schoolGrades.length, GraduationCap),
        ]}
      />

      <AdminDirectory
        label="Guardian links"
        rows={rows}
        columns={[
          column("Guardian", "guardian"),
          column("Student", "name"),
          column("Grade", "grade"),
          column("Section", "section"),
          column("Parent Mobile", "guardianPhone"),
          column("Email", "email"),
          statusColumn("Student status"),
        ]}
        filters={[gradeFilter, sectionFilter]}
        placeholder="Search guardian, student, or email"
        filename="school-guardians"
      />
    </div>
  );
}
