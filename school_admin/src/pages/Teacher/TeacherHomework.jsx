import React, { useMemo, useState } from "react";
import {
  Plus,
  Search,
  BookOpen,
  ClipboardList,
  Clock,
  CheckCircle2,
  FileText,
  CalendarDays,
  Users,
  X,
  Eye,
  Pencil,
  Trash2,
  Download,
  Filter,
  AlertCircle,
} from "lucide-react";

const initialAssignments = [
  {
    id: 1,
    title: "Algebraic Expressions",
    subject: "Mathematics",
    className: "Grade 8",
    section: "A",
    type: "Homework",
    assignedDate: "2026-12-20",
    dueDate: "2026-12-26",
    status: "Published",
    description:
      "Complete exercises 1 to 10 from Chapter 4. Show all calculation steps.",
    totalStudents: 32,
    submitted: 24,
    late: 2,
  },
  {
    id: 2,
    title: "Human Body Systems",
    subject: "Science",
    className: "Grade 9",
    section: "B",
    type: "Assignment",
    assignedDate: "2026-12-19",
    dueDate: "2026-12-28",
    status: "Published",
    description:
      "Prepare a short report about the major systems of the human body.",
    totalStudents: 35,
    submitted: 18,
    late: 0,
  },
  {
    id: 3,
    title: "Geometry Practice",
    subject: "Mathematics",
    className: "Grade 10",
    section: "A",
    type: "Homework",
    assignedDate: "2026-12-18",
    dueDate: "2026-12-22",
    status: "Published",
    description: "Solve the questions from the geometry worksheet.",
    totalStudents: 30,
    submitted: 27,
    late: 3,
  },
  {
    id: 4,
    title: "Plant Cell Diagram",
    subject: "Science",
    className: "Grade 7",
    section: "A",
    type: "Assignment",
    assignedDate: "2026-12-23",
    dueDate: "2026-12-30",
    status: "Draft",
    description: "Draw and label a complete plant cell diagram.",
    totalStudents: 28,
    submitted: 0,
    late: 0,
  },
  {
    id: 5,
    title: "Linear Equations",
    subject: "Mathematics",
    className: "Grade 8",
    section: "A",
    type: "Homework",
    assignedDate: "2026-12-15",
    dueDate: "2026-12-20",
    status: "Published",
    description: "Solve all the questions from Exercise 5.2.",
    totalStudents: 32,
    submitted: 32,
    late: 1,
  },
  {
    id: 6,
    title: "Chemical Reactions",
    subject: "Science",
    className: "Grade 10",
    section: "A",
    type: "Assignment",
    assignedDate: "2026-12-21",
    dueDate: "2027-01-02",
    status: "Published",
    description: "Explain different types of chemical reactions with examples.",
    totalStudents: 30,
    submitted: 12,
    late: 0,
  },
];

const students = [
  {
    id: "ST-001",
    name: "Aarav Sharma",
    status: "Submitted",
    submittedOn: "2026-12-22",
  },
  {
    id: "ST-002",
    name: "Sita Thapa",
    status: "Submitted",
    submittedOn: "2026-12-22",
  },
  { id: "ST-003", name: "Bibek Karki", status: "Pending", submittedOn: "-" },
  {
    id: "ST-004",
    name: "Anisha Rai",
    status: "Late",
    submittedOn: "2026-12-23",
  },
  {
    id: "ST-005",
    name: "Rohan Bista",
    status: "Submitted",
    submittedOn: "2026-12-21",
  },
  { id: "ST-006", name: "Prakriti Joshi", status: "Pending", submittedOn: "-" },
];

const classOptions = ["Grade 7", "Grade 8", "Grade 9", "Grade 10"];
const sectionOptions = ["A", "B"];
const subjectOptions = ["Mathematics", "Science"];

const emptyForm = {
  title: "",
  subject: "Mathematics",
  className: "Grade 8",
  section: "A",
  type: "Homework",
  assignedDate: "2026-12-23",
  dueDate: "",
  description: "",
  status: "Draft",
};

function formatDate(date) {
  if (!date || date === "-") return "-";
  return new Date(`${date}T00:00:00`).toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

function StatusBadge({ status }) {
  const styles = {
    Published: "bg-emerald-50 text-emerald-700",
    Draft: "bg-gray-100 text-gray-600",
    Submitted: "bg-emerald-50 text-emerald-700",
    Pending: "bg-amber-50 text-amber-700",
    Late: "bg-rose-50 text-rose-700",
  };

  return (
    <span
      className={`inline-flex rounded-md px-2.5 py-1 text-xs font-semibold ${styles[status] || "bg-gray-100 text-gray-600"}`}
    >
      {status}
    </span>
  );
}

export default function TeacherHomework() {
  const [assignments, setAssignments] = useState(initialAssignments);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [classFilter, setClassFilter] = useState("All");
  const [modalOpen, setModalOpen] = useState(false);
  const [detailsOpen, setDetailsOpen] = useState(false);
  const [selectedAssignment, setSelectedAssignment] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [studentSearch, setStudentSearch] = useState("");

  const published = assignments.filter((item) => item.status === "Published");
  const drafts = assignments.filter((item) => item.status === "Draft");
  const totalSubmissions = published.reduce(
    (sum, item) => sum + item.submitted,
    0,
  );
  const pendingReviews = published.reduce(
    (sum, item) => sum + Math.max(0, item.submitted - item.late),
    0,
  );

  const filteredAssignments = useMemo(() => {
    return assignments.filter((item) => {
      const matchesSearch =
        item.title.toLowerCase().includes(search.toLowerCase()) ||
        item.subject.toLowerCase().includes(search.toLowerCase());

      const matchesStatus =
        statusFilter === "All" || item.status === statusFilter;

      const matchesClass =
        classFilter === "All" || item.className === classFilter;

      return matchesSearch && matchesStatus && matchesClass;
    });
  }, [assignments, search, statusFilter, classFilter]);

  const updateForm = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const openCreateModal = () => {
    setEditingId(null);
    setForm({ ...emptyForm, assignedDate: "2026-12-23" });
    setModalOpen(true);
  };

  const openEditModal = (assignment) => {
    setEditingId(assignment.id);
    setForm({
      title: assignment.title,
      subject: assignment.subject,
      className: assignment.className,
      section: assignment.section,
      type: assignment.type,
      assignedDate: assignment.assignedDate,
      dueDate: assignment.dueDate,
      description: assignment.description,
      status: assignment.status,
    });
    setModalOpen(true);
  };

  const saveAssignment = (publish = false) => {
    if (!form.title.trim() || !form.dueDate || !form.description.trim()) {
      alert("Please fill in the title, due date and instructions.");
      return;
    }

    if (form.dueDate < form.assignedDate) {
      alert("Due date cannot be earlier than the assigned date.");
      return;
    }

    const status = publish ? "Published" : form.status;

    if (editingId) {
      setAssignments((prev) =>
        prev.map((item) =>
          item.id === editingId ? { ...item, ...form, status } : item,
        ),
      );
    } else {
      setAssignments((prev) => [
        {
          ...form,
          id: Date.now(),
          status,
          totalStudents: 0,
          submitted: 0,
          late: 0,
        },
        ...prev,
      ]);
    }

    setModalOpen(false);
    setEditingId(null);
    setForm(emptyForm);
  };

  const deleteAssignment = (id) => {
    if (!window.confirm("Are you sure you want to delete this assignment?"))
      return;
    setAssignments((prev) => prev.filter((item) => item.id !== id));
    if (selectedAssignment?.id === id) {
      setDetailsOpen(false);
      setSelectedAssignment(null);
    }
  };

  const viewDetails = (assignment) => {
    setSelectedAssignment(assignment);
    setStudentSearch("");
    setDetailsOpen(true);
  };

  const visibleStudents = students.filter((student) =>
    student.name.toLowerCase().includes(studentSearch.toLowerCase()),
  );

  return (
    <div className="min-h-screen bg-[#f8f9fb] p-5 sm:p-7">
      <div className="mx-auto max-w-7xl space-y-6">
        {/* Header */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <p className="mb-1 text-sm text-gray-500">
              Teacher Portal / Homework & Assignments
            </p>
            <h1 className="text-2xl font-bold text-gray-900">
              Homework & Assignments
            </h1>
            <p className="mt-1 text-sm text-gray-500">
              Create assignments, manage homework and track student submissions.
            </p>
          </div>

          <button
            onClick={openCreateModal}
            className="inline-flex items-center justify-center gap-2 rounded-md bg-orange-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-orange-700"
          >
            <Plus size={17} />
            Create Assignment
          </button>
        </div>

        {/* Metrics */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <MetricCard
            icon={ClipboardList}
            label="Total Assignments"
            value={assignments.length}
            detail="All created assignments"
            color="bg-blue-50 text-blue-700"
          />
          <MetricCard
            icon={CheckCircle2}
            label="Published"
            value={published.length}
            detail="Visible to students"
            color="bg-emerald-50 text-emerald-700"
          />
          <MetricCard
            icon={FileText}
            label="Drafts"
            value={drafts.length}
            detail="Not yet published"
            color="bg-gray-100 text-gray-700"
          />
          <MetricCard
            icon={Users}
            label="Submissions Received"
            value={totalSubmissions}
            detail="Across published assignments"
            color="bg-amber-50 text-amber-700"
          />
        </div>

        {/* Submission overview */}
        <section className="rounded-lg border border-gray-200 bg-white p-5">
          <div className="mb-4 flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
            <div>
              <h2 className="font-semibold text-gray-900">
                Submission Overview
              </h2>
              <p className="mt-1 text-xs text-gray-500">
                Overall student submission progress
              </p>
            </div>
            <span className="text-sm text-gray-500">
              {pendingReviews} submissions received (demo count)
            </span>
          </div>

          <div className="grid gap-5 sm:grid-cols-3">
            <div>
              <p className="text-xs text-gray-500">Students assigned</p>
              <p className="mt-1 text-xl font-bold text-gray-900">
                {published.reduce((sum, item) => sum + item.totalStudents, 0)}
              </p>
            </div>
            <div>
              <p className="text-xs text-gray-500">Submissions received</p>
              <p className="mt-1 text-xl font-bold text-emerald-700">
                {totalSubmissions}
              </p>
            </div>
            <div>
              <p className="text-xs text-gray-500">Awaiting submissions</p>
              <p className="mt-1 text-xl font-bold text-amber-700">
                {published.reduce(
                  (sum, item) =>
                    sum + Math.max(0, item.totalStudents - item.submitted),
                  0,
                )}
              </p>
            </div>
          </div>

          <div className="mt-5 h-2 overflow-hidden rounded-full bg-gray-100">
            <div
              className="h-full rounded-full bg-emerald-500"
              style={{
                width: `${
                  published.reduce((sum, item) => sum + item.totalStudents, 0)
                    ? (totalSubmissions /
                        published.reduce(
                          (sum, item) => sum + item.totalStudents,
                          0,
                        )) *
                      100
                    : 0
                }%`,
              }}
            />
          </div>
        </section>

        {/* Assignment table */}
        <section className="overflow-hidden rounded-lg border border-gray-200 bg-white">
          <div className="flex flex-col justify-between gap-4 border-b border-gray-200 p-5 xl:flex-row xl:items-center">
            <div>
              <h2 className="font-semibold text-gray-900">All Assignments</h2>
              <p className="mt-1 text-xs text-gray-500">
                Manage your homework and classroom assignments
              </p>
            </div>

            <div className="flex flex-col gap-2 sm:flex-row">
              <div className="relative">
                <Search
                  size={16}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                />
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search assignment..."
                  className="w-full rounded-md border border-gray-200 py-2 pl-9 pr-3 text-sm outline-none focus:border-gray-400 sm:w-52"
                />
              </div>

              <select
                value={classFilter}
                onChange={(e) => setClassFilter(e.target.value)}
                className="rounded-md border border-gray-200 px-3 py-2 text-sm text-gray-700 outline-none"
              >
                <option value="All">All Classes</option>
                {classOptions.map((item) => (
                  <option key={item}>{item}</option>
                ))}
              </select>

              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="rounded-md border border-gray-200 px-3 py-2 text-sm text-gray-700 outline-none"
              >
                <option value="All">All Status</option>
                <option value="Published">Published</option>
                <option value="Draft">Draft</option>
              </select>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[900px] text-left">
              <thead className="bg-gray-50 text-xs uppercase tracking-wide text-gray-500">
                <tr>
                  <th className="px-5 py-3 font-semibold">Assignment</th>
                  <th className="px-5 py-3 font-semibold">Class</th>
                  <th className="px-5 py-3 font-semibold">Assigned Date</th>
                  <th className="px-5 py-3 font-semibold">Due Date</th>
                  <th className="px-5 py-3 font-semibold">Submissions</th>
                  <th className="px-5 py-3 font-semibold">Status</th>
                  <th className="px-5 py-3 text-right font-semibold">
                    Actions
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-100">
                {filteredAssignments.map((item) => (
                  <tr key={item.id} className="transition hover:bg-gray-50">
                    <td className="px-5 py-4">
                      <p className="text-sm font-semibold text-gray-800">
                        {item.title}
                      </p>
                      <p className="mt-1 text-xs text-gray-500">
                        {item.subject} · {item.type}
                      </p>
                    </td>
                    <td className="px-5 py-4 text-sm text-gray-700">
                      {item.className} - {item.section}
                    </td>
                    <td className="whitespace-nowrap px-5 py-4 text-sm text-gray-600">
                      {formatDate(item.assignedDate)}
                    </td>
                    <td className="whitespace-nowrap px-5 py-4 text-sm text-gray-600">
                      {formatDate(item.dueDate)}
                    </td>
                    <td className="px-5 py-4">
                      {item.status === "Draft" ? (
                        <span className="text-xs text-gray-400">
                          Not published
                        </span>
                      ) : (
                        <>
                          <p className="text-sm font-semibold text-gray-800">
                            {item.submitted}/{item.totalStudents}
                          </p>
                          <div className="mt-1 h-1.5 w-24 overflow-hidden rounded-full bg-gray-100">
                            <div
                              className="h-full rounded-full bg-emerald-500"
                              style={{
                                width: `${item.totalStudents ? Math.min(100, (item.submitted / item.totalStudents) * 100) : 0}%`,
                              }}
                            />
                          </div>
                        </>
                      )}
                    </td>
                    <td className="px-5 py-4">
                      <StatusBadge status={item.status} />
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex justify-end gap-1">
                        <button
                          title="View details"
                          onClick={() => viewDetails(item)}
                          className="rounded-md p-2 text-gray-500 hover:bg-gray-100 hover:text-gray-900"
                        >
                          <Eye size={16} />
                        </button>
                        <button
                          title="Edit assignment"
                          onClick={() => openEditModal(item)}
                          className="rounded-md p-2 text-gray-500 hover:bg-gray-100 hover:text-blue-700"
                        >
                          <Pencil size={16} />
                        </button>
                        <button
                          title="Delete assignment"
                          onClick={() => deleteAssignment(item.id)}
                          className="rounded-md p-2 text-gray-500 hover:bg-rose-50 hover:text-rose-600"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}

                {filteredAssignments.length === 0 && (
                  <tr>
                    <td
                      colSpan="7"
                      className="px-5 py-12 text-center text-sm text-gray-500"
                    >
                      No assignments found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          <div className="border-t border-gray-200 px-5 py-3 text-xs text-gray-500">
            Showing {filteredAssignments.length} of {assignments.length}{" "}
            assignments
          </div>
        </section>
      </div>

      {/* Create / Edit Modal */}
      {modalOpen && (
        <Modal
          title={editingId ? "Edit Assignment" : "Create New Assignment"}
          onClose={() => setModalOpen(false)}
        >
          <div className="space-y-4">
            <div>
              <label className="mb-1.5 block text-sm font-medium text-gray-700">
                Assignment Title *
              </label>
              <input
                value={form.title}
                onChange={(e) => updateForm("title", e.target.value)}
                placeholder="e.g. Algebraic Expressions"
                className="w-full rounded-md border border-gray-200 px-3 py-2.5 text-sm outline-none focus:border-gray-400"
              />
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <FormField label="Assignment Type">
                <select
                  value={form.type}
                  onChange={(e) => updateForm("type", e.target.value)}
                  className="form-control"
                >
                  <option>Homework</option>
                  <option>Assignment</option>
                  <option>Classwork</option>
                  <option>Project</option>
                </select>
              </FormField>
              <FormField label="Subject">
                <select
                  value={form.subject}
                  onChange={(e) => updateForm("subject", e.target.value)}
                  className="form-control"
                >
                  {subjectOptions.map((item) => (
                    <option key={item}>{item}</option>
                  ))}
                </select>
              </FormField>
              <FormField label="Class">
                <select
                  value={form.className}
                  onChange={(e) => updateForm("className", e.target.value)}
                  className="form-control"
                >
                  {classOptions.map((item) => (
                    <option key={item}>{item}</option>
                  ))}
                </select>
              </FormField>
              <FormField label="Section">
                <select
                  value={form.section}
                  onChange={(e) => updateForm("section", e.target.value)}
                  className="form-control"
                >
                  {sectionOptions.map((item) => (
                    <option key={item}>{item}</option>
                  ))}
                </select>
              </FormField>
              <FormField label="Assigned Date">
                <input
                  type="date"
                  value={form.assignedDate}
                  onChange={(e) => updateForm("assignedDate", e.target.value)}
                  className="form-control"
                />
              </FormField>
              <FormField label="Due Date *">
                <input
                  type="date"
                  min={form.assignedDate}
                  value={form.dueDate}
                  onChange={(e) => updateForm("dueDate", e.target.value)}
                  className="form-control"
                />
              </FormField>
            </div>

            <div>
              <label className="mb-1.5 block text-sm font-medium text-gray-700">
                Instructions *
              </label>
              <textarea
                rows="4"
                value={form.description}
                onChange={(e) => updateForm("description", e.target.value)}
                placeholder="Write homework instructions..."
                className="w-full resize-none rounded-md border border-gray-200 px-3 py-2.5 text-sm outline-none focus:border-gray-400"
              />
            </div>

            <div className="flex flex-col-reverse justify-end gap-2 border-t border-gray-100 pt-4 sm:flex-row">
              <button
                onClick={() => saveAssignment(false)}
                className="rounded-md border border-gray-200 px-4 py-2.5 text-sm font-semibold text-gray-700 hover:bg-gray-50"
              >
                Save as Draft
              </button>
              <button
                onClick={() => saveAssignment(true)}
                className="rounded-md bg-orange-500 px-4 py-2.5 text-sm font-semibold text-white hover:bg-orange-600"
              >
                {editingId ? "Update & Publish" : "Publish Assignment"}
              </button>
            </div>
          </div>
        </Modal>
      )}

      {/* Assignment Details Modal */}
      {detailsOpen && selectedAssignment && (
        <Modal
          title="Assignment Details"
          onClose={() => setDetailsOpen(false)}
          wide
        >
          <div className="space-y-5">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="text-lg font-bold text-gray-900">
                  {selectedAssignment.title}
                </h3>
                <StatusBadge status={selectedAssignment.status} />
              </div>
              <p className="mt-1 text-sm text-gray-500">
                {selectedAssignment.subject} · {selectedAssignment.className} -{" "}
                {selectedAssignment.section} · {selectedAssignment.type}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              <DetailItem
                label="Assigned Date"
                value={formatDate(selectedAssignment.assignedDate)}
              />
              <DetailItem
                label="Due Date"
                value={formatDate(selectedAssignment.dueDate)}
              />
              <DetailItem
                label="Total Students"
                value={selectedAssignment.totalStudents}
              />
              <DetailItem
                label="Submitted"
                value={selectedAssignment.submitted}
              />
              <DetailItem
                label="Pending"
                value={Math.max(
                  0,
                  selectedAssignment.totalStudents -
                    selectedAssignment.submitted,
                )}
              />
              <DetailItem label="Late" value={selectedAssignment.late} />
            </div>

            <div>
              <h4 className="mb-2 text-sm font-semibold text-gray-800">
                Instructions
              </h4>
              <p className="rounded-md bg-gray-50 p-4 text-sm leading-6 text-gray-600">
                {selectedAssignment.description}
              </p>
            </div>

            <div>
              <div className="mb-3 flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
                <h4 className="text-sm font-semibold text-gray-800">
                  Student Submissions
                </h4>
                <div className="relative">
                  <Search
                    size={14}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                  />
                  <input
                    value={studentSearch}
                    onChange={(e) => setStudentSearch(e.target.value)}
                    placeholder="Search student..."
                    className="rounded-md border border-gray-200 py-2 pl-8 pr-3 text-xs outline-none focus:border-gray-400"
                  />
                </div>
              </div>

              <div className="overflow-x-auto rounded-md border border-gray-200">
                <table className="w-full min-w-[500px] text-left">
                  <thead className="bg-gray-50 text-xs text-gray-500">
                    <tr>
                      <th className="px-4 py-3 font-semibold">Student</th>
                      <th className="px-4 py-3 font-semibold">Student ID</th>
                      <th className="px-4 py-3 font-semibold">Submitted On</th>
                      <th className="px-4 py-3 font-semibold">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {visibleStudents.map((student) => (
                      <tr key={student.id}>
                        <td className="px-4 py-3 text-sm font-medium text-gray-800">
                          {student.name}
                        </td>
                        <td className="px-4 py-3 text-xs text-gray-500">
                          {student.id}
                        </td>
                        <td className="px-4 py-3 text-xs text-gray-500">
                          {formatDate(student.submittedOn)}
                        </td>
                        <td className="px-4 py-3">
                          <StatusBadge status={student.status} />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="mt-2 text-xs text-gray-400">
                Student submission rows are sample data for demonstration.
              </p>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
}

function MetricCard({ icon: Icon, label, value, detail, color }) {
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

function Modal({ title, onClose, children, wide = false }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
      <div
        className={`max-h-[90vh] w-full overflow-y-auto rounded-lg bg-white shadow-xl ${wide ? "max-w-3xl" : "max-w-2xl"}`}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-gray-200 bg-white px-5 py-4">
          <h2 className="font-semibold text-gray-900">{title}</h2>
          <button
            onClick={onClose}
            className="rounded-md p-1.5 text-gray-500 hover:bg-gray-100"
          >
            <X size={19} />
          </button>
        </div>
        <div className="p-5">{children}</div>
      </div>
    </div>
  );
}

function FormField({ label, children }) {
  return (
    <div>
      <label className="mb-1.5 block text-sm font-medium text-gray-700">
        {label}
      </label>
      {React.cloneElement(children, {
        className: `${children.props.className || ""} form-control`,
      })}
    </div>
  );
}

function DetailItem({ label, value }) {
  return (
    <div className="rounded-md border border-gray-200 p-3">
      <p className="text-xs text-gray-500">{label}</p>
      <p className="mt-1 text-sm font-semibold text-gray-800">{value}</p>
    </div>
  );
}
