import React, { useMemo, useState } from "react";
import {
  Layers,
  Play,
  CalendarDays,
  Coins,
  Search,
  Download,
  RotateCcw,
  X,
  ChevronLeft,
  ChevronRight,
  School,
  CreditCard,
  CalendarCheck,
  Clock,
  AlertCircle,
  CheckCircle2,
} from "lucide-react";

import {
  formatDate,
  formatNpr,
  getActiveComparison,
  getRenewalAmount,
  getRenewalDates,
  getSubscription,
  portfolioDate,
  formatNumber,
  subscriptionCsv,
} from "../portfolio";

const PAGE_SIZE_OPTIONS = [8, 15, 25];

const cycleOptions = ["Annual", "Monthly"];

const deadlineOptions = [
  { value: "30", label: "Next 30 days" },
  { value: "90", label: "Next 90 days" },
  { value: "past", label: "Past due" },
];

const statusStyles = {
  Active: "bg-emerald-50 text-emerald-800 ring-emerald-600/20",
  Suspended: "bg-red-50 text-red-800 ring-red-600/20",
  Pending: "bg-amber-50 text-amber-800 ring-amber-600/20",
  Expired: "bg-slate-100 text-slate-700 ring-slate-500/20",
};

function StatusBadge({ status }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-3 py-1 text-xs font-semibold ring-1 ring-inset ${
        statusStyles[status] || "bg-slate-100 text-slate-700 ring-slate-500/20"
      }`}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-current" />
      {status || "Unknown"}
    </span>
  );
}

function MetricCard({ title, value, icon: Icon, detail, context, comparison }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-sm font-medium text-slate-600">{title}</p>

          <h3 className="mt-2 text-2xl font-bold tracking-tight text-slate-900">
            {value}
          </h3>

          {detail && (
            <p className="mt-2 text-xs font-semibold text-slate-700">
              {detail}{" "}
              <span className="font-normal text-slate-500">{context}</span>
            </p>
          )}

          {comparison && (
            <p className="mt-2 text-xs text-slate-600">{comparison}</p>
          )}
        </div>

        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-orange-50 text-orange-600">
          <Icon size={20} />
        </div>
      </div>
    </div>
  );
}

function RenewalDialog({ school, onRenew, onClose }) {
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  const { renewal } = getRenewalDates(school);
  const pending = school.status === "Pending";

  function save() {
    setError("");
    setSaving(true);

    try {
      onRenew(school);
      onClose();
    } catch (failure) {
      setError(failure?.message || "Unable to save subscription changes.");
    } finally {
      setSaving(false);
    }
  }

  const details = [
    { label: "School", value: school.name, icon: School },
    {
      label: "Subscription ID",
      value: school.subscriptionId,
      icon: CreditCard,
    },
    { label: "Plan", value: school.plan, icon: Layers },
    { label: "Billing cycle", value: school.billingCycle, icon: CalendarCheck },
    {
      label: "Annual amount",
      value: formatNpr(school.annualAmount),
      icon: Coins,
    },
    {
      label: pending ? "Renewal deadline" : "New renewal deadline",
      value: formatDate(renewal),
      icon: CalendarDays,
    },
  ];

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/55 p-4 backdrop-blur-[2px]"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="renewal-title"
        className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl bg-white shadow-2xl"
      >
        {/* Header */}
        <div className="flex items-start justify-between border-b border-slate-200 px-6 py-5">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-orange-600">
              Subscription management
            </p>

            <h2
              id="renewal-title"
              className="mt-1 text-xl font-bold text-slate-900"
            >
              {pending ? "Activate subscription" : "Renew subscription"}
            </h2>

            <p className="mt-1 text-sm text-slate-600">
              Review subscription details before continuing.
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="rounded-lg p-2 text-slate-600 transition hover:bg-slate-100 hover:text-slate-900"
          >
            <X size={20} />
          </button>
        </div>

        {/* Body */}
        <div className="space-y-5 p-6">
          <div className="rounded-lg border border-orange-200 bg-orange-50 p-4">
            <p className="text-sm font-semibold text-slate-900">
              {school.name}
            </p>
            <p className="mt-1 text-xs font-medium text-slate-700">
              Subscription ID: {school.subscriptionId}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {details.map(({ label, value, icon: Icon }) => (
              <div
                key={label}
                className="flex min-w-0 items-start gap-3 rounded-lg border border-slate-200 bg-white p-3"
              >
                <div className="mt-0.5 shrink-0 text-orange-600">
                  <Icon size={18} />
                </div>

                <div className="min-w-0">
                  <p className="text-xs font-medium text-slate-600">{label}</p>
                  <p className="mt-1 break-words text-sm font-semibold text-slate-900">
                    {value || "—"}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="flex items-start gap-2 rounded-lg bg-slate-50 p-3">
            <AlertCircle size={17} className="mt-0.5 shrink-0 text-slate-600" />
            <p className="text-xs leading-5 text-slate-700">
              Changes are saved in this browser. The subscription details will
              be updated when you confirm.
            </p>
          </div>

          {error && (
            <div
              role="alert"
              className="flex items-center gap-2 rounded-lg border border-red-200 bg-red-50 p-3 text-sm font-medium text-red-800"
            >
              <AlertCircle size={17} />
              {error}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex flex-wrap justify-end gap-3 border-t border-slate-200 px-6 py-4">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border border-slate-300 px-4 py-2.5 text-sm font-semibold text-slate-800 transition hover:bg-slate-100"
          >
            Cancel
          </button>

          <button
            type="button"
            disabled={saving}
            onClick={save}
            className="inline-flex items-center gap-2 rounded-lg bg-orange-500 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-orange-600 disabled:cursor-not-allowed disabled:opacity-60"
          >
            <CheckCircle2 size={17} />
            {saving
              ? "Saving..."
              : pending
                ? "Activate subscription"
                : "Save renewal"}
          </button>
        </div>
      </div>
    </div>
  );
}

function Pagination({
  page,
  totalPages,
  totalItems,
  pageSize,
  onPageChange,
  onPageSizeChange,
}) {
  if (totalItems === 0) return null;

  const start = (page - 1) * pageSize + 1;
  const end = Math.min(page * pageSize, totalItems);

  return (
    <div className="flex flex-col items-center justify-between gap-4 py-4 sm:flex-row">
      <p className="text-sm text-slate-600">
        Showing <span className="font-semibold text-slate-900">{start}</span> to{" "}
        <span className="font-semibold text-slate-900">{end}</span> of{" "}
        <span className="font-semibold text-slate-900">{totalItems}</span>{" "}
        subscriptions
      </p>

      <div className="flex flex-wrap items-center justify-center gap-2">
        <select
          aria-label="Subscriptions per page"
          value={pageSize}
          onChange={(event) => onPageSizeChange(Number(event.target.value))}
          className="h-9 rounded-lg border border-slate-200 bg-white px-2 text-xs font-medium text-slate-800 outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100"
        >
          {PAGE_SIZE_OPTIONS.map((size) => (
            <option key={size} value={size}>
              {size} per page
            </option>
          ))}
        </select>

        <button
          type="button"
          disabled={page <= 1}
          onClick={() => onPageChange(page - 1)}
          aria-label="Previous page"
          className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-700 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
        >
          <ChevronLeft size={17} />
        </button>

        {Array.from({ length: totalPages }, (_, index) => index + 1).map(
          (number) => (
            <button
              type="button"
              key={number}
              onClick={() => onPageChange(number)}
              className={`h-9 min-w-9 rounded-lg px-3 text-sm font-semibold transition ${
                page === number
                  ? "bg-orange-500 text-white"
                  : "border border-slate-200 text-slate-800 hover:bg-slate-50"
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
          aria-label="Next page"
          className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-700 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
        >
          <ChevronRight size={17} />
        </button>
      </div>
    </div>
  );
}

function matchesDeadline(renewal, deadline) {
  if (!deadline) return true;

  const days = (new Date(renewal) - new Date(portfolioDate)) / 86400000;

  return deadline === "past" ? days < 0 : days >= 0 && days <= Number(deadline);
}

export function Subscriptions({
  schools = [],
  portfolio,
  period,
  initialQuery = "",
  onRenew,
}) {
  const [filters, setFilters] = useState({
    query: initialQuery,
    plan: "",
    cycle: "",
    status: "",
    deadline: "",
  });

  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(8);
  const [selectedId, setSelectedId] = useState("");

  const subscriptions = useMemo(() => schools.map(getSubscription), [schools]);

  const selected = subscriptions.find(({ id }) => id === selectedId);

  const planOptions = useMemo(
    () => [...new Set(subscriptions.map((item) => item.plan).filter(Boolean))],
    [subscriptions],
  );

  const statusOptions = useMemo(
    () => [
      ...new Set(subscriptions.map((item) => item.status).filter(Boolean)),
    ],
    [subscriptions],
  );

  const filtered = useMemo(() => {
    const query = filters.query.trim().toLowerCase();

    return subscriptions.filter(
      ({ name, subscriptionId, plan, billingCycle, status, renewal }) => {
        const matchesSearch =
          !query ||
          [name, subscriptionId].some((value) =>
            String(value ?? "")
              .toLowerCase()
              .includes(query),
          );

        return (
          matchesSearch &&
          (!filters.plan || filters.plan === plan) &&
          (!filters.cycle || filters.cycle === billingCycle) &&
          (!filters.status || filters.status === status) &&
          matchesDeadline(renewal, filters.deadline)
        );
      },
    );
  }, [subscriptions, filters]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const currentPage = Math.min(page, totalPages);

  const paginatedRows = filtered.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize,
  );

  const activeCount = portfolio?.active ?? 0;
  const expiringCount = portfolio?.expiring ?? 0;
  const suspendedCount = portfolio?.suspended ?? 0;
  const pendingCount = portfolio?.pending ?? 0;

  const statusTabs = [
    { value: "", label: "All", count: subscriptions.length },
    { value: "Active", label: "Active", count: activeCount },
    {
      value: "Expiring (≤ 30 days)",
      label: "Expiring soon",
      count: expiringCount,
    },
    { value: "Suspended", label: "Suspended", count: suspendedCount },
    ...(pendingCount
      ? [{ value: "Pending", label: "Pending", count: pendingCount }]
      : []),
  ];

  const metrics = [
    {
      title: "Total subscriptions",
      value: formatNumber(subscriptions.length),
      icon: Layers,
    },
    {
      title: "Active",
      value: formatNumber(activeCount),
      icon: Play,
      comparison: getActiveComparison(activeCount, period)?.comparison,
    },
    {
      title: "Expiring soon (≤ 30 days)",
      value: formatNumber(expiringCount),
      icon: CalendarDays,
      detail: subscriptions.length
        ? `${((expiringCount / subscriptions.length) * 100).toFixed(1)}%`
        : "0%",
      context: "of total",
    },
    {
      title: "Renewal due amount",
      value: formatNpr(getRenewalAmount(schools, period)),
      icon: Coins,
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
    setFilters({
      query: "",
      plan: "",
      cycle: "",
      status: "",
      deadline: "",
    });
    setPage(1);
  }

  function exportCsv() {
    if (!filtered.length) return;

    const csv = subscriptionCsv(filtered);
    const blob = new Blob([csv], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "subscriptions.csv";
    document.body.appendChild(link);
    link.click();
    link.remove();

    URL.revokeObjectURL(url);
  }

  return (
    <div className="min-h-screen space-y-6 bg-slate-50 p-4 sm:p-6 lg:p-8">
      {/* Page heading */}
      <header>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">
          Subscriptions
        </h1>
        <p className="mt-1 max-w-2xl text-sm leading-6 text-slate-700">
          Manage school subscriptions, track renewal status, and take action
          before they expire.
        </p>
      </header>

      {/* Status tabs */}
      <section
        className="flex flex-wrap gap-2"
        role="group"
        aria-label="Filter by subscription status"
      >
        {statusTabs.map(({ value, label, count }) => {
          const active = filters.status === value;

          return (
            <button
              type="button"
              key={value || "all"}
              aria-pressed={active}
              onClick={() => updateFilter("status", value)}
              className={`inline-flex items-center gap-2 rounded-lg border px-4 py-2.5 text-sm font-semibold transition ${
                active
                  ? "border-orange-500 bg-orange-500 text-white"
                  : "border-slate-200 bg-white text-slate-800 hover:border-orange-300 hover:bg-orange-50"
              }`}
            >
              {label}
              <span
                className={`rounded-md px-1.5 py-0.5 text-xs ${
                  active
                    ? "bg-white/20 text-white"
                    : "bg-slate-100 text-slate-700"
                }`}
              >
                {count}
              </span>
            </button>
          );
        })}
      </section>

      {/* Metrics */}
      <section
        aria-label="Subscription totals"
        className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4"
      >
        {metrics.map((metric) => (
          <MetricCard key={metric.title} {...metric} />
        ))}
      </section>

      {/* Filters */}
      <section className="rounded-xl border border-slate-200 bg-white p-4">
        <form
          role="search"
          aria-label="Filter subscriptions"
          onSubmit={(event) => event.preventDefault()}
          className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-[minmax(200px,1fr)_150px_150px_150px_170px_auto]"
        >
          {/* Search */}
          <div className="relative">
            <Search
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500"
            />
            <input
              type="search"
              value={filters.query}
              onChange={(event) => updateFilter("query", event.target.value)}
              placeholder="Search school or subscription ID"
              aria-label="Search subscriptions"
              className="h-11 w-full rounded-lg border border-slate-200 bg-white pl-10 pr-3 text-sm font-medium text-slate-900 outline-none placeholder:text-slate-500 focus:border-orange-400 focus:ring-2 focus:ring-orange-100"
            />
          </div>

          {/* Plan */}
          <select
            value={filters.plan}
            onChange={(event) => updateFilter("plan", event.target.value)}
            aria-label="Filter by plan"
            className="h-11 rounded-lg border border-slate-200 bg-white px-3 text-sm font-medium text-slate-900 outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100"
          >
            <option value="">All plans</option>
            {planOptions.map((plan) => (
              <option key={plan} value={plan}>
                {plan}
              </option>
            ))}
          </select>

          {/* Billing cycle */}
          <select
            value={filters.cycle}
            onChange={(event) => updateFilter("cycle", event.target.value)}
            aria-label="Filter by billing cycle"
            className="h-11 rounded-lg border border-slate-200 bg-white px-3 text-sm font-medium text-slate-900 outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100"
          >
            <option value="">All cycles</option>
            {cycleOptions.map((cycle) => (
              <option key={cycle} value={cycle}>
                {cycle}
              </option>
            ))}
          </select>

          {/* Status */}
          <select
            value={filters.status}
            onChange={(event) => updateFilter("status", event.target.value)}
            aria-label="Filter by status"
            className="h-11 rounded-lg border border-slate-200 bg-white px-3 text-sm font-medium text-slate-900 outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100"
          >
            <option value="">All statuses</option>
            {statusOptions.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>

          {/* Renewal deadline */}
          <select
            value={filters.deadline}
            onChange={(event) => updateFilter("deadline", event.target.value)}
            aria-label="Filter by renewal deadline"
            className="h-11 rounded-lg border border-slate-200 bg-white px-3 text-sm font-medium text-slate-900 outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100"
          >
            <option value="">All dates</option>
            {deadlineOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>

          {/* Actions */}
          <div className="flex gap-2">
            <button
              type="button"
              disabled={!filtered.length}
              onClick={exportCsv}
              className="inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-lg border border-slate-200 px-3 text-sm font-semibold text-slate-800 transition hover:border-orange-200 hover:bg-orange-50 hover:text-orange-700 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <Download size={16} />
              Export
            </button>

            <button
              type="button"
              onClick={resetFilters}
              aria-label="Reset filters"
              title="Reset filters"
              className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-slate-200 text-slate-700 transition hover:border-orange-200 hover:bg-orange-50 hover:text-orange-700"
            >
              <RotateCcw size={17} />
            </button>
          </div>
        </form>
      </section>

      {/* Subscription table */}
      <section className="overflow-hidden rounded-xl border border-slate-200 bg-white">
        <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
          <div>
            <h2 className="text-base font-bold text-slate-900">
              Subscription Directory
            </h2>
            <p className="mt-0.5 text-xs font-medium text-slate-600">
              {filtered.length} subscriptions found
            </p>
          </div>

          <Layers size={20} className="text-slate-500" />
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[1150px] border-collapse text-left">
            <thead>
              <tr className="bg-slate-50">
                {[
                  "School",
                  "Subscription ID",
                  "Plan",
                  "Billing cycle",
                  "Start date",
                  "Renewal deadline",
                  "Annual amount (NPR)",
                  "Status",
                  "Action",
                ].map((heading) => (
                  <th
                    key={heading}
                    scope="col"
                    className="whitespace-nowrap border-b border-slate-200 px-4 py-3.5 text-xs font-bold uppercase tracking-wide text-slate-600"
                  >
                    {heading}
                  </th>
                ))}
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {paginatedRows.map((school) => (
                <tr
                  key={school.id}
                  className="transition hover:bg-orange-50/40"
                >
                  {/* School */}
                  <th scope="row" className="px-4 py-4">
                    <div>
                      <p className="whitespace-nowrap text-sm font-semibold text-slate-900">
                        {school.name}
                      </p>
                      {school.location && (
                        <p className="mt-1 whitespace-nowrap text-xs font-medium text-slate-600">
                          {school.location}
                        </p>
                      )}
                    </div>
                  </th>

                  {/* Subscription ID */}
                  <td className="px-4 py-4">
                    <span className="whitespace-nowrap text-sm font-semibold text-slate-700">
                      {school.subscriptionId}
                    </span>
                  </td>

                  {/* Plan */}
                  <td className="px-4 py-4">
                    <span className="whitespace-nowrap text-sm font-medium text-slate-800">
                      {school.plan || "—"}
                    </span>
                  </td>

                  {/* Cycle */}
                  <td className="px-4 py-4">
                    <span className="whitespace-nowrap text-sm text-slate-800">
                      {school.billingCycle || "—"}
                    </span>
                  </td>

                  {/* Start date */}
                  <td className="px-4 py-4">
                    <time
                      dateTime={school.start}
                      className="whitespace-nowrap text-sm text-slate-700"
                    >
                      {formatDate(school.start)}
                    </time>
                  </td>

                  {/* Renewal date */}
                  <td className="px-4 py-4">
                    <div className="flex items-center gap-2">
                      <Clock size={15} className="shrink-0 text-slate-500" />
                      <time
                        dateTime={school.renewal}
                        className="whitespace-nowrap text-sm font-medium text-slate-800"
                      >
                        {formatDate(school.renewal)}
                      </time>
                    </div>
                  </td>

                  {/* Annual amount */}
                  <td className="px-4 py-4">
                    <span className="whitespace-nowrap text-sm font-bold text-slate-900">
                      {formatNpr(school.annualAmount)}
                    </span>
                  </td>

                  {/* Status */}
                  <td className="px-4 py-4">
                    <StatusBadge status={school.status} />
                  </td>

                  {/* Action */}
                  <td className="px-4 py-4">
                    <button
                      type="button"
                      aria-haspopup="dialog"
                      aria-label={`${
                        school.status === "Pending" ? "Activate" : "Renew"
                      } ${school.name}`}
                      onClick={() => setSelectedId(school.id)}
                      className="inline-flex items-center justify-center rounded-lg bg-orange-500 px-4 py-2 text-xs font-bold text-white transition hover:bg-orange-600"
                    >
                      {school.status === "Pending" ? "Activate" : "Renew"}
                    </button>
                  </td>
                </tr>
              ))}

              {filtered.length === 0 && (
                <tr>
                  <td colSpan={9} className="px-5 py-16 text-center">
                    <div className="flex flex-col items-center">
                      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-slate-100 text-slate-500">
                        <Search size={22} />
                      </div>

                      <p className="mt-3 text-sm font-bold text-slate-800">
                        No subscriptions found
                      </p>

                      <p className="mt-1 text-xs text-slate-600">
                        Try changing your search or filter options.
                      </p>

                      <button
                        type="button"
                        onClick={resetFilters}
                        className="mt-4 text-sm font-bold text-orange-600 hover:text-orange-700"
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
            pageSize={pageSize}
            onPageChange={setPage}
            onPageSizeChange={(size) => {
              setPageSize(size);
              setPage(1);
            }}
          />
        </div>
      </section>

      {/* Renewal dialog */}
      {selected && (
        <RenewalDialog
          school={selected}
          onClose={() => setSelectedId("")}
          onRenew={onRenew}
        />
      )}
    </div>
  );
}
