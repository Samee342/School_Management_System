
import { useMemo, useState } from "react";
import {
  Bell,
  CalendarDays,
  Search,
  Pin,
  Megaphone,
  Info,
  AlertTriangle,
} from "lucide-react";

export default function ParentNotices({ db }) {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  const notices = useMemo(() => {
    return (db?.notices || [])
      .filter((notice) => notice.status === "Published")
      .filter((notice) => {
        const matchesSearch =
          `${notice.title || ""} ${notice.description || ""} ${notice.message || ""}`
            .toLowerCase()
            .includes(search.toLowerCase());

        const matchesFilter =
          filter === "All" || notice.category === filter;

        return matchesSearch && matchesFilter;
      });
  }, [db, search, filter]);

  const getIcon = (category) => {
    if (category === "Urgent") return AlertTriangle;
    if (category === "Event") return CalendarDays;
    if (category === "Announcement") return Megaphone;
    return Info;
  };

  const getColor = (category) => {
    if (category === "Urgent")
      return "bg-red-50 text-red-600";
    if (category === "Event")
      return "bg-blue-50 text-blue-600";
    if (category === "Announcement")
      return "bg-amber-50 text-amber-600";

    return "bg-slate-100 text-slate-600";
  };

  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm font-medium text-amber-600">
          SCHOOL COMMUNICATION
        </p>
        <h1 className="mt-1 text-2xl font-bold text-slate-800">
          Notices & Announcements
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          Stay updated with the latest information from school.
        </p>
      </div>

      {/* Search and Filter */}
      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <Search
            size={18}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
          />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search notices..."
            className="w-full rounded-lg border border-slate-200 bg-white py-3 pl-10 pr-4 text-sm outline-none focus:border-amber-500"
          />
        </div>

        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-amber-500"
        >
          <option value="All">All Notices</option>
          <option value="Urgent">Urgent</option>
          <option value="Event">Events</option>
          <option value="Announcement">Announcements</option>
        </select>
      </div>

      {/* Notice List */}
      <div className="space-y-3">
        {notices.length > 0 ? (
          notices.map((notice) => {
            const Icon = getIcon(notice.category);

            return (
              <article
                key={notice.id}
                className="rounded-xl border border-slate-200 bg-white p-5"
              >
                <div className="flex items-start gap-4">
                  <div
                    className={`rounded-lg p-3 ${getColor(notice.category)}`}
                  >
                    <Icon size={21} />
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h2 className="font-semibold text-slate-800">
                        {notice.title}
                      </h2>

                      {notice.pinned && (
                        <Pin size={14} className="text-amber-600" />
                      )}
                    </div>

                    <p className="mt-2 text-sm leading-6 text-slate-600">
                      {notice.description || notice.message}
                    </p>

                    <div className="mt-4 flex flex-wrap items-center gap-3 text-xs text-slate-400">
                      <span className="flex items-center gap-1">
                        <CalendarDays size={14} />
                        {notice.date || notice.createdAt || "Date unavailable"}
                      </span>

                      <span className="rounded-full bg-slate-100 px-2.5 py-1 text-slate-600">
                        {notice.category || "General"}
                      </span>
                    </div>
                  </div>
                </div>
              </article>
            );
          })
        ) : (
          <div className="rounded-xl border border-dashed border-slate-300 bg-white py-16 text-center">
            <Bell size={30} className="mx-auto text-slate-300" />
            <h3 className="mt-3 font-semibold text-slate-700">
              No notices found
            </h3>
            <p className="mt-1 text-sm text-slate-500">
              No published notices match your search.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
