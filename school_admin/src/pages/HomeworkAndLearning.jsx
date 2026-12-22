import { useState, useMemo } from "react";

const initialHomework = [
  {
    id: 1,
    title: "Algebra Worksheet",
    subject: "Mathematics",
    grade: "10",
    section: "A",
    due: "2025-06-10",
    teacher: "Mr. Sharma",
    status: "Active",
  },
  {
    id: 2,
    title: "Cell Diagram Lab",
    subject: "Science",
    grade: "10",
    section: "A",
    due: "2025-06-12",
    teacher: "Ms. Thapa",
    status: "Active",
  },
  {
    id: 3,
    title: "Essay: My Hero",
    subject: "English",
    grade: "10",
    section: "B",
    due: "2025-06-15",
    teacher: "Mrs. Gupta",
    status: "Active",
  },
  {
    id: 4,
    title: "Fractions Quiz",
    subject: "Mathematics",
    grade: "9",
    section: "A",
    due: "2025-06-08",
    teacher: "Mr. Sharma",
    status: "Closed",
  },
  {
    id: 5,
    title: "Photosynthesis Notes",
    subject: "Science",
    grade: "9",
    section: "B",
    due: "2025-06-14",
    teacher: "Ms. Thapa",
    status: "Active",
  },
  {
    id: 6,
    title: "Grammar Exercises",
    subject: "English",
    grade: "10",
    section: "A",
    due: "2025-06-11",
    teacher: "Mrs. Gupta",
    status: "Active",
  },
];

const grades = ["9", "10", "11", "12"];
const sections = ["A", "B", "C"];
const subjects = [
  "Mathematics",
  "Science",
  "English",
  "Social Studies",
  "Computer",
];

const statusStyles = {
  Active: "bg-emerald-50 text-emerald-700 ring-emerald-200",
  Closed: "bg-gray-100 text-gray-600 ring-gray-200",
};

function Select({ label, value, onChange, options }) {
  return (
    <div className="flex flex-col gap-1">
      <label className="text-xs font-medium text-gray-500 uppercase tracking-wide">
        {label}
      </label>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="min-w-[130px] rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm text-gray-700 shadow-sm outline-none transition focus:border-orange-400 focus:ring-2 focus:ring-orange-100"
      >
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
    </div>
  );
}

function Field({ label, children }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-xs font-medium text-gray-600 uppercase tracking-wide">
        {label}
      </label>
      {children}
    </div>
  );
}

const inputCls =
  "w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm text-gray-700 shadow-sm outline-none transition focus:border-orange-400 focus:ring-2 focus:ring-orange-100";

function AddHomeworkModal({ onClose, onSave }) {
  const [form, setForm] = useState({
    title: "",
    subject: subjects[0],
    grade: grades[0],
    section: sections[0],
    due: "",
    teacher: "",
    description: "",
  });

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.title.trim() || !form.due) {
      alert("Please fill in homework title and due date.");
      return;
    }
    onSave({
      id: Date.now(),
      title: form.title.trim(),
      subject: form.subject,
      grade: form.grade,
      section: form.section,
      due: form.due,
      teacher: form.teacher.trim() || "—",
      status: "Active",
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
      <div className="w-full max-w-lg rounded-2xl bg-white shadow-2xl">
        {/* Modal header */}
        <div className="flex items-center justify-between border-b border-gray-200 px-6 py-4">
          <div>
            <h2 className="text-lg font-semibold text-gray-800">
              Add Homework
            </h2>
            <p className="text-xs text-gray-500">
              Assign homework to a grade and section.
            </p>
          </div>
          <button
            onClick={onClose}
            className="rounded-lg p-1.5 text-gray-400 transition hover:bg-gray-100 hover:text-gray-600"
          >
            ✕
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4 px-6 py-5">
          <Field label="Homework Title">
            <input
              className={inputCls}
              placeholder="e.g. Algebra Worksheet"
              value={form.title}
              onChange={set("title")}
            />
          </Field>

          <Field label="Description (optional)">
            <textarea
              rows={2}
              className={inputCls}
              placeholder="Details about the assignment..."
              value={form.description}
              onChange={set("description")}
            />
          </Field>

          <div className="grid grid-cols-2 gap-4">
            <Field label="Subject">
              <select
                className={inputCls}
                value={form.subject}
                onChange={set("subject")}
              >
                {subjects.map((s) => (
                  <option key={s}>{s}</option>
                ))}
              </select>
            </Field>
            <Field label="Due Date">
              <input
                type="date"
                className={inputCls}
                value={form.due}
                onChange={set("due")}
              />
            </Field>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <Field label="Grade">
              <select
                className={inputCls}
                value={form.grade}
                onChange={set("grade")}
              >
                {grades.map((g) => (
                  <option key={g}>{g}</option>
                ))}
              </select>
            </Field>
            <Field label="Section">
              <select
                className={inputCls}
                value={form.section}
                onChange={set("section")}
              >
                {sections.map((s) => (
                  <option key={s}>{s}</option>
                ))}
              </select>
            </Field>
          </div>

          <Field label="Assigned By (Teacher)">
            <input
              className={inputCls}
              placeholder="e.g. Mr. Sharma"
              value={form.teacher}
              onChange={set("teacher")}
            />
          </Field>

          {/* Footer buttons */}
          <div className="flex justify-end gap-3 border-t border-gray-100 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-gray-200 px-4 py-2 text-sm font-medium text-gray-600 transition hover:bg-gray-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-lg bg-orange-500 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-orange-600"
            >
              Assign Homework
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export function HomeworkAndLearning() {
  const [homework, setHomework] = useState(initialHomework);
  const [grade, setGrade] = useState("All");
  const [section, setSection] = useState("All");
  const [showModal, setShowModal] = useState(false);

  const filtered = useMemo(() => {
    return homework.filter((h) => {
      const gMatch = grade === "All" || h.grade === grade;
      const sMatch = section === "All" || h.section === section;
      return gMatch && sMatch;
    });
  }, [homework, grade, section]);

  const handleSave = (newHw) => setHomework((prev) => [newHw, ...prev]);

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800">
      {/* Header */}
      <header className="border-b border-gray-200 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-orange-500 text-sm font-bold text-white">
              H
            </div>
            <span className="text-lg font-semibold text-gray-800">
              Homework Board
            </span>
          </div>
          <span className="text-sm text-gray-500">
            Class Assignment Manager
          </span>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6 py-8">
        {/* Title + Add button */}
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-800">
              Assigned Homework
            </h1>
            <p className="text-sm text-gray-500">
              Homework assigned to each grade and section.
            </p>
          </div>
          <button
            onClick={() => setShowModal(true)}
            className="inline-flex items-center gap-2 rounded-lg bg-orange-500 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-orange-600"
          >
            <span className="text-base leading-none">+</span> Add Homework
          </button>
        </div>

        {/* Filters */}
        <div className="mb-6 flex flex-wrap items-end gap-4 rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
          <Select
            label="Grade"
            value={grade}
            onChange={setGrade}
            options={["All", ...grades]}
          />
          <Select
            label="Section"
            value={section}
            onChange={setSection}
            options={["All", ...sections]}
          />
          <div className="ml-auto text-sm text-gray-500">
            Showing{" "}
            <span className="font-semibold text-gray-800">
              {filtered.length}
            </span>{" "}
            of {homework.length}
          </div>
        </div>

        {/* Table */}
        <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-200 bg-gray-50 text-left text-xs uppercase tracking-wide text-gray-500">
                  <th className="px-5 py-3 font-semibold">Homework</th>
                  <th className="px-5 py-3 font-semibold">Subject</th>
                  <th className="px-5 py-3 font-semibold">Grade</th>
                  <th className="px-5 py-3 font-semibold">Section</th>
                  <th className="px-5 py-3 font-semibold">Assigned By</th>
                  <th className="px-5 py-3 font-semibold">Due Date</th>
                  <th className="px-5 py-3 font-semibold">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {filtered.length === 0 ? (
                  <tr>
                    <td
                      colSpan={7}
                      className="px-5 py-12 text-center text-sm text-gray-400"
                    >
                      No homework found for this grade and section.
                    </td>
                  </tr>
                ) : (
                  filtered.map((h) => (
                    <tr key={h.id} className="transition hover:bg-gray-50">
                      <td className="px-5 py-3.5 font-medium text-gray-800">
                        {h.title}
                      </td>
                      <td className="px-5 py-3.5 text-gray-600">{h.subject}</td>
                      <td className="px-5 py-3.5 text-gray-600">{h.grade}</td>
                      <td className="px-5 py-3.5 text-gray-600">{h.section}</td>
                      <td className="px-5 py-3.5 text-gray-600">{h.teacher}</td>
                      <td className="px-5 py-3.5 text-gray-600">{h.due}</td>
                      <td className="px-5 py-3.5">
                        <span
                          className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium ring-1 ring-inset ${statusStyles[h.status]}`}
                        >
                          {h.status}
                        </span>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </main>

      {/* Modal */}
      {showModal && (
        <AddHomeworkModal
          onClose={() => setShowModal(false)}
          onSave={handleSave}
        />
      )}
    </div>
  );
}
