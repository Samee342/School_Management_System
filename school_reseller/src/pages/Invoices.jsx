import React, { useMemo, useState } from "react";
import {
  Plus,
  Search,
  Download,
  Coins,
  BadgeCheck,
  FileText,
  CalendarDays,
  X,
  Receipt,
  CreditCard,
  Banknote,
  Tag,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";

import { useWorkspaceData } from "../WorkspaceControls";
import { csvText, formatDate, formatNpr, portfolioDate } from "../portfolio";
import { invoiceSamples } from "../workspace-data";

const paymentChannels = ["Bank transfer", "Cash / offline", "Online payment"];

const statusStyles = {
  Paid: "bg-emerald-50 text-emerald-800 ring-emerald-200",
  Pending: "bg-amber-50 text-amber-800 ring-amber-200",
  Overdue: "bg-red-50 text-red-800 ring-red-200",
};

function StatusBadge({ status }) {
  const IconComponent =
    status === "Paid"
      ? CheckCircle2
      : status === "Overdue"
        ? AlertCircle
        : CalendarDays;

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-semibold ring-1 ring-inset ${
        statusStyles[status] || "bg-slate-100 text-slate-800 ring-slate-200"
      }`}
    >
      <IconComponent size={13} />
      {status}
    </span>
  );
}

function MetricCard({ title, value, icon: IconComponent, description }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm font-medium text-slate-700">{title}</p>
          <h3 className="mt-3 text-2xl font-bold tracking-tight text-slate-900">
            {value}
          </h3>
          {description && (
            <p className="mt-2 text-xs text-slate-600">{description}</p>
          )}
        </div>

        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-orange-50 text-orange-700">
          <IconComponent size={21} />
        </div>
      </div>
    </div>
  );
}

function InvoiceDialog({ title, note, fields, submitLabel, onClose, onSave }) {
  const initialValues = Object.fromEntries(
    fields.map((field) => [field.name, field.value ?? ""]),
  );

  const [values, setValues] = useState(initialValues);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  function updateField(name, value) {
    setValues((current) => ({ ...current, [name]: value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setSaving(true);

    try {
      await onSave(values);
      onClose();
    } catch (err) {
      setError(err.message || "Something went wrong. Please try again.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-xl bg-white shadow-2xl">
        <div className="flex items-start justify-between border-b border-slate-200 px-6 py-5">
          <div>
            <h2 className="text-lg font-bold text-slate-900">{title}</h2>
            <p className="mt-1 text-sm text-slate-600">{note}</p>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-2 text-slate-600 transition hover:bg-slate-100 hover:text-slate-900"
            aria-label="Close dialog"
          >
            <X size={19} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5 p-6">
          {fields.map((field) => (
            <div key={field.name}>
              <label className="mb-2 block text-sm font-semibold text-slate-800">
                {field.label}
                {field.required && <span className="ml-1 text-red-600">*</span>}
              </label>

              {field.options ? (
                <select
                  required={field.required}
                  value={values[field.name]}
                  onChange={(event) =>
                    updateField(field.name, event.target.value)
                  }
                  className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 outline-none transition focus:border-orange-500 focus:ring-2 focus:ring-orange-100"
                >
                  <option value="">Select {field.label.toLowerCase()}</option>
                  {field.options.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              ) : (
                <input
                  type={field.type || "text"}
                  required={field.required}
                  min={field.min}
                  step={field.step}
                  value={values[field.name]}
                  onChange={(event) =>
                    updateField(field.name, event.target.value)
                  }
                  className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 outline-none transition focus:border-orange-500 focus:ring-2 focus:ring-orange-100"
                />
              )}
            </div>
          ))}

          {error && (
            <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-800">
              {error}
            </div>
          )}

          <div className="flex justify-end gap-3 border-t border-slate-200 pt-5">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-slate-300 px-4 py-2.5 text-sm font-semibold text-slate-800 transition hover:bg-slate-100"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center gap-2 rounded-lg bg-orange-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-orange-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {saving ? "Saving..." : submitLabel}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

function ReceiptDialog({ invoice, onClose }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4">
      <div className="w-full max-w-md overflow-hidden rounded-xl bg-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-slate-200 px-6 py-5">
          <div>
            <h2 className="text-lg font-bold text-slate-900">
              Payment receipt
            </h2>
            <p className="mt-1 text-sm text-slate-600">{invoice.id}</p>
          </div>

          <button
            onClick={onClose}
            className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 hover:text-slate-900"
            aria-label="Close receipt"
          >
            <X size={19} />
          </button>
        </div>

        <div className="p-6">
          <div className="mb-6 rounded-lg bg-emerald-50 p-5 text-center">
            <CheckCircle2 className="mx-auto text-emerald-700" size={32} />
            <p className="mt-2 text-sm font-semibold text-emerald-800">
              Payment received
            </p>
            <h3 className="mt-2 text-3xl font-bold text-slate-900">
              {formatNpr(invoice.amount)}
            </h3>
          </div>

          <dl className="divide-y divide-slate-200">
            {[
              ["Invoice number", invoice.id],
              ["School", invoice.school],
              ["Payment channel", invoice.channel || "—"],
              [
                "Payment date",
                invoice.paidOn ? formatDate(invoice.paidOn) : "—",
              ],
              ["Invoice date", formatDate(invoice.issued)],
            ].map(([label, value]) => (
              <div
                key={label}
                className="flex items-center justify-between gap-4 py-3"
              >
                <dt className="text-sm font-medium text-slate-700">{label}</dt>
                <dd className="text-right text-sm font-semibold text-slate-900">
                  {value}
                </dd>
              </div>
            ))}
          </dl>

          <button
            onClick={onClose}
            className="mt-6 w-full rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-800"
          >
            Close receipt
          </button>
        </div>
      </div>
    </div>
  );
}

export function Invoices({ schools = [] }) {
  const [invoices, saveInvoices] = useWorkspaceData("invoices", invoiceSamples);

  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const [dialog, setDialog] = useState(null);
  const [notice, setNotice] = useState("");

  const selected = invoices.find(({ id }) => id === dialog?.id);
  const query = search.trim().toLowerCase();

  const visible = useMemo(
    () =>
      invoices.filter(
        (invoice) =>
          (!status || invoice.status === status) &&
          [invoice.id, invoice.school].some((value) =>
            String(value).toLowerCase().includes(query),
          ),
      ),
    [invoices, status, query],
  );

  const sum = (filterStatus) =>
    formatNpr(
      invoices
        .filter((invoice) => !filterStatus || invoice.status === filterStatus)
        .reduce((total, { amount }) => total + Number(amount || 0), 0),
    );

  const metrics = [
    {
      title: "Total invoiced",
      value: sum(),
      icon: Coins,
      description: "All invoice records",
    },
    {
      title: "Payments received",
      value: sum("Paid"),
      icon: BadgeCheck,
      description: "Successfully paid invoices",
    },
    {
      title: "Pending invoices",
      value: sum("Pending"),
      icon: FileText,
      description: "Awaiting payment",
    },
    {
      title: "Overdue amount",
      value: sum("Overdue"),
      icon: CalendarDays,
      description: "Past their due date",
    },
  ];

  function createInvoice({ school, issued, due, amount }) {
    const value = Number(amount);

    if (!Number.isFinite(value) || value <= 0) {
      throw new Error("Enter an invoice amount greater than zero.");
    }

    if (due < issued) {
      throw new Error("The due date must be on or after the issue date.");
    }

    const id = `INV-${crypto.randomUUID().slice(0, 8).toUpperCase()}`;

    saveInvoices((current) => [
      {
        id,
        school,
        issued,
        due,
        amount: value,
        status: due < portfolioDate ? "Overdue" : "Pending",
      },
      ...current,
    ]);

    setSearch("");
    setStatus("");
    setNotice(`Invoice ${id} saved.`);
  }

  function recordPayment({ channel, paidOn }) {
    if (!selected) return;

    if (paidOn < selected.issued) {
      throw new Error("The payment date must be on or after the invoice date.");
    }

    if (selected.status === "Paid") {
      throw new Error("A payment was already recorded for this invoice.");
    }

    saveInvoices((current) =>
      current.map((invoice) =>
        invoice.id === selected.id
          ? { ...invoice, status: "Paid", channel, paidOn }
          : invoice,
      ),
    );

    setNotice(`Payment for ${selected.id} recorded.`);
  }

  function exportInvoices() {
    const columns = [
      "Invoice number",
      "School",
      "Issued",
      "Due date",
      "Amount",
      "Status",
    ];

    const rows = visible.map(({ id, school, issued, due, amount, status }) => [
      id,
      school,
      issued,
      due,
      amount,
      status,
    ]);

    const csv = csvText([columns, ...rows]);
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "invoices.csv";
    link.click();

    URL.revokeObjectURL(url);
  }

  return (
    <div className="min-h-screen space-y-6 bg-slate-50 p-4 sm:p-6 lg:p-8">
      {/* Page heading */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            Invoices & Payments
          </h1>
          <p className="mt-1 text-sm text-slate-700">
            Manage school billing and record commercial payments.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setDialog({ type: "create" })}
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-orange-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-orange-700"
        >
          <Plus size={18} />
          Create invoice
        </button>
      </div>

      {/* Metrics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {metrics.map((metric) => (
          <MetricCard key={metric.title} {...metric} />
        ))}
      </div>

      {/* Search and filters */}
      <div className="flex flex-col gap-3 rounded-xl border border-slate-200 bg-white p-4 lg:flex-row lg:items-center">
        <div className="relative flex-1">
          <Search
            size={18}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-600"
          />
          <input
            type="text"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search invoice or school..."
            className="w-full rounded-lg border border-slate-300 py-2.5 pl-10 pr-4 text-sm text-slate-900 outline-none placeholder:text-slate-500 focus:border-orange-500 focus:ring-2 focus:ring-orange-100"
          />
        </div>

        <select
          value={status}
          onChange={(event) => setStatus(event.target.value)}
          className="rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm font-medium text-slate-900 outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-100"
        >
          <option value="">All statuses</option>
          <option value="Paid">Paid</option>
          <option value="Pending">Pending</option>
          <option value="Overdue">Overdue</option>
        </select>

        <button
          type="button"
          disabled={!visible.length}
          onClick={exportInvoices}
          className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-300 px-4 py-2.5 text-sm font-semibold text-slate-800 transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <Download size={17} />
          Export invoices
        </button>
      </div>

      {/* Invoice table */}
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
        <div className="flex flex-col gap-1 border-b border-slate-200 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
          <h2 className="font-bold text-slate-900">Invoice records</h2>
          <p className="text-xs font-medium text-slate-600">
            Showing {visible.length} of {invoices.length} invoices
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[850px] text-left">
            <thead className="bg-slate-100">
              <tr>
                {[
                  "Invoice number",
                  "School",
                  "Issued",
                  "Due date",
                  "Amount",
                  "Status",
                  "Action",
                ].map((heading) => (
                  <th
                    key={heading}
                    className="px-5 py-3.5 text-xs font-bold uppercase tracking-wide text-slate-700"
                  >
                    {heading}
                  </th>
                ))}
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-200">
              {visible.length ? (
                visible.map((invoice) => (
                  <tr
                    key={invoice.id}
                    className="transition hover:bg-orange-50/50"
                  >
                    <td className="px-5 py-4">
                      <span className="font-semibold text-slate-900">
                        {invoice.id}
                      </span>
                    </td>

                    <td className="px-5 py-4 text-sm font-medium text-slate-800">
                      {invoice.school}
                    </td>

                    <td className="px-5 py-4 text-sm text-slate-700">
                      {formatDate(invoice.issued)}
                    </td>

                    <td className="px-5 py-4 text-sm text-slate-700">
                      {formatDate(invoice.due)}
                    </td>

                    <td className="px-5 py-4 text-sm font-bold text-slate-900">
                      {formatNpr(invoice.amount)}
                    </td>

                    <td className="px-5 py-4">
                      <StatusBadge status={invoice.status} />
                    </td>

                    <td className="px-5 py-4">
                      <button
                        type="button"
                        onClick={() =>
                          setDialog({
                            type:
                              invoice.status === "Paid" ? "receipt" : "payment",
                            id: invoice.id,
                          })
                        }
                        className="whitespace-nowrap rounded-lg border border-orange-200 bg-orange-50 px-3 py-2 text-xs font-bold text-orange-800 transition hover:border-orange-400 hover:bg-orange-100"
                      >
                        {invoice.status === "Paid"
                          ? "View receipt"
                          : "Record payment"}
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan={7}
                    className="px-5 py-12 text-center text-sm font-medium text-slate-700"
                  >
                    <FileText
                      className="mx-auto mb-3 text-slate-500"
                      size={30}
                    />
                    No invoices found matching your search.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Payment channels */}
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
        <div className="border-b border-slate-200 px-5 py-4">
          <h2 className="font-bold text-slate-900">Payment channels</h2>
          <p className="mt-1 text-sm text-slate-600">
            Available methods for recording school payments.
          </p>
        </div>

        <div className="grid grid-cols-1 divide-y divide-slate-200 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {paymentChannels.map((channel, index) => {
            const ChannelIcon = [Receipt, Banknote, CreditCard][index];

            return (
              <div key={channel} className="flex items-center gap-3 p-5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-orange-50 text-orange-700">
                  <ChannelIcon size={21} />
                </div>

                <div>
                  <h3 className="text-sm font-bold text-slate-900">
                    {channel}
                  </h3>
                  <p className="mt-1 text-xs text-slate-600">
                    {index === 2
                      ? "Provider setup required"
                      : "Available for manual recording"}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <p role="status" className="sr-only">
        {notice}
      </p>

      {/* Create invoice dialog */}
      {dialog?.type === "create" && (
        <InvoiceDialog
          title="Create invoice"
          note="Save a local billing record for a partner school."
          fields={[
            {
              name: "school",
              label: "School",
              options: schools.map(({ name }) => name),
              required: true,
            },
            {
              name: "issued",
              label: "Issue date",
              type: "date",
              value: portfolioDate,
              required: true,
            },
            {
              name: "due",
              label: "Due date",
              type: "date",
              required: true,
            },
            {
              name: "amount",
              label: "Amount (NPR)",
              type: "number",
              min: "0.01",
              step: "0.01",
              required: true,
            },
          ]}
          submitLabel="Save invoice"
          onClose={() => setDialog(null)}
          onSave={createInvoice}
        />
      )}

      {/* Record payment dialog */}
      {dialog?.type === "payment" && selected && (
        <InvoiceDialog
          title="Record payment"
          note={`${selected.id} · ${formatNpr(selected.amount)}. This records a payment locally.`}
          fields={[
            {
              name: "channel",
              label: "Payment channel",
              options: paymentChannels,
              required: true,
            },
            {
              name: "paidOn",
              label: "Payment date",
              type: "date",
              value: portfolioDate,
              required: true,
            },
          ]}
          submitLabel="Save payment record"
          onClose={() => setDialog(null)}
          onSave={recordPayment}
        />
      )}

      {/* Receipt dialog */}
      {dialog?.type === "receipt" && selected && (
        <ReceiptDialog invoice={selected} onClose={() => setDialog(null)} />
      )}
    </div>
  );
}
