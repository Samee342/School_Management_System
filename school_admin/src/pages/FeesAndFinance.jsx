import React, { useState } from "react";
import {
  CalendarCheck,
  Coins,
  FileText,
  Wallet,
  ArrowUpRight,
  Receipt,
  CreditCard,
  BookOpen,
} from "lucide-react";

import {
  AdminDetails,
  AdminDirectory,
  AdminHeading,
  AdminCard,
  AdminTable,
  column,
  date,
  money,
} from "../AdminUI";

import {
  byId,
  feeHeads,
  invoiceStatus,
  recordPayment,
  snapshotDate,
  sum,
} from "../school-model";

import { schoolSections } from "../school-sections";
import { action, editSchoolRecord, invoiceColumns } from "../SchoolRecords";

export function FeesAndFinance({ db, commit, showDialog }) {
  const [tab, setTab] = useState("Invoices");

  const total = sum(db.invoices, ({ amount }) => amount);
  const paid = sum(db.invoices, ({ paid }) => paid);
  const outstanding = total - paid;
  const today = snapshotDate(db.year);

  const studentName = (id) => byId(db.students, id)?.name ?? id;

  const collectionRate = total > 0 ? Math.round((paid / total) * 100) : 0;

  const openPayment = (invoice) =>
    showDialog({
      title: "Record fee payment",
      note: `Balance for ${studentName(invoice.student)} · ${money(invoice.amount - invoice.paid)}`,
      fields: [
        {
          name: "amount",
          label: "Payment (NPR)",
          type: "number",
          min: 0.01,
          max: invoice.amount - invoice.paid,
          step: ".01",
          value: invoice.amount - invoice.paid,
        },
        {
          name: "method",
          label: "Method",
          options: ["Cash", "Bank transfer", "Offline payment"],
          value: "Cash",
        },
        {
          name: "date",
          label: "Payment date",
          type: "date",
          value: today,
        },
      ],
      submit: "Save payment record",
      save: (values) =>
        commit((current) => recordPayment(current, invoice.id, values)),
    });

  const receipt = (row, isPayment) =>
    showDialog({
      title: isPayment ? "Payment receipt" : "Invoice details",
      content: (
        <AdminDetails
          items={[
            ["Reference", row.id],
            ["Student", studentName(row.student)],
            ["Amount", money(row.amount)],
            [
              isPayment ? "Method" : "Fee head",
              isPayment ? row.method : row.head,
            ],
            ["Date", date(row.date)],
          ]}
        />
      ),
    });

  const metrics = [
    {
      label: "Total billed",
      value: money(total),
      note: `${db.invoices.length} invoices generated`,
      icon: FileText,
    },
    {
      label: "Collected",
      value: money(paid),
      note: `${collectionRate}% collection rate`,
      icon: Wallet,
    },
    {
      label: "Outstanding",
      value: money(outstanding),
      note: "Remaining fee balance",
      icon: Coins,
    },
    {
      label: "Total invoices",
      value: db.invoices.length,
      note: "All invoice records",
      icon: Receipt,
    },
  ];

  const tabs = [
    { label: "Invoices", icon: FileText },
    { label: "Payments & receipts", icon: CreditCard },
    { label: "Fee structure", icon: BookOpen },
  ];

  return (
    <div className="admin-page space-y-6">
      {/* PAGE HEADING */}
      <AdminHeading
        title="Fees & Finance"
        description={schoolSections.invoices.description}
        action="Create invoice"
        onAction={() => editSchoolRecord("invoices", db, showDialog, commit)}
      />

      {/* FINANCIAL OVERVIEW */}
      <section className="overflow-hidden rounded-xl border border-gray-200 bg-white">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-gray-100 px-5 py-5">
          <div>
            <div className="mb-1 text-[10px] font-bold uppercase tracking-[1.5px] text-amber-700">
              Financial overview
            </div>

            <h2 className="text-lg font-semibold text-gray-900">
              School fee summary
            </h2>

            <p className="mt-1 text-xs text-gray-500">
              Monitor fee collections and outstanding payments.
            </p>
          </div>

          <div className="flex items-center gap-2 rounded-lg border border-gray-200 bg-gray-50 px-3 py-2 text-xs text-gray-600">
            <CalendarCheck size={15} className="text-amber-700" />
            Academic year {db.year}
          </div>
        </div>

        {/* METRIC CARDS */}
        <div className="grid grid-cols-1 divide-y divide-gray-100 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x lg:divide-y-0">
          {metrics.map((item) => {
            const Icon = item.icon;

            return (
              <div key={item.label} className="min-w-0 p-5">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-xs font-medium text-gray-500">
                    {item.label}
                  </span>

                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-amber-50 text-amber-700">
                    <Icon size={18} />
                  </div>
                </div>

                <h3 className="mt-4 break-words text-xl font-bold tracking-tight text-gray-900">
                  {item.value}
                </h3>

                <p className="mt-1 text-[11px] text-gray-400">{item.note}</p>
              </div>
            );
          })}
        </div>

        {/* COLLECTION PROGRESS */}
        <div className="border-t border-gray-100 bg-gray-50/70 px-5 py-4">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <div>
              <p className="text-xs font-semibold text-gray-700">
                Fee collection progress
              </p>
              <p className="mt-1 text-[11px] text-gray-500">
                {money(paid)} collected out of {money(total)}
              </p>
            </div>

            <span className="text-sm font-bold text-amber-700">
              {collectionRate}%
            </span>
          </div>

          <div
            className="h-2 w-full overflow-hidden rounded-full bg-gray-200"
            role="progressbar"
            aria-valuenow={collectionRate}
            aria-valuemin={0}
            aria-valuemax={100}
          >
            <div
              className="h-full rounded-full bg-amber-600 transition-all duration-500"
              style={{ width: `${collectionRate}%` }}
            />
          </div>
        </div>
      </section>

      {/* TABS */}
      <div className="border-b border-gray-200">
        <div className="flex gap-2 overflow-x-auto">
          {tabs.map(({ label, icon: Icon }) => (
            <button
              key={label}
              type="button"
              onClick={() => setTab(label)}
              className={`flex shrink-0 items-center gap-2 border-b-2 px-4 py-3 text-xs font-semibold transition ${
                tab === label
                  ? "border-amber-600 text-amber-700"
                  : "border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-800"
              }`}
            >
              <Icon size={15} />
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* INVOICES */}
      {tab === "Invoices" && (
        <section className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="text-base font-semibold text-gray-900">
                Invoices
              </h3>
              <p className="mt-1 text-xs text-gray-500">
                Manage student invoices and record fee payments.
              </p>
            </div>

            <span className="rounded-md border border-gray-200 bg-white px-3 py-1.5 text-[11px] font-medium text-gray-500">
              {db.invoices.length} records
            </span>
          </div>

          <AdminDirectory
            key={tab}
            label="Invoices"
            rows={db.invoices}
            columns={invoiceColumns(db)}
            filters={[
              {
                key: "status",
                label: "statuses",
                value: (row) => invoiceStatus(row, today),
                options: ["Paid", "Partial", "Pending", "Overdue"],
              },
            ]}
            filename="school-invoices"
            actions={(row) => (
              <>
                {action("View", () => receipt(row, false))}

                {row.paid < row.amount &&
                  action("Record payment", () => openPayment(row))}
              </>
            )}
          />
        </section>
      )}

      {/* PAYMENTS */}
      {tab === "Payments & receipts" && (
        <section className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="text-base font-semibold text-gray-900">
                Payments & receipts
              </h3>
              <p className="mt-1 text-xs text-gray-500">
                View payment transactions and receipt records.
              </p>
            </div>

            <span className="rounded-md border border-gray-200 bg-white px-3 py-1.5 text-[11px] font-medium text-gray-500">
              {db.payments.length} records
            </span>
          </div>

          <AdminDirectory
            key={tab}
            label="Payments and receipts"
            rows={db.payments}
            columns={[
              column("Receipt", "id"),
              column("Student", ({ student }) => studentName(student)),
              column("Invoice", "invoice"),
              column("Method", "method"),
              column("Amount", "amount", money),
              column("Date", "date", date),
            ]}
            filename="school-receipts"
            actions={(row) => action("Receipt", () => receipt(row, true))}
          />
        </section>
      )}

      {/* FEE STRUCTURE */}
      {tab === "Fee structure" && (
        <section className="space-y-4">
          <div>
            <h3 className="text-base font-semibold text-gray-900">
              Fee structure
            </h3>
            <p className="mt-1 text-xs text-gray-500">
              Review fee heads and their billing schedules.
            </p>
          </div>

          <div className="overflow-hidden rounded-xl border border-gray-200 bg-white">
            <div className="border-b border-gray-100 px-5 py-4">
              <h4 className="text-sm font-semibold text-gray-800">
                Fee heads and schedules
              </h4>
              <p className="mt-1 text-xs text-gray-500">
                Available school fee categories.
              </p>
            </div>

            <div className="p-4">
              <AdminTable
                label="Fee structure"
                rows={feeHeads.map(([id, frequency, amount]) => ({
                  id,
                  frequency,
                  amount,
                }))}
                columns={[
                  column("Fee head", "id"),
                  column("Billing frequency", "frequency"),
                  column("Sample amount", "amount", money),
                ]}
              />
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
