import React, { useMemo, useState } from "react";
import {
  Headset,
  Plus,
  Search,
  Ticket,
  Clock,
  CheckCircle2,
  AlertCircle,
  BookOpen,
  LifeBuoy,
  X,
  Save,
  FileText,
  Building2,
  ChevronRight,
  MessageSquare,
  Filter,
} from "lucide-react";

import { useWorkspaceData } from "../WorkspaceControls";
import { ticketSamples } from "../workspace-data";

const statuses = ["Open", "In progress", "Resolved"];

const guides = {
  "School provisioning guide":
    "Open Onboard School, enter the school and administrator details, and select a plan with an available license. Review the record and save it. Find the pending record in Subscriptions when you are ready to activate it locally.",

  "Domain verification guide":
    "Add the hostname in Custom Domains. Your platform provider generates the DNS ownership record and CNAME target. Apply the values from your provider to complete production verification.",
};

const inputClass =
  "w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-orange-500 focus:ring-2 focus:ring-orange-100";

function MetricCard({ title, value, icon: Icon, description }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm font-medium text-slate-600">{title}</p>
          <p className="mt-2 text-2xl font-bold tracking-tight text-slate-900">
            {value}
          </p>
          {description && (
            <p className="mt-1 text-xs text-slate-500">{description}</p>
          )}
        </div>

        <div className="rounded-lg bg-orange-50 p-3 text-orange-600">
          <Icon size={20} />
        </div>
      </div>
    </div>
  );
}

function StatusBadge({ status }) {
  const styles = {
    Open: "bg-rose-50 text-rose-700 ring-rose-200",
    "In progress": "bg-amber-50 text-amber-700 ring-amber-200",
    Resolved: "bg-emerald-50 text-emerald-700 ring-emerald-200",
  };

  const icons = {
    Open: AlertCircle,
    "In progress": Clock,
    Resolved: CheckCircle2,
  };

  const Icon = icons[status] || AlertCircle;

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ring-inset ${
        styles[status] || "bg-slate-100 text-slate-600 ring-slate-200"
      }`}
    >
      <Icon size={13} />
      {status}
    </span>
  );
}

function PriorityBadge({ priority }) {
  const styles = {
    High: "bg-red-50 text-red-700",
    Medium: "bg-amber-50 text-amber-700",
    Low: "bg-slate-100 text-slate-600",
  };

  return (
    <span
      className={`inline-flex rounded-md px-2.5 py-1 text-xs font-semibold ${
        styles[priority] || styles.Low
      }`}
    >
      {priority || "Normal"}
    </span>
  );
}

function Dialog({ title, note, onClose, onSubmit, submitLabel, children }) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-xl bg-white shadow-2xl">
        <div className="sticky top-0 flex items-start justify-between border-b border-slate-200 bg-white px-5 py-4">
          <div>
            <h2 className="text-lg font-bold text-slate-900">{title}</h2>
            {note && <p className="mt-1 text-sm text-slate-500">{note}</p>}
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="rounded-lg p-2 text-slate-500 transition hover:bg-slate-100 hover:text-slate-800"
          >
            <X size={19} />
          </button>
        </div>

        <form onSubmit={onSubmit}>
          <div className="space-y-4 px-5 py-5">{children}</div>

          <div className="sticky bottom-0 flex justify-end gap-3 border-t border-slate-200 bg-slate-50 px-5 py-4">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-100"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-lg bg-orange-500 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-orange-600"
            >
              <Save size={16} />
              {submitLabel}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

function FormField({ label, children, hint }) {
  return (
    <div>
      <label className="mb-1.5 block text-sm font-semibold text-slate-700">
        {label}
      </label>
      {children}
      {hint && <p className="mt-1 text-xs text-slate-500">{hint}</p>}
    </div>
  );
}

function TicketDialog({ schools, onClose, onSave }) {
  const [subject, setSubject] = useState("");
  const [school, setSchool] = useState("Workspace");
  const [priority, setPriority] = useState("Medium");
  const [description, setDescription] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    setError("");

    if (!subject.trim() || !description.trim()) {
      setError("Please complete the subject and issue description.");
      return;
    }

    onSave(
      {
        subject: subject.trim(),
        school,
        priority,
        description: description.trim(),
      },
      setError,
    );
  }

  return (
    <Dialog
      title="New support ticket"
      note="Describe the issue so your support team can review it."
      onClose={onClose}
      onSubmit={handleSubmit}
      submitLabel="Save ticket"
    >
      <FormField label="Subject">
        <input
          className={inputClass}
          value={subject}
          onChange={(event) => setSubject(event.target.value)}
          placeholder="Briefly describe the issue"
          maxLength={150}
          required
        />
      </FormField>

      <FormField label="School / Workspace">
        <select
          className={inputClass}
          value={school}
          onChange={(event) => setSchool(event.target.value)}
          required
        >
          <option value="Workspace">Workspace</option>
          {schools.map((item) => (
            <option key={item.name} value={item.name}>
              {item.name}
            </option>
          ))}
        </select>
      </FormField>

      <FormField label="Priority">
        <select
          className={inputClass}
          value={priority}
          onChange={(event) => setPriority(event.target.value)}
          required
        >
          <option value="Low">Low</option>
          <option value="Medium">Medium</option>
          <option value="High">High</option>
        </select>
      </FormField>

      <FormField
        label="Describe the issue"
        hint={`${description.length}/1200 characters`}
      >
        <textarea
          className={`${inputClass} min-h-32 resize-y`}
          value={description}
          onChange={(event) =>
            setDescription(event.target.value.slice(0, 1200))
          }
          placeholder="Explain what happened, what you expected, and any relevant details..."
          maxLength={1200}
          required
        />
      </FormField>

      {error && (
        <div className="flex items-start gap-2 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">
          <AlertCircle size={17} className="mt-0.5 shrink-0" />
          {error}
        </div>
      )}
    </Dialog>
  );
}

function StatusDialog({ ticket, onClose, onSave }) {
  const [status, setStatus] = useState(ticket.status);
  const [error, setError] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    setError("");
    onSave({ status }, setError);
  }

  return (
    <Dialog
      title={`${ticket.id} · ${ticket.subject}`}
      note={`${ticket.school} · ${ticket.priority} priority`}
      onClose={onClose}
      onSubmit={handleSubmit}
      submitLabel="Save status"
    >
      {ticket.description && (
        <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
          <p className="mb-2 text-xs font-bold uppercase tracking-wide text-slate-500">
            Issue description
          </p>
          <p className="whitespace-pre-wrap text-sm leading-6 text-slate-700">
            {ticket.description}
          </p>
        </div>
      )}

      <FormField label="Ticket status">
        <select
          className={inputClass}
          value={status}
          onChange={(event) => setStatus(event.target.value)}
          required
        >
          {statuses.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
      </FormField>

      {error && <p className="text-sm text-red-600">{error}</p>}
    </Dialog>
  );
}

function GuideDialog({ title, content, onClose }) {
  return (
    <Dialog
      title={title}
      note="Knowledge base"
      onClose={onClose}
      onSubmit={(event) => {
        event.preventDefault();
        onClose();
      }}
      submitLabel="Done"
    >
      <div className="flex items-start gap-3 rounded-lg border border-orange-200 bg-orange-50 p-4">
        <BookOpen size={20} className="mt-0.5 shrink-0 text-orange-600" />
        <p className="text-sm leading-7 text-slate-700">{content}</p>
      </div>
    </Dialog>
  );
}

export function Support({ schools = [] }) {
  const [tickets, saveTickets] = useWorkspaceData("tickets", ticketSamples);

  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const [creating, setCreating] = useState("");
  const [selectedId, setSelectedId] = useState("");
  const [guide, setGuide] = useState("");
  const [notice, setNotice] = useState("");

  const selected = tickets.find(({ id }) => id === selectedId);

  const visible = useMemo(() => {
    const query = search.trim().toLowerCase();

    return tickets.filter((ticket) => {
      const matchesStatus = !status || ticket.status === status;
      const matchesSearch = `${ticket.id} ${ticket.subject} ${ticket.school}`
        .toLowerCase()
        .includes(query);

      return matchesStatus && matchesSearch;
    });
  }, [tickets, search, status]);

  function createTicket(values, setError) {
    const id = `TKT-${(
      globalThis.crypto?.randomUUID?.() ||
      `${Date.now()}-${Math.random().toString(16).slice(2)}`
    )
      .slice(0, 8)
      .toUpperCase()}`;

    try {
      saveTickets((current) => [
        {
          ...values,
          id,
          status: "Open",
          updated: "Today",
        },
        ...current,
      ]);

      setSearch("");
      setStatus("");
      setCreating("");
      setNotice(`Ticket ${id} saved in this browser.`);
    } catch {
      setError("Unable to save the ticket. Please try again.");
    }
  }

  function changeStatus({ status: newStatus }, setError) {
    if (!selected) return;

    try {
      saveTickets((current) =>
        current.map((ticket) =>
          ticket.id === selectedId
            ? { ...ticket, status: newStatus, updated: "Today" }
            : ticket,
        ),
      );

      setNotice(`Ticket ${selectedId} updated.`);
      setSelectedId("");
    } catch {
      setError("Unable to update the ticket. Please try again.");
    }
  }

  const openCount = tickets.filter((ticket) => ticket.status === "Open").length;

  const progressCount = tickets.filter(
    (ticket) => ticket.status === "In progress",
  ).length;

  const resolvedCount = tickets.filter(
    (ticket) => ticket.status === "Resolved",
  ).length;

  const metrics = [
    {
      title: "Total tickets",
      value: tickets.length,
      icon: Ticket,
      description: "All support requests",
    },
    {
      title: "Open",
      value: openCount,
      icon: AlertCircle,
      description: "Awaiting attention",
    },
    {
      title: "In progress",
      value: progressCount,
      icon: Clock,
      description: "Currently being handled",
    },
    {
      title: "Resolved",
      value: resolvedCount,
      icon: CheckCircle2,
      description: "Successfully completed",
    },
  ];

  return (
    <div className="min-h-screen space-y-6 bg-slate-50 p-4 text-slate-900 sm:p-6 lg:p-8">
      {/* Page heading */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <div className="flex items-center gap-2">
            <div className="rounded-lg bg-orange-100 p-2 text-orange-600">
              <Headset size={21} />
            </div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900">
              Support
            </h1>
          </div>

          <p className="mt-2 text-sm text-slate-600">
            Track school requests and manage support tickets.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setCreating("ticket")}
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-orange-500 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-orange-600"
        >
          <Plus size={17} />
          New ticket
        </button>
      </div>

      {/* Support metrics */}
      <section>
        <h2 className="mb-3 text-sm font-bold text-slate-800">
          Support overview
        </h2>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {metrics.map((metric) => (
            <MetricCard key={metric.title} {...metric} />
          ))}
        </div>
      </section>

      {/* Tickets table */}
      <section className="overflow-hidden rounded-xl border border-slate-200 bg-white">
        <div className="flex flex-col gap-3 border-b border-slate-200 p-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="font-bold text-slate-900">Support tickets</h2>
            <p className="mt-1 text-xs text-slate-500">
              Review requests and update their progress.
            </p>
          </div>

          <div className="flex flex-col gap-2 sm:flex-row">
            <div className="relative w-full sm:w-64">
              <Search
                size={17}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              />
              <input
                type="search"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search tickets..."
                className={`${inputClass} pl-9`}
              />
            </div>

            <div className="relative">
              <Filter
                size={15}
                className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              />
              <select
                value={status}
                onChange={(event) => setStatus(event.target.value)}
                className={`${inputClass} min-w-40 pl-9`}
                aria-label="Filter by status"
              >
                <option value="">All statuses</option>
                {statuses.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[950px] text-left text-sm">
            <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
              <tr>
                <th className="px-5 py-3.5 font-semibold">Ticket</th>
                <th className="px-5 py-3.5 font-semibold">Subject</th>
                <th className="px-5 py-3.5 font-semibold">School</th>
                <th className="px-5 py-3.5 font-semibold">Priority</th>
                <th className="px-5 py-3.5 font-semibold">Updated</th>
                <th className="px-5 py-3.5 font-semibold">Status</th>
                <th className="px-5 py-3.5 text-right font-semibold">Action</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {visible.length > 0 ? (
                visible.map((ticket) => (
                  <tr
                    key={ticket.id}
                    className="transition hover:bg-orange-50/40"
                  >
                    <td className="px-5 py-4">
                      <span className="font-semibold text-orange-700">
                        {ticket.id}
                      </span>
                    </td>

                    <td className="max-w-64 px-5 py-4">
                      <p className="truncate font-semibold text-slate-900">
                        {ticket.subject}
                      </p>
                    </td>

                    <td className="px-5 py-4">
                      <span className="inline-flex items-center gap-2 text-slate-600">
                        <Building2 size={15} className="text-slate-400" />
                        {ticket.school}
                      </span>
                    </td>

                    <td className="px-5 py-4">
                      <PriorityBadge priority={ticket.priority} />
                    </td>

                    <td className="px-5 py-4 text-slate-600">
                      {ticket.updated || "—"}
                    </td>

                    <td className="px-5 py-4">
                      <StatusBadge status={ticket.status} />
                    </td>

                    <td className="px-5 py-4 text-right">
                      <button
                        type="button"
                        onClick={() => setSelectedId(ticket.id)}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 px-3 py-2 text-xs font-semibold text-slate-700 transition hover:border-orange-300 hover:bg-orange-50 hover:text-orange-700"
                      >
                        View
                        <ChevronRight size={14} />
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={7} className="px-5 py-12 text-center">
                    <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-full bg-slate-100 text-slate-400">
                      <Search size={20} />
                    </div>
                    <p className="mt-3 font-semibold text-slate-800">
                      No tickets found
                    </p>
                    <p className="mt-1 text-sm text-slate-500">
                      Try changing your search or status filter.
                    </p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="border-t border-slate-200 bg-slate-50 px-5 py-3">
          <p className="text-xs text-slate-500">
            Showing{" "}
            <span className="font-semibold text-slate-700">
              {visible.length}
            </span>{" "}
            of{" "}
            <span className="font-semibold text-slate-700">
              {tickets.length}
            </span>{" "}
            tickets
          </p>
        </div>
      </section>

      {/* Knowledge base and platform support */}
      <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
        <section className="overflow-hidden rounded-xl border border-slate-200 bg-white">
          <div className="flex items-center gap-3 border-b border-slate-200 p-5">
            <div className="rounded-lg bg-orange-100 p-2.5 text-orange-600">
              <BookOpen size={20} />
            </div>
            <div>
              <h2 className="font-bold text-slate-900">Knowledge base</h2>
              <p className="mt-1 text-xs text-slate-500">
                Quick guides for common workspace tasks.
              </p>
            </div>
          </div>

          <div className="divide-y divide-slate-100">
            {Object.keys(guides).map((title) => (
              <div
                key={title}
                className="flex items-center justify-between gap-3 px-5 py-4 transition hover:bg-slate-50"
              >
                <div className="flex min-w-0 items-center gap-3">
                  <div className="rounded-lg bg-slate-100 p-2 text-slate-600">
                    <FileText size={17} />
                  </div>
                  <p className="truncate text-sm font-semibold text-slate-800">
                    {title}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setGuide(title)}
                  className="shrink-0 text-sm font-semibold text-orange-600 transition hover:text-orange-700"
                >
                  Read guide
                </button>
              </div>
            ))}
          </div>
        </section>

        <section className="overflow-hidden rounded-xl border border-slate-200 bg-white">
          <div className="flex items-center gap-3 border-b border-slate-200 p-5">
            <div className="rounded-lg bg-orange-100 p-2.5 text-orange-600">
              <LifeBuoy size={20} />
            </div>
            <div>
              <h2 className="font-bold text-slate-900">Platform support</h2>
              <p className="mt-1 text-xs text-slate-500">
                Account, billing, and technical escalations.
              </p>
            </div>
          </div>

          <div className="p-5">
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
              <div className="flex items-center gap-2 text-sm font-semibold text-slate-800">
                <MessageSquare size={16} className="text-orange-600" />
                Need help from the platform team?
              </div>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                Create a support request for issues that require assistance from
                the platform administration team.
              </p>
            </div>

            <button
              type="button"
              onClick={() => setCreating("platform")}
              className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-lg border border-orange-300 bg-orange-50 px-4 py-2.5 text-sm font-semibold text-orange-700 transition hover:bg-orange-100"
            >
              <Plus size={16} />
              Draft support request
            </button>

            <p className="mt-3 text-xs text-slate-500">
              Requests are saved locally in this demo workspace.
            </p>
          </div>
        </section>
      </div>

      {/* Screen reader notification */}
      <span className="sr-only" role="status" aria-live="polite">
        {notice}
      </span>

      {/* New ticket dialog */}
      {creating && (
        <TicketDialog
          schools={schools}
          onClose={() => setCreating("")}
          onSave={createTicket}
        />
      )}

      {/* Ticket status dialog */}
      {selected && (
        <StatusDialog
          ticket={selected}
          onClose={() => setSelectedId("")}
          onSave={changeStatus}
        />
      )}

      {/* Knowledge base guide */}
      {guide && (
        <GuideDialog
          title={guide}
          content={guides[guide]}
          onClose={() => setGuide("")}
        />
      )}
    </div>
  );
}
