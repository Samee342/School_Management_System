import React from "react";
import {
  School,
  Layers,
  Laptop,
  Coins,
  Plus,
  TrendingUp,
  TrendingDown,
  CalendarDays,
  CheckCircle2,
  Clock,
  Ban,
  Info,
  ArrowRight,
  GraduationCap,
  Receipt,
} from "lucide-react";

import { RevenueChart } from "../RevenueChart";
import {
  formatDate,
  formatMonth,
  formatNpr,
  getSubscription,
  licenseCapacity,
} from "../portfolio";

function Metrics({ total, active, revenue, period }) {
  const metrics = [
    {
      label: "My schools",
      value: total,
      icon: School,
      change: ((total / 12 - 1) * 100).toFixed(1),
      description: "Compared to last month",
    },
    {
      label: "Active subscriptions",
      value: active,
      icon: Layers,
      change: ((active / 11 - 1) * 100).toFixed(1),
      description: "Compared to last month",
    },
    {
      label: "License usage",
      value: `${total} / ${licenseCapacity}`,
      icon: Laptop,
      description: `${licenseCapacity > 0 ? ((total / licenseCapacity) * 100).toFixed(1) : 0}% of licenses used`,
      usage: true,
    },
    {
      label:
        period === "this-month" ? "Revenue this month" : "Revenue for period",
      value: formatNpr(revenue.amount),
      icon: Coins,
      change: revenue.change,
      description:
        period === "this-month" ? "Compared to last month" : "Vs. prior period",
    },
  ];

  return (
    <section aria-label="Partner metrics">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {metrics.map((metric) => {
          const Icon = metric.icon;
          const change = Number(metric.change);
          const isNegative = change < 0;

          return (
            <div
              key={metric.label}
              className="rounded-xl border border-slate-200 bg-white p-5 transition hover:border-orange-200"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-sm font-medium text-slate-600">
                    {metric.label}
                  </p>

                  <p className="mt-2 break-words text-2xl font-bold tracking-tight text-slate-900">
                    {metric.value}
                  </p>
                </div>

                <div className="shrink-0 rounded-lg bg-orange-50 p-3 text-orange-600">
                  <Icon size={21} />
                </div>
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-1.5">
                {metric.usage ? (
                  <>
                    <span className="text-sm font-bold text-orange-600">
                      {metric.description.split("%")[0]}%
                    </span>
                    <span className="text-xs text-slate-500">of licenses</span>
                  </>
                ) : (
                  <>
                    <span
                      className={`inline-flex items-center gap-1 text-xs font-bold ${
                        isNegative ? "text-red-600" : "text-emerald-600"
                      }`}
                    >
                      {isNegative ? (
                        <TrendingDown size={14} />
                      ) : (
                        <TrendingUp size={14} />
                      )}
                      {isNegative ? "" : "+"}
                      {metric.change}%
                    </span>
                    <span className="text-xs text-slate-500">
                      {metric.description}
                    </span>
                  </>
                )}
              </div>

              {metric.usage && (
                <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-slate-100">
                  <div
                    className="h-full rounded-full bg-orange-500 transition-all"
                    style={{
                      width: `${Math.min(
                        100,
                        licenseCapacity > 0
                          ? (total / licenseCapacity) * 100
                          : 0,
                      )}%`,
                    }}
                  />
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}

function SubscriptionStatus({ portfolio, total }) {
  const active = portfolio.active || 0;
  const expiring = portfolio.expiring || 0;
  const suspended = portfolio.suspended || 0;
  const pending = portfolio.pending || 0;

  const percentage = (count) =>
    total > 0 ? ((count / total) * 100).toFixed(1) : "0.0";

  const activeShare = total > 0 ? (active / total) * 100 : 0;
  const expiringEnd = total > 0 ? ((active + expiring) / total) * 100 : 0;
  const suspendedEnd =
    total > 0 ? ((active + expiring + suspended) / total) * 100 : 0;

  const ring = `conic-gradient(
    #f97316 0% ${activeShare}%,
    #fbbf24 ${activeShare}% ${expiringEnd}%,
    #fdba74 ${expiringEnd}% ${suspendedEnd}%,
    #cbd5e1 ${suspendedEnd}% 100%
  )`;

  const statuses = [
    {
      label: "Active",
      count: active,
      color: "bg-orange-500",
      icon: CheckCircle2,
    },
    {
      label: "Expiring (≤ 30 days)",
      count: expiring,
      color: "bg-amber-400",
      icon: Clock,
    },
    {
      label: "Suspended",
      count: suspended,
      color: "bg-orange-300",
      icon: Ban,
    },
    ...(pending > 0
      ? [
          {
            label: "Pending",
            count: pending,
            color: "bg-slate-300",
            icon: Clock,
          },
        ]
      : []),
  ];

  return (
    <section className="rounded-xl border border-slate-200 bg-white p-5">
      <div className="mb-5 flex items-center justify-between">
        <div>
          <h2 className="font-bold text-slate-900">Subscription status</h2>
          <p className="mt-1 text-xs text-slate-500">
            Distribution of your school subscriptions
          </p>
        </div>

        <div className="rounded-lg bg-orange-50 p-2 text-orange-600">
          <Layers size={19} />
        </div>
      </div>

      <div className="flex flex-col items-center gap-6 sm:flex-row sm:justify-around">
        {/* Donut chart */}
        <div
          className="relative flex h-40 w-40 shrink-0 items-center justify-center rounded-full"
          style={{ background: ring }}
          role="img"
          aria-label={`${active} active subscriptions out of ${total} total subscriptions`}
        >
          <div className="absolute inset-[17px] flex flex-col items-center justify-center rounded-full bg-white">
            <span className="text-3xl font-bold text-slate-900">{active}</span>
            <span className="mt-0.5 text-xs font-medium text-slate-500">
              Active
            </span>
          </div>
        </div>

        {/* Legend */}
        <div className="w-full flex-1 space-y-4">
          {statuses.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.label}
                className="flex items-center justify-between gap-3"
              >
                <div className="flex min-w-0 items-center gap-2">
                  <span
                    className={`h-2.5 w-2.5 shrink-0 rounded-full ${item.color}`}
                  />
                  <span className="truncate text-sm text-slate-600">
                    {item.label}
                  </span>
                </div>

                <div className="shrink-0 text-right">
                  <span className="text-sm font-bold text-slate-900">
                    {item.count}
                  </span>
                  <span className="ml-1 text-xs text-slate-500">
                    ({percentage(item.count)}%)
                  </span>
                </div>
              </div>
            );
          })}

          <div className="flex items-center justify-between border-t border-slate-200 pt-3">
            <span className="text-sm font-bold text-slate-800">
              Total subscriptions
            </span>
            <span className="text-sm font-bold text-slate-900">{total}</span>
          </div>
        </div>
      </div>
    </section>
  );
}

function StatusBadge({ status }) {
  const normalized = status?.startsWith("Expiring") ? "Expiring" : status;

  const styles = {
    Active: "bg-emerald-50 text-emerald-700 ring-emerald-200",
    Expiring: "bg-amber-50 text-amber-700 ring-amber-200",
    Suspended: "bg-red-50 text-red-700 ring-red-200",
    Pending: "bg-slate-100 text-slate-700 ring-slate-200",
  };

  return (
    <span
      className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ring-inset ${
        styles[normalized] || styles.Pending
      }`}
    >
      {normalized || "Unknown"}
    </span>
  );
}

function SchoolTable({ schools }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[580px] text-left text-sm">
        <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
          <tr>
            <th className="px-4 py-3 font-semibold">School name</th>
            <th className="px-4 py-3 font-semibold">Plan</th>
            <th className="px-4 py-3 font-semibold">Renewal</th>
            <th className="px-4 py-3 font-semibold">Status</th>
          </tr>
        </thead>

        <tbody className="divide-y divide-slate-100">
          {schools.map(({ id, name, plan, renewal, status }) => (
            <tr key={id} className="transition hover:bg-orange-50/40">
              <td className="px-4 py-3.5">
                <div className="flex items-center gap-2.5">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-orange-50 text-orange-600">
                    <GraduationCap size={17} />
                  </div>
                  <span className="font-semibold text-slate-800">{name}</span>
                </div>
              </td>

              <td className="px-4 py-3.5 text-slate-600">{plan}</td>

              <td className="px-4 py-3.5 text-slate-600">
                <time dateTime={renewal}>{formatDate(renewal)}</time>
              </td>

              <td className="px-4 py-3.5">
                <StatusBadge status={status} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {schools.length === 0 && (
        <div className="px-5 py-12 text-center">
          <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-full bg-slate-100 text-slate-400">
            <School size={21} />
          </div>
          <p className="mt-3 font-semibold text-slate-800">No schools found</p>
          <p className="mt-1 text-sm text-slate-500">
            No schools match your search.
          </p>
        </div>
      )}
    </div>
  );
}

function Renewals({ schools }) {
  return (
    <section className="rounded-xl border border-slate-200 bg-white p-5">
      <div className="mb-4 flex items-center justify-between gap-3">
        <div>
          <h2 className="font-bold text-slate-900">Upcoming renewals</h2>
          <p className="mt-1 text-xs text-slate-500">
            Schools approaching their renewal date
          </p>
        </div>

        <a
          href="#subscriptions"
          className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-orange-600 transition hover:text-orange-700"
          aria-label="View all upcoming renewals"
        >
          View all
          <ArrowRight size={14} />
        </a>
      </div>

      {schools.length > 0 ? (
        <ul className="divide-y divide-slate-100">
          {schools.map((school) => {
            const { id, name, renewal, plan, annualAmount } =
              getSubscription(school);

            return (
              <li
                key={id}
                className="flex items-center gap-3 py-4 first:pt-1 last:pb-1"
              >
                <time
                  className="flex h-12 w-12 shrink-0 flex-col items-center justify-center rounded-lg border border-orange-100 bg-orange-50"
                  dateTime={renewal}
                  aria-label={formatDate(renewal)}
                >
                  <strong className="text-lg leading-5 text-orange-700">
                    {renewal.slice(-2)}
                  </strong>
                  <span className="text-[10px] font-semibold uppercase text-orange-600">
                    {formatMonth(renewal)}
                  </span>
                </time>

                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold text-slate-900">
                    {name}
                  </p>
                  <p className="mt-1 text-xs text-slate-500">{plan} Plan</p>
                </div>

                <span className="shrink-0 text-sm font-bold text-slate-800">
                  {formatNpr(annualAmount)}
                </span>
              </li>
            );
          })}
        </ul>
      ) : (
        <div className="py-10 text-center">
          <CalendarDays size={25} className="mx-auto text-slate-300" />
          <p className="mt-2 text-sm font-semibold text-slate-700">
            No upcoming renewals
          </p>
          <p className="mt-1 text-xs text-slate-500">
            There are no renewal records to display.
          </p>
        </div>
      )}
    </section>
  );
}

function LicenseNotice({ total, available }) {
  const usedPercentage =
    licenseCapacity > 0 ? Math.min(100, (total / licenseCapacity) * 100) : 0;

  return (
    <div className="rounded-xl border border-orange-200 bg-orange-50 p-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-3">
          <div className="rounded-lg bg-white p-2 text-orange-600">
            <Info size={18} />
          </div>

          <div>
            <p className="text-sm font-semibold text-slate-900">
              License capacity
            </p>
            <p className="mt-1 text-sm text-slate-600">
              {total} of {licenseCapacity} licenses in use.
              <strong className="ml-1 text-orange-700">
                {available} {available === 1 ? "license" : "licenses"}{" "}
                available.
              </strong>
            </p>
          </div>
        </div>

        <div className="w-full sm:w-44">
          <div className="mb-1.5 flex justify-between text-xs font-medium text-slate-600">
            <span>Usage</span>
            <span>{usedPercentage.toFixed(1)}%</span>
          </div>

          <div className="h-2 overflow-hidden rounded-full bg-white">
            <div
              className="h-full rounded-full bg-orange-500 transition-all"
              style={{ width: `${usedPercentage}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export function Overview({ schools = [], portfolio, revenue, period }) {
  const safePortfolio = portfolio || {};
  const safeRevenue = revenue || {
    amount: 0,
    change: 0,
    months: [],
  };

  const active = safePortfolio.active || 0;
  const upcoming = safePortfolio.upcoming || [];
  const available = safePortfolio.available ?? licenseCapacity;

  return (
    <div className="min-h-screen space-y-6 bg-slate-50 p-4 text-slate-900 sm:p-6 lg:p-8">
      {/* Page heading */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            Reseller Dashboard
          </h1>
          <p className="mt-1.5 text-sm text-slate-600">
            Manage your school portfolio and subscriptions.
          </p>
        </div>

        <a
          href="#onboard"
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-orange-500 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-orange-600"
        >
          <Plus size={18} />
          Onboard school
        </a>
      </div>

      {/* Metrics */}
      <Metrics
        total={schools.length}
        active={active}
        revenue={safeRevenue}
        period={period}
      />

      {/* Charts */}
      <div className="grid grid-cols-1 gap-5 xl:grid-cols-[1.5fr_1fr]">
        <section className="min-w-0 overflow-hidden rounded-xl border border-slate-200 bg-white p-5">
          <div className="mb-4">
            <h2 className="font-bold text-slate-900">Revenue overview</h2>
            <p className="mt-1 text-xs text-slate-500">
              Revenue performance over time
            </p>
          </div>

          <div className="min-w-0">
            <RevenueChart months={safeRevenue.months || []} />
          </div>
        </section>

        <SubscriptionStatus portfolio={safePortfolio} total={schools.length} />
      </div>

      {/* School list and renewals */}
      <div className="grid grid-cols-1 gap-5 xl:grid-cols-[1.5fr_1fr]">
        <section className="min-w-0 overflow-hidden rounded-xl border border-slate-200 bg-white">
          <div className="flex items-center justify-between gap-3 border-b border-slate-200 px-5 py-4">
            <div>
              <h2 className="font-bold text-slate-900">My schools</h2>
              <p className="mt-1 text-xs text-slate-500">
                Recently added schools in your portfolio
              </p>
            </div>

            <a
              href="#schools"
              className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-orange-600 transition hover:text-orange-700"
              aria-label="View all schools"
            >
              View all
              <ArrowRight size={14} />
            </a>
          </div>

          <SchoolTable schools={schools.slice(0, 5)} />
        </section>

        <Renewals schools={upcoming.slice(0, 3)} />
      </div>

      {/* License capacity */}
      <LicenseNotice total={schools.length} available={available} />
    </div>
  );
}
