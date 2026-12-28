import React, { useState, useMemo } from "react";
import {
  Megaphone,
  Plus,
  Search,
  Bell,
  Pin,
  Calendar,
  Clock,
  Users,
  Trash2,
  Pencil,
  X,
  Send,
  Filter,
  ChevronDown,
  AlertCircle,
  CheckCircle2,
  BookOpen,
  Eye,
} from "lucide-react";

/* ---------------- MOCK DATA ---------------- */
const initialNotices = [
  {
    id: 1,
    title: "Mid-Term Exam Schedule Released",
    message:
      "The mid-term examination schedule for Class 10-A has been published. Please check the timetable and inform students accordingly.",
    category: "Exam",
    audience: "Students",
    priority: "High",
    date: "2026-01-10",
    time: "09:00 AM",
    pinned: true,
    status: "Published",
    author: "Mrs. Sharma",
  },
  {
    id: 2,
    title: "Parent-Teacher Meeting",
    message:
      "PTM is scheduled for Saturday, 20th January. Parents are requested to attend between 10 AM and 1 PM.",
    category: "Event",
    audience: "Parents",
    priority: "Medium",
    date: "2026-01-20",
    time: "10:00 AM",
    pinned: false,
    status: "Published",
    author: "Mr. Verma",
  },
  {
    id: 3,
    title: "Science Lab Maintenance",
    message:
      "The science laboratory will remain closed on Friday for equipment maintenance. Practical classes are rescheduled.",
    category: "General",
    audience: "Students",
    priority: "Low",
    date: "2026-01-12",
    time: "08:30 AM",
    pinned: false,
    status: "Draft",
    author: "Ms. Patel",
  },
  {
    id: 4,
    title: "Holiday Notice – Republic Day",
    message:
      "The school will remain closed on 26th January on account of Republic Day. Flag hoisting will be held on 25th at 8 AM.",
    category: "Holiday",
    audience: "All",
    priority: "Medium",
    date: "2026-01-26",
    time: "All Day",
    pinned: false,
    status: "Published",
    author: "Principal",
  },
];

const categoryStyles = {
  Exam: "bg-blue-50 text-blue-700 border-blue-200",
  Event: "bg-purple-50 text-purple-700 border-purple-200",
  Holiday: "bg-emerald-50 text-emerald-700 border-emerald-200",
  General: "bg-gray-50 text-gray-700 border-gray-200",
  Urgent: "bg-red-50 text-red-700 border-red-200",
};

const priorityStyles = {
  High: "bg-red-50 text-red-600 border-red-200",
  Medium: "bg-amber-50 text-amber-600 border-amber-200",
  Low: "bg-emerald-50 text-emerald-600 border-emerald-200",
};

/* ---------------- COMPONENT ---------------- */
const NoticeAnnouncement = () => {
  const [notices, setNotices] = useState(initialNotices);
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [showModal, setShowModal] = useState(false);
  const [editingNotice, setEditingNotice] = useState(null);
  const [viewNotice, setViewNotice] = useState(null);

  const [form, setForm] = useState({
    title: "",
    message: "",
    category: "General",
    audience: "All",
    priority: "Medium",
    date: "",
    time: "",
    status: "Published",
    pinned: false,
  });

  /* ---- filtered notices ---- */
  const filtered = useMemo(() => {
    return notices
      .filter((n) => {
        const matchSearch =
          n.title.toLowerCase().includes(search.toLowerCase()) ||
          n.message.toLowerCase().includes(search.toLowerCase());
        const matchCat =
          categoryFilter === "All" || n.category === categoryFilter;
        return matchSearch && matchCat;
      })
      .sort((a, b) => (b.pinned ? 1 : 0) - (a.pinned ? 1 : 0));
  }, [notices, search, categoryFilter]);

  /* ---- stats ---- */
  const stats = useMemo(() => {
    return {
      total: notices.length,
      published: notices.filter((n) => n.status === "Published").length,
      drafts: notices.filter((n) => n.status === "Draft").length,
      pinned: notices.filter((n) => n.pinned).length,
    };
  }, [notices]);

  /* ---- handlers ---- */
  const openAddModal = () => {
    setEditingNotice(null);
    setForm({
      title: "",
      message: "",
      category: "General",
      audience: "All",
      priority: "Medium",
      date: "",
      time: "",
      status: "Published",
      pinned: false,
    });
    setShowModal(true);
  };

  const openEditModal = (notice) => {
    setEditingNotice(notice);
    setForm({ ...notice });
    setShowModal(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingNotice) {
      setNotices((prev) =>
        prev.map((n) => (n.id === editingNotice.id ? { ...n, ...form } : n)),
      );
    } else {
      setNotices((prev) => [
        { ...form, id: Date.now(), author: "Mrs. Sharma" },
        ...prev,
      ]);
    }
    setShowModal(false);
  };

  const handleDelete = (id) => {
    setNotices((prev) => prev.filter((n) => n.id !== id));
  };

  const togglePin = (id) => {
    setNotices((prev) =>
      prev.map((n) => (n.id === id ? { ...n, pinned: !n.pinned } : n)),
    );
  };

  return (
    <div className="min-h-screen w-full bg-[#FFF7ED] px-4 py-6 font-sans sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        {/* ---------- HEADER ---------- */}
        <header className="mb-7 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="flex items-center gap-2 text-sm font-semibold text-[#D9660D]">
              <Megaphone size={16} />
              Teacher Panel
            </div>
            <h1 className="mt-1 text-2xl font-extrabold tracking-tight text-gray-900 sm:text-3xl">
              Notice &amp; Announcements
            </h1>
            <p className="mt-1 text-sm text-gray-500">
              Create, publish and manage notices for students and parents.
            </p>
          </div>

          <button
            onClick={openAddModal}
            className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-[#E87518] px-5 text-sm font-bold text-white shadow-sm transition-all hover:bg-[#C85A0A] active:scale-[0.98]"
          >
            <Plus size={18} />
            New Notice
          </button>
        </header>

        {/* ---------- STAT CARDS ---------- */}
        <div className="mb-7 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {[
            {
              label: "Total Notices",
              value: stats.total,
              icon: Megaphone,
              tint: "bg-orange-50 text-orange-600",
            },
            {
              label: "Published",
              value: stats.published,
              icon: CheckCircle2,
              tint: "bg-emerald-50 text-emerald-600",
            },
            {
              label: "Drafts",
              value: stats.drafts,
              icon: AlertCircle,
              tint: "bg-amber-50 text-amber-600",
            },
            {
              label: "Pinned",
              value: stats.pinned,
              icon: Pin,
              tint: "bg-blue-50 text-blue-600",
            },
          ].map((s) => (
            <div
              key={s.label}
              className="rounded-2xl border border-orange-100 bg-white p-4 shadow-sm transition-all hover:shadow-md"
            >
              <div
                className={`mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl ${s.tint}`}
              >
                <s.icon size={20} />
              </div>
              <p className="text-xs font-medium text-gray-500">{s.label}</p>
              <p className="mt-0.5 text-xl font-extrabold text-gray-900 sm:text-2xl">
                {s.value}
              </p>
            </div>
          ))}
        </div>

        {/* ---------- SEARCH + FILTER ---------- */}
        <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="flex h-11 flex-1 items-center gap-2.5 rounded-xl border border-orange-100 bg-white px-4 focus-within:border-[#E87518] focus-within:ring-2 focus-within:ring-[#E87518]/10">
            <Search size={18} className="text-gray-400" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search notices by title or content..."
              className="w-full bg-transparent text-sm text-gray-800 outline-none placeholder:text-gray-400"
            />
          </div>

          <div className="relative">
            <Filter
              size={16}
              className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400"
            />
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="h-11 w-full appearance-none rounded-xl border border-orange-100 bg-white pl-9 pr-9 text-sm font-medium text-gray-700 outline-none focus:border-[#E87518] sm:w-48"
            >
              <option>All</option>
              <option>Exam</option>
              <option>Event</option>
              <option>Holiday</option>
              <option>General</option>
              <option>Urgent</option>
            </select>
            <ChevronDown
              size={16}
              className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400"
            />
          </div>
        </div>

        {/* ---------- NOTICE LIST ---------- */}
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          {filtered.length === 0 && (
            <div className="col-span-full flex flex-col items-center justify-center rounded-2xl border border-dashed border-orange-200 bg-white/60 py-16 text-center">
              <Bell size={40} className="text-orange-200" />
              <p className="mt-3 text-sm font-medium text-gray-500">
                No notices found. Create your first announcement.
              </p>
            </div>
          )}

          {filtered.map((notice) => (
            <div
              key={notice.id}
              className={`group relative rounded-2xl border bg-white p-5 shadow-sm transition-all hover:shadow-md ${
                notice.pinned
                  ? "border-[#E87518] ring-2 ring-[#E87518]/10"
                  : "border-orange-100"
              }`}
            >
              {/* pinned badge */}
              {notice.pinned && (
                <div className="absolute -top-2.5 left-5 inline-flex items-center gap-1 rounded-full bg-[#E87518] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-white shadow-sm">
                  <Pin size={10} />
                  Pinned
                </div>
              )}

              {/* top row */}
              <div className="mb-3 flex items-start justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${categoryStyles[notice.category]}`}
                  >
                    {notice.category}
                  </span>
                  <span
                    className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${priorityStyles[notice.priority]}`}
                  >
                    {notice.priority} Priority
                  </span>
                  {notice.status === "Draft" && (
                    <span className="rounded-full border border-dashed border-gray-300 bg-gray-50 px-2.5 py-0.5 text-[11px] font-semibold text-gray-500">
                      Draft
                    </span>
                  )}
                </div>

                {/* actions */}
                <div className="flex shrink-0 gap-1 opacity-0 transition-opacity group-hover:opacity-100">
                  <button
                    onClick={() => togglePin(notice.id)}
                    className={`rounded-lg p-1.5 transition-colors ${
                      notice.pinned
                        ? "text-[#E87518] hover:bg-orange-50"
                        : "text-gray-400 hover:bg-orange-50 hover:text-[#E87518]"
                    }`}
                    aria-label="Pin notice"
                  >
                    <Pin size={15} />
                  </button>
                  <button
                    onClick={() => setViewNotice(notice)}
                    className="rounded-lg p-1.5 text-gray-400 transition-colors hover:bg-orange-50 hover:text-[#E87518]"
                    aria-label="View notice"
                  >
                    <Eye size={15} />
                  </button>
                  <button
                    onClick={() => openEditModal(notice)}
                    className="rounded-lg p-1.5 text-gray-400 transition-colors hover:bg-orange-50 hover:text-[#E87518]"
                    aria-label="Edit notice"
                  >
                    <Pencil size={15} />
                  </button>
                  <button
                    onClick={() => handleDelete(notice.id)}
                    className="rounded-lg p-1.5 text-gray-400 transition-colors hover:bg-red-50 hover:text-red-500"
                    aria-label="Delete notice"
                  >
                    <Trash2 size={15} />
                  </button>
                </div>
              </div>

              {/* title + message */}
              <h3 className="text-base font-bold text-gray-900">
                {notice.title}
              </h3>
              <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-gray-600">
                {notice.message}
              </p>

              {/* meta footer */}
              <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-gray-100 pt-3 text-xs text-gray-500">
                <span className="inline-flex items-center gap-1.5">
                  <Calendar size={13} />
                  {notice.date}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock size={13} />
                  {notice.time}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Users size={13} />
                  {notice.audience}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <BookOpen size={13} />
                  {notice.author}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ---------- ADD / EDIT MODAL ---------- */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4 py-6 backdrop-blur-sm">
          <div className="max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl">
            <div className="mb-5 flex items-center justify-between">
              <h3 className="text-lg font-bold text-gray-900">
                {editingNotice ? "Edit Notice" : "Create New Notice"}
              </h3>
              <button
                onClick={() => setShowModal(false)}
                className="rounded-lg p-1.5 text-gray-400 transition-colors hover:bg-gray-100 hover:text-gray-600"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="mb-1.5 block text-sm font-semibold text-gray-700">
                  Title
                </label>
                <input
                  required
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                  placeholder="e.g. Mid-Term Exam Schedule"
                  className="h-11 w-full rounded-xl border border-gray-200 px-4 text-sm outline-none focus:border-[#E87518] focus:ring-2 focus:ring-[#E87518]/10"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-semibold text-gray-700">
                  Message
                </label>
                <textarea
                  required
                  rows={4}
                  value={form.message}
                  onChange={(e) =>
                    setForm({ ...form, message: e.target.value })
                  }
                  placeholder="Write the notice content..."
                  className="w-full resize-none rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-[#E87518] focus:ring-2 focus:ring-[#E87518]/10"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-1.5 block text-sm font-semibold text-gray-700">
                    Category
                  </label>
                  <select
                    value={form.category}
                    onChange={(e) =>
                      setForm({ ...form, category: e.target.value })
                    }
                    className="h-11 w-full rounded-xl border border-gray-200 bg-white px-3 text-sm outline-none focus:border-[#E87518]"
                  >
                    <option>General</option>
                    <option>Exam</option>
                    <option>Event</option>
                    <option>Holiday</option>
                    <option>Urgent</option>
                  </select>
                </div>

                <div>
                  <label className="mb-1.5 block text-sm font-semibold text-gray-700">
                    Audience
                  </label>
                  <select
                    value={form.audience}
                    onChange={(e) =>
                      setForm({ ...form, audience: e.target.value })
                    }
                    className="h-11 w-full rounded-xl border border-gray-200 bg-white px-3 text-sm outline-none focus:border-[#E87518]"
                  >
                    <option>All</option>
                    <option>Students</option>
                    <option>Parents</option>
                    <option>Teachers</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-1.5 block text-sm font-semibold text-gray-700">
                    Priority
                  </label>
                  <select
                    value={form.priority}
                    onChange={(e) =>
                      setForm({ ...form, priority: e.target.value })
                    }
                    className="h-11 w-full rounded-xl border border-gray-200 bg-white px-3 text-sm outline-none focus:border-[#E87518]"
                  >
                    <option>Low</option>
                    <option>Medium</option>
                    <option>High</option>
                  </select>
                </div>

                <div>
                  <label className="mb-1.5 block text-sm font-semibold text-gray-700">
                    Status
                  </label>
                  <select
                    value={form.status}
                    onChange={(e) =>
                      setForm({ ...form, status: e.target.value })
                    }
                    className="h-11 w-full rounded-xl border border-gray-200 bg-white px-3 text-sm outline-none focus:border-[#E87518]"
                  >
                    <option>Published</option>
                    <option>Draft</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-1.5 block text-sm font-semibold text-gray-700">
                    Date
                  </label>
                  <input
                    required
                    type="date"
                    value={form.date}
                    onChange={(e) => setForm({ ...form, date: e.target.value })}
                    className="h-11 w-full rounded-xl border border-gray-200 px-3 text-sm outline-none focus:border-[#E87518]"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-sm font-semibold text-gray-700">
                    Time
                  </label>
                  <input
                    required
                    value={form.time}
                    onChange={(e) => setForm({ ...form, time: e.target.value })}
                    placeholder="09:00 AM"
                    className="h-11 w-full rounded-xl border border-gray-200 px-3 text-sm outline-none focus:border-[#E87518]"
                  />
                </div>
              </div>

              <label className="flex cursor-pointer items-center gap-2.5 rounded-xl border border-orange-100 bg-orange-50/50 px-4 py-3">
                <input
                  type="checkbox"
                  checked={form.pinned}
                  onChange={(e) =>
                    setForm({ ...form, pinned: e.target.checked })
                  }
                  className="h-[18px] w-[18px] cursor-pointer accent-[#E87518]"
                />
                <span className="text-sm font-medium text-gray-700">
                  Pin this notice to the top
                </span>
              </label>

              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="h-11 flex-1 rounded-xl border border-gray-200 text-sm font-semibold text-gray-600 transition-colors hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-xl bg-[#E87518] text-sm font-bold text-white transition-all hover:bg-[#C85A0A] active:scale-[0.98]"
                >
                  <Send size={16} />
                  {editingNotice ? "Update Notice" : "Publish Notice"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ---------- VIEW MODAL ---------- */}
      {viewNotice && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4 backdrop-blur-sm">
          <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl">
            <div className="mb-4 flex items-start justify-between gap-4">
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${categoryStyles[viewNotice.category]}`}
                >
                  {viewNotice.category}
                </span>
                <span
                  className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${priorityStyles[viewNotice.priority]}`}
                >
                  {viewNotice.priority} Priority
                </span>
              </div>
              <button
                onClick={() => setViewNotice(null)}
                className="rounded-lg p-1.5 text-gray-400 transition-colors hover:bg-gray-100 hover:text-gray-600"
              >
                <X size={20} />
              </button>
            </div>

            <h3 className="text-xl font-bold text-gray-900">
              {viewNotice.title}
            </h3>
            <p className="mt-3 whitespace-pre-line text-sm leading-relaxed text-gray-600">
              {viewNotice.message}
            </p>

            <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 border-t border-gray-100 pt-4 text-xs text-gray-500">
              <span className="inline-flex items-center gap-1.5">
                <Calendar size={13} /> {viewNotice.date}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock size={13} /> {viewNotice.time}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Users size={13} /> {viewNotice.audience}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <BookOpen size={13} /> {viewNotice.author}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default NoticeAnnouncement;
