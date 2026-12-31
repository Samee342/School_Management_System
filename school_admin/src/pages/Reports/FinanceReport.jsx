import React, { useMemo, useState } from "react";
import {
  Wallet,
  TrendingUp,
  TrendingDown,
  CreditCard,
  Download,
  Search,
  ArrowUpRight,
  ArrowDownRight,
  Receipt,
  Banknote,
  CalendarDays,
  Filter,
  CircleDollarSign,
  PiggyBank,
  Scale,
  CheckCircle2,
  AlertTriangle,
  Info,
  Percent,
  Landmark,
  BarChart3,
} from "lucide-react";

import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
  PieChart,
  Pie,
  Cell,
} from "recharts";

// ---------------- DEMO DATA ----------------

const transactions = [
  {
    id: "TXN-001",
    date: "2026-12-28",
    description: "Monthly Tuition Fee",
    category: "Tuition Fee",
    type: "Income",
    student: "Aarav Sharma",
    amount: 12000,
    method: "Cash",
    status: "Paid",
  },
  {
    id: "TXN-002",
    date: "2026-12-27",
    description: "Teacher Salary",
    category: "Salary",
    type: "Expense",
    student: "-",
    amount: 35000,
    method: "Bank Transfer",
    status: "Paid",
  },
  {
    id: "TXN-003",
    date: "2026-12-26",
    description: "Admission Fee",
    category: "Admission",
    type: "Income",
    student: "Priya Thapa",
    amount: 8000,
    method: "Online",
    status: "Paid",
  },
  {
    id: "TXN-004",
    date: "2026-12-25",
    description: "Electricity Bill",
    category: "Utilities",
    type: "Expense",
    student: "-",
    amount: 6500,
    method: "Bank Transfer",
    status: "Paid",
  },
  {
    id: "TXN-005",
    date: "2026-12-24",
    description: "Monthly Tuition Fee",
    category: "Tuition Fee",
    type: "Income",
    student: "Rohan Karki",
    amount: 12000,
    method: "Cash",
    status: "Pending",
  },
  {
    id: "TXN-006",
    date: "2026-12-22",
    description: "Transport Fee",
    category: "Transport",
    type: "Income",
    student: "Sita Oli",
    amount: 3000,
    method: "Online",
    status: "Paid",
  },
  {
    id: "TXN-007",
    date: "2026-12-20",
    description: "Stationery Purchase",
    category: "Supplies",
    type: "Expense",
    student: "-",
    amount: 4500,
    method: "Cash",
    status: "Paid",
  },
  {
    id: "TXN-008",
    date: "2026-12-18",
    description: "Examination Fee",
    category: "Examination",
    type: "Income",
    student: "Anisha Bista",
    amount: 2500,
    method: "Online",
    status: "Paid",
  },
  {
    id: "TXN-009",
    date: "2026-12-15",
    description: "Internet Bill",
    category: "Utilities",
    type: "Expense",
    student: "-",
    amount: 2500,
    method: "Cash",
    status: "Paid",
  },
  {
    id: "TXN-010",
    date: "2026-12-12",
    description: "Monthly Tuition Fee",
    category: "Tuition Fee",
    type: "Income",
    student: "Bibek Chaudhary",
    amount: 12000,
    method: "Cash",
    status: "Paid",
  },
  {
    id: "TXN-011",
    date: "2026-12-10",
    description: "Library Books",
    category: "Supplies",
    type: "Expense",
    student: "-",
    amount: 7000,
    method: "Bank Transfer",
    status: "Paid",
  },
  {
    id: "TXN-012",
    date: "2026-12-08",
    description: "Admission Fee",
    category: "Admission",
    type: "Income",
    student: "Nisha Rawal",
    amount: 8000,
    method: "Online",
    status: "Pending",
  },
];

const monthlyData = [
  { month: "Jul", income: 180000, expenses: 95000 },
  { month: "Aug", income: 210000, expenses: 110000 },
  { month: "Sep", income: 195000, expenses: 105000 },
  { month: "Oct", income: 245000, expenses: 125000 },
  { month: "Nov", income: 230000, expenses: 115000 },
  { month: "Dec", income: 280000, expenses: 130000 },
];

const feeCollection = [
  { name: "Tuition Fee", collected: 85, amount: 425000 },
  { name: "Admission Fee", collected: 92, amount: 92000 },
  { name: "Transport Fee", collected: 72, amount: 72000 },
  { name: "Examination Fee", collected: 95, amount: 47500 },
  { name: "Library Fee", collected: 68, amount: 34000 },
];

// ---------------- HELPERS ----------------

const formatNpr = (amount) =>
  `Rs. ${Number(amount || 0).toLocaleString("en-IN")}`;

const formatDate = (date) =>
  new Date(`${date}T00:00:00`).toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

const safePct = (num, den) => (den > 0 ? (num / den) * 100 : 0);

// ---------------- SMALL COMPONENTS ----------------

function SummaryCard({
  title,
  amount,
  description,
  icon: Icon,
  color,
  trend,
  trendLabel,
}) {
  const isPositive = trend >= 0;

  return (
    <div className="rounded-xl border border-gray-200 bg-white p-5 transition hover:shadow-sm">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-gray-500">{title}</p>
          <h3 className="mt-2 text-2xl font-bold text-gray-900">
            {formatNpr(amount)}
          </h3>
        </div>

        <div className={`rounded-xl p-3 ${color}`}>
          <Icon size={22} />
        </div>
      </div>

      <div className="mt-4 flex items-center gap-2 text-xs">
        <span
          className={`flex items-center gap-1 font-semibold ${
            isPositive ? "text-green-600" : "text-red-600"
          }`}
        >
          {isPositive ? (
            <ArrowUpRight size={15} />
          ) : (
            <ArrowDownRight size={15} />
          )}
          {Math.abs(trend)}%
        </span>

        <span className="text-gray-400">{trendLabel}</span>
      </div>

      <p className="mt-1 text-xs text-gray-400">{description}</p>
    </div>
  );
}

function StatusBadge({ status }) {
  const styles = {
    Paid: "bg-green-50 text-green-700",
    Pending: "bg-yellow-50 text-yellow-700",
    Failed: "bg-red-50 text-red-700",
  };

  return (
    <span
      className={`inline-flex rounded-full px-3 py-1 text-xs font-medium ${
        styles[status] || "bg-gray-100 text-gray-600"
      }`}
    >
      {status}
    </span>
  );
}

// ---------------- NEW: PROFIT / LOSS HERO ----------------

function ProfitLossHero({ income, expenses, net, margin }) {
  const isProfit = net >= 0;

  return (
    <div
      className={`overflow-hidden rounded-xl border p-5 ${
        isProfit
          ? "border-emerald-200 bg-emerald-50/60"
          : "border-red-200 bg-red-50/60"
      }`}
    >
      <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
        <div className="flex items-start gap-4">
          <div
            className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${
              isProfit
                ? "bg-emerald-100 text-emerald-700"
                : "bg-red-100 text-red-700"
            }`}
          >
            {isProfit ? <TrendingUp size={24} /> : <TrendingDown size={24} />}
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-gray-500">
              Financial Position (Paid Transactions)
            </p>
            <div className="mt-1 flex flex-wrap items-center gap-3">
              <h2
                className={`text-2xl font-bold ${
                  isProfit ? "text-emerald-700" : "text-red-700"
                }`}
              >
                {isProfit ? "Profit" : "Loss"}: {formatNpr(Math.abs(net))}
              </h2>
              <span
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${
                  isProfit
                    ? "bg-emerald-100 text-emerald-700"
                    : "bg-red-100 text-red-700"
                }`}
              >
                {isProfit ? (
                  <CheckCircle2 size={14} />
                ) : (
                  <AlertTriangle size={14} />
                )}
                {isProfit
                  ? "School is profitable"
                  : "School is running at a loss"}
              </span>
            </div>
            <p className="mt-1 text-xs text-gray-500">
              Net margin:{" "}
              <span className="font-semibold">{margin.toFixed(1)}%</span> ·
              Income {formatNpr(income)} − Expenses {formatNpr(expenses)}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          <div className="rounded-lg border border-white bg-white/80 px-4 py-3">
            <p className="text-[11px] font-medium text-gray-500">Income</p>
            <p className="mt-0.5 text-base font-bold text-green-600">
              {formatNpr(income)}
            </p>
          </div>
          <div className="rounded-lg border border-white bg-white/80 px-4 py-3">
            <p className="text-[11px] font-medium text-gray-500">Expenses</p>
            <p className="mt-0.5 text-base font-bold text-red-500">
              {formatNpr(expenses)}
            </p>
          </div>
          <div className="rounded-lg border border-white bg-white/80 px-4 py-3">
            <p className="text-[11px] font-medium text-gray-500">Net</p>
            <p
              className={`mt-0.5 text-base font-bold ${
                isProfit ? "text-emerald-700" : "text-red-700"
              }`}
            >
              {isProfit ? "+" : "-"}
              {formatNpr(Math.abs(net))}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

// ---------------- MAIN PAGE ----------------

export default function FinanceReport() {
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [period, setPeriod] = useState("6 Months");

  // Calculate totals from transaction data
  const totalIncome = transactions
    .filter((item) => item.type === "Income" && item.status === "Paid")
    .reduce((sum, item) => sum + item.amount, 0);

  const totalExpenses = transactions
    .filter((item) => item.type === "Expense" && item.status === "Paid")
    .reduce((sum, item) => sum + item.amount, 0);

  const pendingCollection = transactions
    .filter((item) => item.type === "Income" && item.status === "Pending")
    .reduce((sum, item) => sum + item.amount, 0);

  const netBalance = totalIncome - totalExpenses;

  // ---- NEW: Detailed financial breakdowns ----
  const incomeByCategory = useMemo(() => {
    const map = {};
    transactions
      .filter((t) => t.type === "Income")
      .forEach((t) => {
        if (!map[t.category]) map[t.category] = { paid: 0, pending: 0 };
        if (t.status === "Paid") map[t.category].paid += t.amount;
        else map[t.category].pending += t.amount;
      });
    return Object.entries(map)
      .map(([name, v]) => ({
        name,
        paid: v.paid,
        pending: v.pending,
        total: v.paid + v.pending,
      }))
      .sort((a, b) => b.total - a.total);
  }, []);

  const expenseByCategory = useMemo(() => {
    const map = {};
    transactions
      .filter((t) => t.type === "Expense")
      .forEach((t) => {
        if (!map[t.category]) map[t.category] = { paid: 0, pending: 0 };
        if (t.status === "Paid") map[t.category].paid += t.amount;
        else map[t.category].pending += t.amount;
      });
    return Object.entries(map)
      .map(([name, v]) => ({
        name,
        paid: v.paid,
        pending: v.pending,
        total: v.paid + v.pending,
      }))
      .sort((a, b) => b.total - a.total);
  }, []);

  const totalBilled = useMemo(
    () =>
      transactions
        .filter((t) => t.type === "Income")
        .reduce((s, t) => s + t.amount, 0),
    [],
  );

  const grossProfit = totalIncome - totalExpenses;
  const netMargin = safePct(grossProfit, totalIncome);

  // Chart data for income vs expense composition
  const compositionData = useMemo(
    () => [
      { name: "Income", value: totalIncome },
      { name: "Expenses", value: totalExpenses },
    ],
    [totalIncome, totalExpenses],
  );

  // Filter transactions
  const filteredTransactions = useMemo(() => {
    return transactions.filter((item) => {
      const searchMatch =
        item.id.toLowerCase().includes(search.toLowerCase()) ||
        item.description.toLowerCase().includes(search.toLowerCase()) ||
        item.student.toLowerCase().includes(search.toLowerCase()) ||
        item.category.toLowerCase().includes(search.toLowerCase());

      const typeMatch = typeFilter === "All" || item.type === typeFilter;

      const statusMatch =
        statusFilter === "All" || item.status === statusFilter;

      return searchMatch && typeMatch && statusMatch;
    });
  }, [search, typeFilter, statusFilter]);

  // Export transactions to CSV
  const exportCSV = () => {
    const headers = [
      "Transaction ID",
      "Date",
      "Description",
      "Category",
      "Type",
      "Student",
      "Amount",
      "Payment Method",
      "Status",
    ];

    const rows = filteredTransactions.map((item) => [
      item.id,
      item.date,
      item.description,
      item.category,
      item.type,
      item.student,
      item.amount,
      item.method,
      item.status,
    ]);

    const csvContent = [headers, ...rows]
      .map((row) =>
        row.map((value) => `"${String(value).replace(/"/g, '""')}"`).join(","),
      )
      .join("\n");

    const blob = new Blob([csvContent], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "finance-report.csv";
    link.click();

    URL.revokeObjectURL(url);
  };

  const chartData =
    period === "3 Months"
      ? monthlyData.slice(-3)
      : period === "6 Months"
        ? monthlyData
        : monthlyData;

  return (
    <div className="min-h-screen space-y-6 bg-gray-50 p-4 md:p-6">
      {/* PAGE HEADER */}
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Finance Report</h1>
          <p className="mt-1 text-sm text-gray-500">
            Monitor school income, expenses, fee collection and financial
            performance.
          </p>
        </div>

        <button
          onClick={exportCSV}
          className="flex items-center justify-center gap-2 rounded-lg bg-orange-500 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-orange-600"
        >
          <Download size={17} />
          Export Report
        </button>
      </div>

      {/* NEW: PROFIT / LOSS HERO */}
      <ProfitLossHero
        income={totalIncome}
        expenses={totalExpenses}
        net={netBalance}
        margin={netMargin}
      />

      {/* SUMMARY CARDS */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <SummaryCard
          title="Total Income"
          amount={totalIncome}
          description="Total received payments"
          icon={TrendingUp}
          color="bg-green-50 text-green-600"
          trend={12.5}
          trendLabel="vs last month"
        />

        <SummaryCard
          title="Total Expenses"
          amount={totalExpenses}
          description="Total paid expenses"
          icon={TrendingDown}
          color="bg-red-50 text-red-500"
          trend={-5.2}
          trendLabel="vs last month"
        />

        <SummaryCard
          title="Net Balance"
          amount={netBalance}
          description="Income minus expenses"
          icon={Wallet}
          color="bg-orange-50 text-orange-600"
          trend={18.4}
          trendLabel="vs last month"
        />

        <SummaryCard
          title="Pending Collection"
          amount={pendingCollection}
          description="Payments yet to be received"
          icon={CreditCard}
          color="bg-yellow-50 text-yellow-600"
          trend={-3.5}
          trendLabel="vs last month"
        />
      </div>

      {/* NEW: FINANCIAL HEALTH & BREAKDOWN */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        {/* INCOME VS EXPENSE COMPOSITION */}
        <div className="rounded-xl border border-gray-200 bg-white p-5">
          <div className="mb-4 flex items-center gap-2">
            <Scale size={18} className="text-orange-500" />
            <h2 className="font-bold text-gray-900">Income vs Expenses</h2>
          </div>
          <p className="text-xs text-gray-500">
            Share of paid income and paid expenses.
          </p>

          <div className="mt-4 h-[220px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={compositionData}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  innerRadius={55}
                  outerRadius={85}
                  paddingAngle={3}
                >
                  <Cell key="income" fill="#16a34a" />
                  <Cell key="expenses" fill="#ef4444" />
                </Pie>
                <Tooltip
                  formatter={(value) => formatNpr(value)}
                  contentStyle={{
                    borderRadius: "10px",
                    border: "1px solid #eeeeee",
                    fontSize: "12px",
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="mt-2 space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="flex items-center gap-2 text-gray-600">
                <span className="h-2.5 w-2.5 rounded-full bg-green-600" />
                Income
              </span>
              <span className="font-semibold text-green-600">
                {formatNpr(totalIncome)}
              </span>
            </div>
            <div className="flex items-center justify-between text-xs">
              <span className="flex items-center gap-2 text-gray-600">
                <span className="h-2.5 w-2.5 rounded-full bg-red-500" />
                Expenses
              </span>
              <span className="font-semibold text-red-500">
                {formatNpr(totalExpenses)}
              </span>
            </div>
            <div className="flex items-center justify-between border-t border-gray-100 pt-2 text-xs">
              <span className="font-semibold text-gray-700">Net</span>
              <span
                className={`font-bold ${
                  netBalance >= 0 ? "text-emerald-700" : "text-red-700"
                }`}
              >
                {netBalance >= 0 ? "+" : "-"}
                {formatNpr(Math.abs(netBalance))}
              </span>
            </div>
          </div>
        </div>

        {/* INCOME BREAKDOWN */}
        <div className="rounded-xl border border-gray-200 bg-white p-5">
          <div className="mb-1 flex items-center gap-2">
            <CircleDollarSign size={18} className="text-green-600" />
            <h2 className="font-bold text-gray-900">Income Breakdown</h2>
          </div>
          <p className="text-xs text-gray-500">By category (paid + pending)</p>

          <div className="mt-4 space-y-3">
            {incomeByCategory.length === 0 && (
              <p className="text-xs text-gray-400">No income recorded.</p>
            )}
            {incomeByCategory.map((c) => {
              const pct = safePct(c.paid, totalIncome);
              return (
                <div key={c.name}>
                  <div className="mb-1 flex items-center justify-between text-xs">
                    <span className="font-medium text-gray-700">{c.name}</span>
                    <span className="font-semibold text-gray-900">
                      {formatNpr(c.paid)}
                    </span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-gray-100">
                    <div
                      className="h-full rounded-full bg-green-500"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                  <div className="mt-1 flex items-center justify-between text-[11px] text-gray-400">
                    <span>{pct.toFixed(1)}% of paid income</span>
                    {c.pending > 0 && (
                      <span className="text-yellow-600">
                        + {formatNpr(c.pending)} pending
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* EXPENSE BREAKDOWN */}
        <div className="rounded-xl border border-gray-200 bg-white p-5">
          <div className="mb-1 flex items-center gap-2">
            <Banknote size={18} className="text-red-500" />
            <h2 className="font-bold text-gray-900">Expense Breakdown</h2>
          </div>
          <p className="text-xs text-gray-500">By category</p>

          <div className="mt-4 space-y-3">
            {expenseByCategory.length === 0 && (
              <p className="text-xs text-gray-400">No expenses recorded.</p>
            )}
            {expenseByCategory.map((c) => {
              const pct = safePct(c.paid, totalExpenses);
              return (
                <div key={c.name}>
                  <div className="mb-1 flex items-center justify-between text-xs">
                    <span className="font-medium text-gray-700">{c.name}</span>
                    <span className="font-semibold text-gray-900">
                      {formatNpr(c.paid)}
                    </span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-gray-100">
                    <div
                      className="h-full rounded-full bg-red-500"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                  <div className="mt-1 text-[11px] text-gray-400">
                    {pct.toFixed(1)}% of total expenses
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* NEW: KEY FINANCIAL RATIOS */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <div className="rounded-xl border border-gray-200 bg-white p-4">
          <div className="flex items-center gap-2 text-xs font-medium text-gray-500">
            <Percent size={15} className="text-orange-500" />
            Net Profit Margin
          </div>
          <p
            className={`mt-2 text-xl font-bold ${
              netMargin >= 0 ? "text-emerald-700" : "text-red-700"
            }`}
          >
            {netMargin.toFixed(1)}%
          </p>
          <p className="mt-1 text-[11px] text-gray-400">
            Net balance as % of paid income
          </p>
        </div>

        <div className="rounded-xl border border-gray-200 bg-white p-4">
          <div className="flex items-center gap-2 text-xs font-medium text-gray-500">
            <Landmark size={15} className="text-orange-500" />
            Expense Ratio
          </div>
          <p className="mt-2 text-xl font-bold text-gray-900">
            {safePct(totalExpenses, totalIncome).toFixed(1)}%
          </p>
          <p className="mt-1 text-[11px] text-gray-400">
            Expenses as % of paid income
          </p>
        </div>

        <div className="rounded-xl border border-gray-200 bg-white p-4">
          <div className="flex items-center gap-2 text-xs font-medium text-gray-500">
            <BarChart3 size={15} className="text-orange-500" />
            Total Billed Income
          </div>
          <p className="mt-2 text-xl font-bold text-gray-900">
            {formatNpr(totalBilled)}
          </p>
          <p className="mt-1 text-[11px] text-gray-400">
            Paid + pending income
          </p>
        </div>

        <div className="rounded-xl border border-gray-200 bg-white p-4">
          <div className="flex items-center gap-2 text-xs font-medium text-gray-500">
            <CalendarDays size={15} className="text-orange-500" />
            Collection Rate
          </div>
          <p className="mt-2 text-xl font-bold text-gray-900">
            {safePct(totalIncome, totalBilled).toFixed(1)}%
          </p>
          <p className="mt-1 text-[11px] text-gray-400">
            Paid income vs total billed
          </p>
        </div>
      </div>

      {/* CHARTS SECTION */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        {/* INCOME AND EXPENSE CHART */}
        <div className="rounded-xl border border-gray-200 bg-white p-5 xl:col-span-2">
          <div className="mb-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
            <div>
              <h2 className="font-bold text-gray-900">Income vs Expenses</h2>
              <p className="mt-1 text-xs text-gray-500">
                Monthly financial overview
              </p>
            </div>

            <select
              value={period}
              onChange={(e) => setPeriod(e.target.value)}
              className="rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm outline-none focus:border-orange-500"
            >
              <option>3 Months</option>
              <option>6 Months</option>
              <option>12 Months</option>
            </select>
          </div>

          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart
                data={chartData}
                margin={{
                  top: 10,
                  right: 10,
                  left: 0,
                  bottom: 0,
                }}
              >
                <defs>
                  <linearGradient
                    id="incomeGradient"
                    x1="0"
                    y1="0"
                    x2="0"
                    y2="1"
                  >
                    <stop offset="5%" stopColor="#f97316" stopOpacity={0.25} />
                    <stop offset="95%" stopColor="#f97316" stopOpacity={0} />
                  </linearGradient>

                  <linearGradient
                    id="expenseGradient"
                    x1="0"
                    y1="0"
                    x2="0"
                    y2="1"
                  >
                    <stop offset="5%" stopColor="#64748b" stopOpacity={0.2} />
                    <stop offset="95%" stopColor="#64748b" stopOpacity={0} />
                  </linearGradient>
                </defs>

                <CartesianGrid
                  strokeDasharray="3 3"
                  vertical={false}
                  stroke="#eeeeee"
                />

                <XAxis
                  dataKey="month"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 12, fill: "#9ca3af" }}
                />

                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 12, fill: "#9ca3af" }}
                  tickFormatter={(value) => `${value / 1000}k`}
                />

                <Tooltip
                  formatter={(value) => formatNpr(value)}
                  contentStyle={{
                    borderRadius: "10px",
                    border: "1px solid #eeeeee",
                    fontSize: "12px",
                  }}
                />

                <Legend
                  iconType="circle"
                  wrapperStyle={{
                    fontSize: "12px",
                    paddingTop: "15px",
                  }}
                />

                <Area
                  type="monotone"
                  dataKey="income"
                  name="Income"
                  stroke="#f97316"
                  strokeWidth={2.5}
                  fill="url(#incomeGradient)"
                />

                <Area
                  type="monotone"
                  dataKey="expenses"
                  name="Expenses"
                  stroke="#64748b"
                  strokeWidth={2.5}
                  fill="url(#expenseGradient)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* FEE COLLECTION */}
        <div className="rounded-xl border border-gray-200 bg-white p-5">
          <div className="mb-6">
            <h2 className="font-bold text-gray-900">Fee Collection</h2>
            <p className="mt-1 text-xs text-gray-500">
              Collection progress by category
            </p>
          </div>

          <div className="space-y-6">
            {feeCollection.map((item) => (
              <div key={item.name}>
                <div className="mb-2 flex items-center justify-between gap-2">
                  <span className="text-sm font-medium text-gray-700">
                    {item.name}
                  </span>

                  <span className="text-sm font-semibold text-gray-900">
                    {item.collected}%
                  </span>
                </div>

                <div className="h-2.5 overflow-hidden rounded-full bg-gray-100">
                  <div
                    className="h-full rounded-full bg-orange-500 transition-all"
                    style={{
                      width: `${item.collected}%`,
                    }}
                  />
                </div>

                <p className="mt-1.5 text-xs text-gray-400">
                  {formatNpr(item.amount)} collected
                </p>
              </div>
            ))}
          </div>

          <div className="mt-6 rounded-lg bg-orange-50 p-4">
            <div className="flex items-center gap-2 text-orange-700">
              <PiggyBank size={19} />
              <span className="text-sm font-semibold">Collection Overview</span>
            </div>

            <p className="mt-2 text-xs leading-5 text-orange-700">
              Fee collection percentages are illustrative demo figures. Connect
              this section to your actual fee records when available.
            </p>
          </div>
        </div>
      </div>

      {/* TRANSACTION TABLE */}
      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white">
        {/* TABLE HEADER */}
        <div className="flex flex-col justify-between gap-4 border-b border-gray-100 p-5 lg:flex-row lg:items-center">
          <div>
            <h2 className="font-bold text-gray-900">Recent Transactions</h2>
            <p className="mt-1 text-xs text-gray-500">
              View and manage school financial transactions
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            {/* SEARCH */}
            <div className="relative">
              <Search
                size={17}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
              />

              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search transactions..."
                className="w-full rounded-lg border border-gray-200 py-2.5 pl-9 pr-3 text-sm outline-none focus:border-orange-500 sm:w-56"
              />
            </div>

            {/* TYPE FILTER */}
            <select
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
              className="rounded-lg border border-gray-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-orange-500"
            >
              <option value="All">All Types</option>
              <option value="Income">Income</option>
              <option value="Expense">Expense</option>
            </select>

            {/* STATUS FILTER */}
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="rounded-lg border border-gray-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-orange-500"
            >
              <option value="All">All Status</option>
              <option value="Paid">Paid</option>
              <option value="Pending">Pending</option>
              <option value="Failed">Failed</option>
            </select>
          </div>
        </div>

        {/* TABLE */}
        <div className="overflow-x-auto">
          <table className="w-full min-w-[950px] text-left">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-5 py-4 text-xs font-semibold uppercase tracking-wide text-gray-500">
                  Transaction
                </th>

                <th className="px-5 py-4 text-xs font-semibold uppercase tracking-wide text-gray-500">
                  Date
                </th>

                <th className="px-5 py-4 text-xs font-semibold uppercase tracking-wide text-gray-500">
                  Category
                </th>

                <th className="px-5 py-4 text-xs font-semibold uppercase tracking-wide text-gray-500">
                  Type
                </th>

                <th className="px-5 py-4 text-xs font-semibold uppercase tracking-wide text-gray-500">
                  Payment Method
                </th>

                <th className="px-5 py-4 text-xs font-semibold uppercase tracking-wide text-gray-500">
                  Amount
                </th>

                <th className="px-5 py-4 text-xs font-semibold uppercase tracking-wide text-gray-500">
                  Status
                </th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">
              {filteredTransactions.length > 0 ? (
                filteredTransactions.map((item) => (
                  <tr key={item.id} className="transition hover:bg-gray-50">
                    <td className="px-5 py-4">
                      <p className="text-sm font-semibold text-gray-800">
                        {item.description}
                      </p>

                      <p className="mt-1 text-xs text-gray-400">
                        {item.id}
                        {item.student !== "-" && ` • ${item.student}`}
                      </p>
                    </td>

                    <td className="px-5 py-4 text-sm text-gray-600">
                      {formatDate(item.date)}
                    </td>

                    <td className="px-5 py-4 text-sm text-gray-600">
                      {item.category}
                    </td>

                    <td className="px-5 py-4">
                      <span
                        className={`inline-flex items-center gap-1.5 text-xs font-semibold ${
                          item.type === "Income"
                            ? "text-green-600"
                            : "text-red-500"
                        }`}
                      >
                        {item.type === "Income" ? (
                          <ArrowDownRight size={15} />
                        ) : (
                          <ArrowUpRight size={15} />
                        )}

                        {item.type}
                      </span>
                    </td>

                    <td className="px-5 py-4 text-sm text-gray-600">
                      {item.method}
                    </td>

                    <td
                      className={`px-5 py-4 text-sm font-semibold ${
                        item.type === "Income"
                          ? "text-green-600"
                          : "text-red-500"
                      }`}
                    >
                      {item.type === "Income" ? "+" : "-"}
                      {formatNpr(item.amount)}
                    </td>

                    <td className="px-5 py-4">
                      <StatusBadge status={item.status} />
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan="7"
                    className="px-5 py-12 text-center text-sm text-gray-400"
                  >
                    No transactions found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* TABLE FOOTER */}
        <div className="flex flex-col justify-between gap-2 border-t border-gray-100 px-5 py-4 sm:flex-row sm:items-center">
          <p className="text-xs text-gray-500">
            Showing {filteredTransactions.length} of {transactions.length}{" "}
            transactions
          </p>

          <button
            onClick={exportCSV}
            className="flex items-center gap-2 text-sm font-semibold text-orange-600 transition hover:text-orange-700"
          >
            <Download size={16} />
            Download CSV
          </button>
        </div>
      </div>

      {/* FINANCIAL NOTE */}
      <div className="flex items-start gap-3 rounded-xl border border-orange-100 bg-orange-50 p-4">
        <Receipt size={20} className="mt-0.5 shrink-0 text-orange-600" />

        <div>
          <h3 className="text-sm font-semibold text-orange-800">
            Demo Financial Data
          </h3>

          <p className="mt-1 text-xs leading-5 text-orange-700">
            This report currently uses sample transactions and illustrative
            chart and fee collection figures. Replace the demo data with your
            actual fee collection and expense records when connecting your
            backend.
          </p>
        </div>
      </div>
    </div>
  );
}
