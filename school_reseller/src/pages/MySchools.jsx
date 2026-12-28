import React, { useMemo, useState } from "react";
import {
  School,
  Layers,
  CalendarDays,
  PauseCircle,
  Plus,
  Search,
  RotateCcw,
  MoreHorizontal,
  X,
  ExternalLink,
  CheckCircle2,
  Globe,
  Mail,
  Phone,
  MapPin,
  UserRound,
  CreditCard,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

import {
  formatDate,
  formatNumber,
  getActiveComparison,
  getSubscription,
} from "../portfolio";

const PAGE_SIZE = 5;

const initialFilters = {
  query: "",
  plan: "",
  status: "",
};

function StatusBadge({ status }) {
  const styles = {
    Active: "bg-emerald-50 text-emerald-700 ring-emerald-600/20",
    Suspended: "bg-red-50 text-red-700 ring-red-600/20",
    Pending: "bg-amber-50 text-amber-700 ring-amber-600/20",
    Expired: "bg-slate-100 text-slate-600 ring-slate-500/20",
  };

  return (
    <span
      className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ring-1 ring-inset ${
        styles[status] || "bg-slate-100 text-slate-600 ring-slate-500/20"
      }`}
    >
      <span className="mr-1.5 h-1.5 w-1.5 rounded-full bg-current" />
      {status || "Unknown"}
    </span>
  );
}

function MetricCard({ title, value, icon: Icon, comparison }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-slate-500">{title}</p>
          <h3 className="mt-2 text-2xl font-bold tracking-tight text-slate-900">
            {formatNumber(value)}
          </h3>
          {comparison && (
            <p className="mt-2 text-xs text-slate-500">{comparison}</p>
          )}
        </div>

        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-orange-50 text-orange-600">
          <Icon size={20} />
        </div>
      </div>
    </div>
  );
}

function SchoolDetails({ school, close }) {
  const { subscriptionId } = getSubscription(school);

  const items = [
    { label: "Legal name", value: school.legalName, icon: School },
    { label: "School code", value: school.code, icon: CreditCard },
    {
      label: "Location",
      value: school.address ?? school.location,
      icon: MapPin,
    },
    { label: "School email", value: school.email, icon: Mail },
    { label: "Phone", value: school.phone, icon: Phone },
    { label: "Admin contact", value: school.adminName, icon: UserRound },
    { label: "Admin email", value: school.adminEmail, icon: Mail },
    { label: "Domain", value: school.domain, icon: Globe },
    { label: "Plan", value: school.plan, icon: Layers },
    {
      label: "Renewal date",
      value: formatDate(school.renewal),
      icon: CalendarDays,
    },
  ];

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/50 p-4 backdrop-blur-[2px]"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) close();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="school-details-title"
        className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white shadow-2xl"
      >
        <div className="flex items-start justify-between border-b border-slate-200 px-6 py-5">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-orange-600">
              School information
            </p>
            <h2
              id="school-details-title"
              className="mt-1 text-xl font-bold text-slate-900"
            >
              {school.name}
            </h2>
          </div>

          <button
            type="button"
            onClick={close}
            className="rounded-lg p-2 text-slate-500 transition hover:bg-slate-100 hover:text-slate-900"
            aria-label="Close dialog"
          >
            <X size={20} />
          </button>
        </div>

        <div className="space-y-5 p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <StatusBadge status={school.status} />
            <span className="text-sm font-medium text-slate-500">
              {school.plan || "No plan assigned"}
            </span>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {items
              .filter((item) => item.value)
              .map(({ label, value, icon: Icon }) => (
                <div
                  key={label}
                  className="flex min-w-0 items-start gap-3 rounded-lg border border-slate-100 bg-slate-50 p-3"
                >
                  <div className="mt-0.5 text-slate-400">
                    <Icon size={17} />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-slate-500">
                      {label}
                    </p>
                    <p className="mt-1 break-words text-sm font-semibold text-slate-800">
                      {value}
                    </p>
                  </div>
                </div>
              ))}
          </div>
        </div>

        <div className="flex flex-wrap justify-end gap-3 border-t border-slate-200 px-6 py-4">
          <button
            type="button"
            onClick={close}
            className="rounded-lg border border-slate-300 px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
          >
            Close
          </button>

          <a
            href={`#subscriptions?school=${encodeURIComponent(subscriptionId)}`}
            onClick={close}
            className="inline-flex items-center gap-2 rounded-lg bg-orange-500 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-orange-600"
          >
            View subscription
            <ExternalLink size={16} />
          </a>
        </div>
      </div>
    </div>
  );
}

function Pagination({ page, totalPages, totalItems, onPageChange }) {
  if (totalItems === 0) return null;

  const start = (page - 1) * PAGE_SIZE + 1;
  const end = Math.min(page * PAGE_SIZE, totalItems);

  return (
    <div className="flex flex-col items-center justify-between gap-4 border-t border-slate-200 py-4 sm:flex-row">
      <p className="text-sm text-slate-500">
        Showing <span className="font-semibold text-slate-800">{start}</span> to{" "}
        <span className="font-semibold text-slate-800">{end}</span> of{" "}
        <span className="font-semibold text-slate-800">{totalItems}</span>{" "}
        schools
      </p>

      <div className="flex items-center gap-2">
        <button
          type="button"
          disabled={page <= 1}
          onClick={() => onPageChange(page - 1)}
          className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
          aria-label="Previous page"
        >
          <ChevronLeft size={17} />
        </button>

        {Array.from({ length: totalPages }, (_, index) => index + 1).map(
          (number) => (
            <button
              key={number}
              type="button"
              onClick={() => onPageChange(number)}
              className={`h-9 min-w-9 rounded-lg px-3 text-sm font-semibold transition ${
                page === number
                  ? "bg-orange-500 text-white"
                  : "border border-slate-200 text-slate-600 hover:bg-slate-50"
              }`}
            >
              {number}
            </button>
          ),
        )}

        <button
          type="button"
          disabled={page >= totalPages}
          onClick={() => onPageChange(page + 1)}
          className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
          aria-label="Next page"
        >
          <ChevronRight size={17} />
        </button>
      </div>
    </div>
  );
}

export function MySchools({ schools = [], portfolio, period }) {
  const [filters, setFilters] = useState(initialFilters);
  const [page, setPage] = useState(1);
  const [selectedId, setSelectedId] = useState("");

  const selected = schools.find(({ id }) => id === selectedId);

  const planOptions = useMemo(
    () => [...new Set(schools.map((school) => school.plan).filter(Boolean))],
    [schools],
  );

  const statusOptions = useMemo(
    () => [...new Set(schools.map((school) => school.status).filter(Boolean))],
    [schools],
  );

  const filtered = useMemo(() => {
    const query = filters.query.trim().toLowerCase();

    return schools.filter(({ name, domain, plan, status }) => {
      const matchesQuery =
        !query ||
        [name, domain].some((value) => value?.toLowerCase().includes(query));

      const matchesPlan = !filters.plan || plan === filters.plan;
      const matchesStatus = !filters.status || status === filters.status;

      return matchesQuery && matchesPlan && matchesStatus;
    });
  }, [schools, filters]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));

  const currentPage = Math.min(page, totalPages);

  const paginatedSchools = filtered.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE,
  );

  const activeComparison = getActiveComparison(portfolio?.active ?? 0, period);

  const metrics = [
    {
      title: "Total schools",
      value: schools.length,
      icon: School,
    },
    {
      title: "Active schools",
      value: portfolio?.active ?? 0,
      icon: Layers,
      comparison: activeComparison?.comparison,
    },
    {
      title: "Expiring (≤ 30 days)",
      value: portfolio?.expiring ?? 0,
      icon: CalendarDays,
    },
    {
      title: "Suspended",
      value: portfolio?.suspended ?? 0,
      icon: PauseCircle,
    },
  ];

  function updateFilter(name, value) {
    setFilters((current) => ({
      ...current,
      [name]: value,
    }));
    setPage(1);
  }

  function resetFilters() {
    setFilters(initialFilters);
    setPage(1);
  }

  return (
    <div className="min-h-screen space-y-6 bg-slate-50 p-4 sm:p-6 lg:p-8">
      {/* Page heading */}
      <header className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            My Schools
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Manage all onboarded schools, their plans, licenses, and renewal
            status.
          </p>
        </div>

        <a
          href="#onboard"
          className="inline-flex items-center justify-center gap-2 self-start rounded-lg bg-orange-500 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-orange-600"
        >
          <Plus size={18} />
          Onboard school
        </a>
      </header>

      {/* Metrics */}
      <section
        aria-label="School totals"
        className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4"
      >
        {metrics.map((metric) => (
          <MetricCard key={metric.title} {...metric} />
        ))}
      </section>

      {/* Filters */}
      <section className="rounded-xl border border-slate-200 bg-white p-4">
        <form
          onSubmit={(event) => event.preventDefault()}
          className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-[minmax(220px,1fr)_180px_180px_auto]"
        >
          {/* Search */}
          <div className="relative">
            <Search
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            />
            <input
              type="search"
              value={filters.query}
              onChange={(event) => updateFilter("query", event.target.value)}
              placeholder="Search schools by name or domain"
              aria-label="Search schools"
              className="h-11 w-full rounded-lg border border-slate-200 bg-white pl-10 pr-3 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-orange-400 focus:ring-2 focus:ring-orange-100"
            />
          </div>

          {/* Plan filter */}
          <select
            value={filters.plan}
            onChange={(event) => updateFilter("plan", event.target.value)}
            aria-label="Filter by plan"
            className="h-11 rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-700 outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100"
          >
            <option value="">All plans</option>
            {planOptions.map((plan) => (
              <option key={plan} value={plan}>
                {plan}
              </option>
            ))}
          </select>

          {/* Status filter */}
          <select
            value={filters.status}
            onChange={(event) => updateFilter("status", event.target.value)}
            aria-label="Filter by status"
            className="h-11 rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-700 outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100"
          >
            <option value="">All statuses</option>
            {statusOptions.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>

          {/* Reset */}
          <button
            type="button"
            onClick={resetFilters}
            className="inline-flex h-11 items-center justify-center gap-2 rounded-lg border border-slate-200 px-4 text-sm font-semibold text-slate-600 transition hover:border-orange-200 hover:bg-orange-50 hover:text-orange-600"
          >
            <RotateCcw size={16} />
            Reset
          </button>
        </form>
      </section>

      {/* Schools table */}
      <section className="overflow-hidden rounded-xl border border-slate-200 bg-white">
        <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
          <div>
            <h2 className="text-base font-bold text-slate-900">
              School Directory
            </h2>
            <p className="mt-0.5 text-xs text-slate-500">
              {filtered.length} schools found
            </p>
          </div>

          <School size={20} className="text-slate-400" />
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[950px] border-collapse text-left">
            <thead>
              <tr className="bg-slate-50">
                {[
                  "School",
                  "Verified school domain",
                  "Plan",
                  "License usage",
                  "Renewal date",
                  "Status",
                  "Actions",
                ].map((heading) => (
                  <th
                    key={heading}
                    scope="col"
                    className="whitespace-nowrap border-b border-slate-200 px-5 py-3.5 text-xs font-bold uppercase tracking-wide text-slate-500"
                  >
                    {heading}
                  </th>
                ))}
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {paginatedSchools.map((school) => (
                <tr
                  key={school.id}
                  className="transition hover:bg-orange-50/40"
                >
                  {/* School */}
                  <th scope="row" className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-orange-100 text-sm font-bold text-orange-700">
                        {school.name
                          .split(/\s+/)
                          .slice(0, 2)
                          .map((word) => word[0])
                          .join("")
                          .toUpperCase()}
                      </span>

                      <div>
                        <p className="whitespace-nowrap text-sm font-semibold text-slate-800">
                          {school.name}
                        </p>
                        {school.location && (
                          <p className="mt-0.5 text-xs font-normal text-slate-500">
                            {school.location}
                          </p>
                        )}
                      </div>
                    </div>
                  </th>

                  {/* Domain */}
                  <td className="px-5 py-4">
                    {school.domain ? (
                      <div className="flex items-center gap-2">
                        {school.domainVerified ? (
                          <CheckCircle2
                            size={16}
                            className="shrink-0 text-emerald-500"
                          />
                        ) : (
                          <Globe
                            size={16}
                            className="shrink-0 text-slate-400"
                          />
                        )}

                        <div>
                          <p className="text-sm font-medium text-slate-700">
                            {school.domain}
                          </p>
                          {!school.domainVerified && (
                            <p className="mt-0.5 text-xs text-amber-600">
                              Unverified
                            </p>
                          )}
                        </div>
                      </div>
                    ) : (
                      <span className="text-sm text-slate-400">—</span>
                    )}
                  </td>

                  {/* Plan */}
                  <td className="px-5 py-4">
                    <span className="text-sm font-medium text-slate-700">
                      {school.plan || "—"}
                    </span>
                  </td>

                  {/* License usage */}
                  <td className="px-5 py-4">
                    <span className="text-sm text-slate-700">
                      {school.seats
                        ? `${formatNumber(school.students ?? 0)} / ${formatNumber(school.seats)}`
                        : "—"}
                    </span>
                  </td>

                  {/* Renewal */}
                  <td className="px-5 py-4">
                    <time
                      dateTime={school.renewal}
                      className="whitespace-nowrap text-sm text-slate-600"
                    >
                      {formatDate(school.renewal)}
                    </time>
                  </td>

                  {/* Status */}
                  <td className="px-5 py-4">
                    <StatusBadge status={school.status} />
                  </td>

                  {/* Actions */}
                  <td className="px-5 py-4">
                    <button
                      type="button"
                      aria-haspopup="dialog"
                      aria-label={`View ${school.name} details`}
                      onClick={() => setSelectedId(school.id)}
                      className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-500 transition hover:border-orange-200 hover:bg-orange-50 hover:text-orange-600"
                    >
                      <MoreHorizontal size={19} />
                    </button>
                  </td>
                </tr>
              ))}

              {filtered.length === 0 && (
                <tr>
                  <td colSpan={7} className="px-5 py-16 text-center">
                    <div className="flex flex-col items-center">
                      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-slate-100 text-slate-400">
                        <Search size={22} />
                      </div>
                      <p className="mt-3 text-sm font-semibold text-slate-700">
                        No schools found
                      </p>
                      <p className="mt-1 text-xs text-slate-500">
                        Try changing your search or filters.
                      </p>
                      <button
                        type="button"
                        onClick={resetFilters}
                        className="mt-4 text-sm font-semibold text-orange-600 hover:text-orange-700"
                      >
                        Clear all filters
                      </button>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="border-t border-slate-200 px-5">
          <Pagination
            page={currentPage}
            totalPages={totalPages}
            totalItems={filtered.length}
            onPageChange={setPage}
          />
        </div>
      </section>

      {/* Details modal */}
      {selected && (
        <SchoolDetails school={selected} close={() => setSelectedId("")} />
      )}
    </div>
  );
}
