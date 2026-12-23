import React, { useMemo, useState } from "react";
import {
  BookOpen,
  GraduationCap,
  Layers,
  Plus,
  Search,
  Users,
  X,
  Pencil,
  Trash2,
  DoorOpen,
  UserRound,
  School,
  Check,
} from "lucide-react";
import { AdminCard, AdminDetails } from "../AdminUI";
import { subjects } from "../school-model";

// Demo teacher records.
// Later, replace these with your actual staff records from db.staff.
const teachers = [
  { id: 1, name: "Anita Sharma" },
  { id: 2, name: "Ramesh Thapa" },
  { id: 3, name: "Sita Karki" },
  { id: 4, name: "Hari Bhandari" },
  { id: 5, name: "Mina Adhikari" },
  { id: 6, name: "Prakash Oli" },
  { id: 7, name: "Sunita KC" },
  { id: 8, name: "Bikash Joshi" },
];

const initialClasses = [
  {
    id: 1,
    name: "Grade 1",
    sections: [
      {
        id: 101,
        name: "A",
        teacherId: 1,
        room: "101",
        capacity: 35,
        students: 32,
      },
      {
        id: 102,
        name: "B",
        teacherId: 2,
        room: "102",
        capacity: 35,
        students: 30,
      },
    ],
  },
  {
    id: 2,
    name: "Grade 2",
    sections: [
      {
        id: 201,
        name: "A",
        teacherId: 3,
        room: "201",
        capacity: 35,
        students: 34,
      },
      {
        id: 202,
        name: "B",
        teacherId: 4,
        room: "202",
        capacity: 35,
        students: 29,
      },
    ],
  },
  {
    id: 3,
    name: "Grade 3",
    sections: [
      {
        id: 301,
        name: "A",
        teacherId: 5,
        room: "301",
        capacity: 40,
        students: 36,
      },
    ],
  },
  {
    id: 4,
    name: "Grade 4",
    sections: [
      {
        id: 401,
        name: "A",
        teacherId: 6,
        room: "401",
        capacity: 40,
        students: 38,
      },
      {
        id: 402,
        name: "B",
        teacherId: 7,
        room: "402",
        capacity: 40,
        students: 31,
      },
    ],
  },
];

const emptyClassForm = {
  name: "",
};

const emptySectionForm = {
  classId: "",
  name: "",
  teacherId: "",
  room: "",
  capacity: "35",
};

export function AcademicSetup() {
  const [classes, setClasses] = useState(initialClasses);
  const [search, setSearch] = useState("");
  const [modal, setModal] = useState(null);
  const [editingSection, setEditingSection] = useState(null);

  const [classForm, setClassForm] = useState(emptyClassForm);
  const [sectionForm, setSectionForm] = useState(emptySectionForm);
  const [error, setError] = useState("");

  const totalSections = classes.reduce(
    (total, item) => total + item.sections.length,
    0,
  );

  const totalStudents = classes.reduce(
    (total, item) =>
      total +
      item.sections.reduce(
        (sectionTotal, section) => sectionTotal + section.students,
        0,
      ),
    0,
  );

  const assignedTeachers = new Set(
    classes.flatMap((item) =>
      item.sections.map((section) => section.teacherId).filter(Boolean),
    ),
  ).size;

  // Convert nested class/section data into flat table rows.
  const tableRows = useMemo(() => {
    const rows = classes.flatMap((item) => {
      if (item.sections.length === 0) {
        return [
          {
            classId: item.id,
            className: item.name,
            sectionId: null,
            sectionName: null,
            teacherId: null,
            room: null,
            capacity: 0,
            students: 0,
          },
        ];
      }

      return item.sections.map((section) => ({
        classId: item.id,
        className: item.name,
        sectionId: section.id,
        sectionName: section.name,
        teacherId: section.teacherId,
        room: section.room,
        capacity: section.capacity,
        students: section.students,
      }));
    });

    const query = search.trim().toLowerCase();

    if (!query) return rows;

    return rows.filter((row) => {
      const teacher =
        teachers.find((item) => item.id === row.teacherId)?.name ?? "";

      return [row.className, row.sectionName, teacher, row.room].some((value) =>
        String(value ?? "")
          .toLowerCase()
          .includes(query),
      );
    });
  }, [classes, search]);

  const metrics = [
    { label: "Total Classes", value: classes.length, icon: GraduationCap },
    { label: "Total Sections", value: totalSections, icon: Layers },
    { label: "Assigned Teachers", value: assignedTeachers, icon: UserRound },
    { label: "Enrolled Students", value: totalStudents, icon: Users },
  ];

  const closeModal = () => {
    setModal(null);
    setEditingSection(null);
    setError("");
  };

  // Add a new grade/class.
  const handleAddClass = (event) => {
    event.preventDefault();

    const name = classForm.name.trim();

    if (!name) {
      setError("Please enter a class name.");
      return;
    }

    const exists = classes.some(
      (item) => item.name.toLowerCase() === name.toLowerCase(),
    );

    if (exists) {
      setError("This class already exists.");
      return;
    }

    setClasses((previous) => [
      ...previous,
      {
        id: Date.now(),
        name,
        sections: [],
      },
    ]);

    closeModal();
  };

  // Open the Add Section modal.
  const openAddSection = () => {
    setEditingSection(null);
    setSectionForm(emptySectionForm);
    setError("");
    setModal("section");
  };

  // Open the Edit Section modal.
  const openEditSection = (row) => {
    setEditingSection({
      classId: row.classId,
      sectionId: row.sectionId,
    });

    setSectionForm({
      classId: String(row.classId),
      name: row.sectionName,
      teacherId: row.teacherId ? String(row.teacherId) : "",
      room: row.room ?? "",
      capacity: String(row.capacity || 35),
    });

    setError("");
    setModal("section");
  };

  // Add or update a section and assign its class teacher.
  const handleSaveSection = (event) => {
    event.preventDefault();

    const classId = Number(sectionForm.classId);
    const sectionName = sectionForm.name.trim().toUpperCase();
    const teacherId = Number(sectionForm.teacherId);

    if (!classId || !sectionName || !teacherId || !sectionForm.room.trim()) {
      setError("Please complete all required fields.");
      return;
    }

    const selectedClass = classes.find((item) => item.id === classId);

    if (!selectedClass) {
      setError("Please select a valid class.");
      return;
    }

    const duplicate = selectedClass.sections.some(
      (section) =>
        section.name.toLowerCase() === sectionName.toLowerCase() &&
        section.id !== editingSection?.sectionId,
    );

    if (duplicate) {
      setError("This section already exists in the selected class.");
      return;
    }

    const updatedSection = {
      id: editingSection?.sectionId ?? Date.now(),
      name: sectionName,
      teacherId,
      room: sectionForm.room.trim(),
      capacity: Math.max(1, Number(sectionForm.capacity) || 35),
      students: editingSection
        ? (classes
            .find((item) => item.id === editingSection.classId)
            ?.sections.find(
              (section) => section.id === editingSection.sectionId,
            )?.students ?? 0)
        : 0,
    };

    setClasses((previous) => {
      // Editing a section can also move it to another class.
      const withoutOldSection = previous.map((item) => ({
        ...item,
        sections:
          editingSection && item.id === editingSection.classId
            ? item.sections.filter(
                (section) => section.id !== editingSection.sectionId,
              )
            : item.sections,
      }));

      return withoutOldSection.map((item) =>
        item.id === classId
          ? {
              ...item,
              sections: [...item.sections, updatedSection],
            }
          : item,
      );
    });

    closeModal();
  };

  const handleDeleteClass = (classId) => {
    const selectedClass = classes.find((item) => item.id === classId);

    if (!window.confirm(`Delete ${selectedClass?.name} and all its sections?`))
      return;

    setClasses((previous) => previous.filter((item) => item.id !== classId));
  };

  const handleDeleteSection = (classId, sectionId) => {
    if (!window.confirm("Are you sure you want to delete this section?")) {
      return;
    }

    setClasses((previous) =>
      previous.map((item) =>
        item.id === classId
          ? {
              ...item,
              sections: item.sections.filter(
                (section) => section.id !== sectionId,
              ),
            }
          : item,
      ),
    );
  };

  const getTeacherName = (teacherId) => {
    return (
      teachers.find((teacher) => teacher.id === teacherId)?.name ??
      "Not assigned"
    );
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <div className="mb-1 flex items-center gap-2 text-xs font-semibold tracking-wide text-amber-700">
            <School size={14} />
            ACADEMIC MANAGEMENT
          </div>

          <h1 className="text-2xl font-semibold tracking-tight text-slate-800">
            Classes & Sections
          </h1>

          <p className="mt-1 text-sm text-slate-500">
            Manage grade levels, sections and class teacher assignments.
          </p>
        </div>

        {/* Both buttons in the same place */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={openAddSection}
            disabled={classes.length === 0}
            className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-red-600 hover:text-white disabled:cursor-not-allowed disabled:opacity-50"
          >
            <Plus size={16} />
            Assign Teacher
          </button>

          <button
            type="button"
            onClick={() => {
              setClassForm(emptyClassForm);
              setError("");
              setModal("class");
            }}
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-amber-500 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-amber-600"
          >
            <Plus size={16} />
            Add Class
          </button>
        </div>
      </div>

      {/* Summary Metrics */}
      <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">
        {metrics.map(({ label, value, icon: Icon }) => (
          <div
            key={label}
            className="rounded-xl border border-slate-200 bg-white p-4"
          >
            <div className="flex items-center justify-between">
              <span className="text-sm text-slate-500">{label}</span>
              <div className="rounded-lg bg-amber-50 p-2 text-amber-700">
                <Icon size={18} />
              </div>
            </div>

            <p className="mt-3 text-2xl font-semibold text-slate-800">
              {value}
            </p>
          </div>
        ))}
      </div>

      {/* Academic Session */}
      <AdminCard heading="Academic session">
        <AdminDetails
          items={[
            ["Active academic year", "2026–2027"],
            ["Terms", "First Term · Second Term · Final Term"],
            ["Session status", "Active"],
          ]}
        />
      </AdminCard>

      {/* Main Table */}
      <section className="overflow-hidden rounded-xl border border-slate-200 bg-white">
        <div className="flex flex-col justify-between gap-3 border-b border-slate-200 p-4 sm:flex-row sm:items-center">
          <div>
            <h2 className="font-semibold text-slate-800">
              Class & Section Directory
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              Each row represents a section belonging to a class.
            </p>
          </div>

          <div className="relative w-full sm:max-w-xs">
            <Search
              size={16}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            />

            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search class, section, teacher..."
              className="w-full rounded-lg border border-slate-200 py-2.5 pl-9 pr-3 text-sm outline-none transition focus:border-amber-500 focus:ring-2 focus:ring-amber-100"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[900px] text-left text-sm">
            <thead className="bg-slate-50">
              <tr className="text-xs uppercase tracking-wide text-slate-500">
                <th className="px-5 py-3.5 font-semibold">Class / Grade</th>
                <th className="px-5 py-3.5 font-semibold">Section</th>
                <th className="px-5 py-3.5 font-semibold">Class Teacher</th>
                <th className="px-5 py-3.5 font-semibold">Room</th>
                <th className="px-5 py-3.5 font-semibold">Students</th>
                <th className="px-5 py-3.5 font-semibold">Capacity</th>
                <th className="px-5 py-3.5 text-right font-semibold">
                  Actions
                </th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {tableRows.map((row) => (
                <tr
                  key={`${row.classId}-${row.sectionId ?? "empty"}`}
                  className="transition hover:bg-slate-50/70"
                >
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-2.5">
                      <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-amber-50 text-amber-700">
                        <GraduationCap size={18} />
                      </div>
                      <span className="font-semibold text-slate-800">
                        {row.className}
                      </span>
                    </div>
                  </td>

                  <td className="px-5 py-4">
                    {row.sectionName ? (
                      <span className="inline-flex min-w-8 items-center justify-center rounded-md border border-slate-200 bg-white px-2.5 py-1 text-xs font-semibold text-slate-700">
                        {row.sectionName}
                      </span>
                    ) : (
                      <span className="text-xs text-slate-400">No section</span>
                    )}
                  </td>

                  <td className="px-5 py-4">
                    {row.teacherId ? (
                      <div className="flex items-center gap-2">
                        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-100 text-xs font-semibold text-slate-600">
                          {getTeacherName(row.teacherId)
                            .split(" ")
                            .map((part) => part[0])
                            .slice(0, 2)
                            .join("")}
                        </div>
                        <span className="text-slate-700">
                          {getTeacherName(row.teacherId)}
                        </span>
                      </div>
                    ) : (
                      <span className="text-xs text-slate-400">
                        Not assigned
                      </span>
                    )}
                  </td>

                  <td className="px-5 py-4 text-slate-600">
                    {row.room || "—"}
                  </td>

                  <td className="px-5 py-4">
                    {row.sectionId ? (
                      <span className="font-medium text-slate-700">
                        {row.students}
                      </span>
                    ) : (
                      "—"
                    )}
                  </td>

                  <td className="px-5 py-4 text-slate-600">
                    {row.capacity || "—"}
                  </td>

                  <td className="px-5 py-4">
                    <div className="flex justify-end gap-1">
                      {row.sectionId ? (
                        <>
                          <button
                            type="button"
                            onClick={() => openEditSection(row)}
                            title="Edit section and teacher"
                            className="rounded-lg p-2 text-slate-400 transition hover:bg-amber-50 hover:text-amber-700"
                          >
                            <Pencil size={16} />
                          </button>

                          <button
                            type="button"
                            onClick={() =>
                              handleDeleteSection(row.classId, row.sectionId)
                            }
                            title="Delete section"
                            className="rounded-lg p-2 text-slate-400 transition hover:bg-red-50 hover:text-red-600"
                          >
                            <Trash2 size={16} />
                          </button>
                        </>
                      ) : (
                        <>
                          <button
                            type="button"
                            onClick={() => {
                              setSectionForm({
                                ...emptySectionForm,
                                classId: String(row.classId),
                              });
                              setEditingSection(null);
                              setError("");
                              setModal("section");
                            }}
                            className="rounded-lg px-2.5 py-2 text-xs font-semibold text-amber-700 hover:bg-amber-50"
                          >
                            <Plus size={14} className="mr-1 inline" />
                            Add Section
                          </button>

                          <button
                            type="button"
                            onClick={() => handleDeleteClass(row.classId)}
                            title="Delete class"
                            className="rounded-lg p-2 text-slate-400 transition hover:bg-red-50 hover:text-red-600"
                          >
                            <Trash2 size={16} />
                          </button>
                        </>
                      )}
                    </div>
                  </td>
                </tr>
              ))}

              {tableRows.length === 0 && (
                <tr>
                  <td colSpan="7" className="px-5 py-12 text-center">
                    <Search size={25} className="mx-auto text-slate-300" />
                    <p className="mt-2 font-medium text-slate-600">
                      No records found
                    </p>
                    <p className="mt-1 text-xs text-slate-400">
                      Try another search term.
                    </p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="flex flex-col gap-2 border-t border-slate-200 bg-slate-50 px-5 py-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-slate-500">
            Showing {tableRows.length} records
          </p>
          <p className="text-xs text-slate-500">
            {classes.length} classes · {totalSections} sections
          </p>
        </div>
      </section>

      {/* Subjects */}
      <AdminCard heading="Subjects">
        <div className="flex flex-wrap gap-2">
          {subjects.map((subject) => (
            <span
              key={subject}
              className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-700"
            >
              <BookOpen size={14} className="text-amber-600" />
              {subject}
            </span>
          ))}
        </div>
      </AdminCard>

      {/* Add Class Modal */}
      {modal === "class" && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) closeModal();
          }}
        >
          <div className="w-full max-w-md overflow-hidden rounded-xl bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
              <div>
                <h2 className="font-semibold text-slate-800">Add New Class</h2>
                <p className="mt-1 text-xs text-slate-500">
                  Create a new grade or class level.
                </p>
              </div>

              <button
                type="button"
                onClick={closeModal}
                className="rounded-lg p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
              >
                <X size={19} />
              </button>
            </div>

            <form onSubmit={handleAddClass} className="space-y-5 p-5">
              <div>
                <label className="mb-1.5 block text-sm font-medium text-slate-700">
                  Class / Grade Name <span className="text-red-500">*</span>
                </label>

                <input
                  autoFocus
                  value={classForm.name}
                  onChange={(event) =>
                    setClassForm({ name: event.target.value })
                  }
                  placeholder="e.g. Grade 5"
                  className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none transition focus:border-amber-500 focus:ring-2 focus:ring-amber-100"
                />

                <p className="mt-1.5 text-xs text-slate-400">
                  Example: Nursery, LKG, UKG or Grade 1.
                </p>
              </div>

              {error && (
                <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-600">
                  {error}
                </p>
              )}

              <div className="flex justify-end gap-2 border-t border-slate-100 pt-4">
                <button
                  type="button"
                  onClick={closeModal}
                  className="rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-medium text-slate-600 hover:bg-slate-50"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-lg bg-amber-500 px-4 py-2.5 text-sm font-semibold text-white hover:bg-amber-600"
                >
                  <Plus size={16} />
                  Add Class
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Add / Edit Section Modal */}
      {modal === "section" && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) closeModal();
          }}
        >
          <div className="w-full max-w-lg overflow-hidden rounded-xl bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
              <div>
                <h2 className="font-semibold text-slate-800">
                  {editingSection ? "Edit Section" : "Add New Section"}
                </h2>
                <p className="mt-1 text-xs text-slate-500">
                  Select a class, create its section and assign a class teacher.
                </p>
              </div>

              <button
                type="button"
                onClick={closeModal}
                className="rounded-lg p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
              >
                <X size={19} />
              </button>
            </div>

            <form onSubmit={handleSaveSection} className="space-y-4 p-5">
              <div>
                <label className="mb-1.5 block text-sm font-medium text-slate-700">
                  Select Class / Grade <span className="text-red-500">*</span>
                </label>

                <select
                  value={sectionForm.classId}
                  onChange={(event) =>
                    setSectionForm({
                      ...sectionForm,
                      classId: event.target.value,
                    })
                  }
                  className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none transition focus:border-amber-500 focus:ring-2 focus:ring-amber-100"
                >
                  <option value="">Choose a class</option>
                  {classes.map((item) => (
                    <option key={item.id} value={item.id}>
                      {item.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-slate-700">
                    Section Name <span className="text-red-500">*</span>
                  </label>

                  <input
                    autoFocus
                    value={sectionForm.name}
                    onChange={(event) =>
                      setSectionForm({
                        ...sectionForm,
                        name: event.target.value,
                      })
                    }
                    placeholder="e.g. A"
                    maxLength={10}
                    className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm uppercase outline-none transition focus:border-amber-500 focus:ring-2 focus:ring-amber-100"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-sm font-medium text-slate-700">
                    Class Teacher <span className="text-red-500">*</span>
                  </label>

                  <select
                    value={sectionForm.teacherId}
                    onChange={(event) =>
                      setSectionForm({
                        ...sectionForm,
                        teacherId: event.target.value,
                      })
                    }
                    className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none transition focus:border-amber-500 focus:ring-2 focus:ring-amber-100"
                  >
                    <option value="">Select teacher</option>
                    {teachers.map((teacher) => (
                      <option key={teacher.id} value={teacher.id}>
                        {teacher.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="mb-1.5 block text-sm font-medium text-slate-700">
                    Room Number <span className="text-red-500">*</span>
                  </label>

                  <input
                    value={sectionForm.room}
                    onChange={(event) =>
                      setSectionForm({
                        ...sectionForm,
                        room: event.target.value,
                      })
                    }
                    placeholder="e.g. 501"
                    className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none transition focus:border-amber-500 focus:ring-2 focus:ring-amber-100"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-sm font-medium text-slate-700">
                    Student Capacity
                  </label>

                  <input
                    type="number"
                    min="1"
                    value={sectionForm.capacity}
                    onChange={(event) =>
                      setSectionForm({
                        ...sectionForm,
                        capacity: event.target.value,
                      })
                    }
                    className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none transition focus:border-amber-500 focus:ring-2 focus:ring-amber-100"
                  />
                </div>
              </div>

              {/* Teacher assignment explanation */}
              <div className="flex items-start gap-2 rounded-lg border border-amber-100 bg-amber-50/70 p-3">
                <UserRound
                  size={17}
                  className="mt-0.5 shrink-0 text-amber-700"
                />
                <p className="text-xs leading-5 text-slate-600">
                  The selected teacher will be assigned as the class teacher for
                  this specific grade and section.
                </p>
              </div>

              {error && (
                <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-600">
                  {error}
                </p>
              )}

              <div className="flex justify-end gap-2 border-t border-slate-100 pt-4">
                <button
                  type="button"
                  onClick={closeModal}
                  className="rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-medium text-slate-600 hover:bg-slate-50"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-lg bg-amber-500 px-4 py-2.5 text-sm font-semibold text-white hover:bg-amber-600"
                >
                  <Check size={16} />
                  {editingSection ? "Save Changes" : "Add Section"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
