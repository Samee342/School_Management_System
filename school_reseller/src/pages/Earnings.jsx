import React from "react";
import {
  Download,
  Coins,
  FileText,
  ChartNoAxesCombined,
  Tag,
  TrendingUp,
  CalendarDays,
  Wallet,
} from "lucide-react";

import { RevenueChart } from "../RevenueChart";
import { csvText, formatDate, formatNpr } from "../portfolio";
import { earningEntries } from "../workspace-data";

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

function EarningsEntries({ entries }) {
  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
      <div className="border-b border-slate-200 px-5 py-4">
        <h2 className="font-bold text-slate-900">Recent earnings entries</h2>
        <p className="mt-1 text-sm text-slate-600">
          Detailed breakdown of revenue and wholesale costs.
        </p>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[850px] text-left">
          <thead className="bg-slate-100">
            <tr>
              {[
                "Date",
                "School",
                "Type",
                "Revenue",
                "Wholesale",
                "Gross margin",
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
            {entries.length ? (
              entries.map(({ date, school, type, collections, cost }) => (
                <tr
                  key={`${date}-${school}`}
                  className="transition hover:bg-orange-50/50"
                >
                  <td className="whitespace-nowrap px-5 py-4 text-sm text-slate-700">
                    {formatDate(date)}
                  </td>

                  <td className="px-5 py-4 text-sm font-semibold text-slate-900">
                    {school}
                  </td>

                  <td className="px-5 py-4">
                    <span className="inline-flex rounded-md bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-800">
                      {type}
                    </span>
                  </td>

                  <td className="whitespace-nowrap px-5 py-4 text-sm font-semibold text-slate-900">
                    {formatNpr(collections)}
                  </td>

                  <td className="whitespace-nowrap px-5 py-4 text-sm text-slate-800">
                    {formatNpr(cost)}
                  </td>

                  <td className="whitespace-nowrap px-5 py-4 text-sm font-bold text-emerald-800">
                    {formatNpr(collections - cost)}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan={6}
                  className="px-5 py-12 text-center text-sm font-medium text-slate-700"
                >
                  No earnings entries available.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="border-t border-slate-200 px-5 py-3">
        <p className="text-xs font-medium text-slate-600">
          Showing {entries.length} earnings entries
        </p>
      </div>
    </div>
  );
}

export function Earnings({ revenue }) {
  const { collections = 0, cost = 0, amount = 0, months = [] } = revenue || {};

  const margin = collections ? (amount / collections) * 100 : 0;

  const cards = [
    {
      title: "School collections",
      value: formatNpr(collections),
      icon: Coins,
      description: "Total amount collected",
    },
    {
      title: "Wholesale cost",
      value: formatNpr(cost),
      icon: FileText,
      description: "Total wholesale expenses",
    },
    {
      title: "Gross margin",
      value: formatNpr(amount),
      icon: ChartNoAxesCombined,
      description: "Collections after wholesale cost",
    },
    {
      title: "Gross margin rate",
      value: `${margin.toFixed(1)}%`,
      icon: Tag,
      description: "Margin as a share of collections",
    },
  ];

  function exportReport() {
    const rows = months.map(({ month, collections, cost }) => [
      month,
      collections,
      cost,
      collections - cost,
    ]);

    const csv = csvText([
      [
        "Month",
        "Collections (NPR)",
        "Wholesale cost (NPR)",
        "Gross margin (NPR)",
      ],
      ...rows,
    ]);

    const blob = new Blob([csv], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "earnings-report.csv";
    link.click();

    URL.revokeObjectURL(url);
  }

  return (
    <div className="min-h-screen space-y-6 bg-slate-50 p-4 sm:p-6 lg:p-8">
      {/* Page heading */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            Earnings
          </h1>
          <p className="mt-1 text-sm text-slate-700">
            Monitor school collections, wholesale cost, and gross margin.
          </p>
        </div>

        <button
          type="button"
          onClick={exportReport}
          className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 transition hover:border-orange-300 hover:bg-orange-50 hover:text-orange-800"
        >
          <Download size={17} />
          Export report
        </button>
      </div>

      {/* Earnings metrics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {cards.map((card) => (
          <MetricCard key={card.title} {...card} />
        ))}
      </div>

      {/* Chart and margin details */}
      <div className="grid grid-cols-1 gap-5 xl:grid-cols-3">
        <div className="min-w-0 rounded-xl border border-slate-200 bg-white p-5 xl:col-span-2">
          <div className="mb-5">
            <h2 className="font-bold text-slate-900">
              Revenue & wholesale trend
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Monthly comparison of school collections and wholesale costs.
            </p>
          </div>

          <RevenueChart months={months} title="Revenue & wholesale trend" />
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <div className="flex items-center justify-between gap-3">
            <div>
              <h2 className="font-bold text-slate-900">
                Margin for selected period
              </h2>
              <p className="mt-1 text-sm text-slate-600">
                Financial performance overview
              </p>
            </div>

            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-orange-50 text-orange-700">
              <TrendingUp size={20} />
            </div>
          </div>

          <div className="mt-7">
            <p className="text-sm font-medium text-slate-700">
              School collections
            </p>
            <h3 className="mt-2 text-2xl font-bold text-slate-900">
              {formatNpr(collections)}
            </h3>

            <div className="mt-5 flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-700">
                Gross margin rate
              </span>
              <span className="text-sm font-bold text-orange-700">
                {margin.toFixed(1)}%
              </span>
            </div>

            <div
              className="mt-2 h-2.5 overflow-hidden rounded-full bg-slate-200"
              role="progressbar"
              aria-label="Gross margin rate"
              aria-valuenow={Math.max(0, Math.min(margin, 100))}
              aria-valuemin={0}
              aria-valuemax={100}
            >
              <div
                className="h-full rounded-full bg-orange-500 transition-all duration-500"
                style={{
                  width: `${Math.max(0, Math.min(margin, 100))}%`,
                }}
              />
            </div>
          </div>

          <div className="my-6 border-t border-slate-200" />

          <dl className="space-y-4">
            <div className="flex items-center justify-between gap-3">
              <dt className="flex items-center gap-2 text-sm font-medium text-slate-700">
                <Wallet size={16} className="text-slate-500" />
                Gross margin
              </dt>
              <dd className="text-sm font-bold text-emerald-800">
                {formatNpr(amount)}
              </dd>
            </div>

            <div className="flex items-center justify-between gap-3">
              <dt className="flex items-center gap-2 text-sm font-medium text-slate-700">
                <Coins size={16} className="text-slate-500" />
                Wholesale cost
              </dt>
              <dd className="text-sm font-bold text-slate-900">
                {formatNpr(cost)}
              </dd>
            </div>

            <div className="flex items-center justify-between gap-3">
              <dt className="flex items-center gap-2 text-sm font-medium text-slate-700">
                <CalendarDays size={16} className="text-slate-500" />
                Reporting months
              </dt>
              <dd className="text-sm font-bold text-slate-900">
                {months.length}
              </dd>
            </div>
          </dl>

          <p className="mt-6 rounded-lg bg-slate-100 p-3 text-xs leading-5 text-slate-700">
            Amounts exclude taxes and operating expenses.
          </p>
        </div>
      </div>

      {/* Earnings entries */}
      <EarningsEntries entries={earningEntries} />
    </div>
  );
}
