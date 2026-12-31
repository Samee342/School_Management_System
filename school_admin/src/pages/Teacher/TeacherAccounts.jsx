
import React, { useMemo, useState } from "react";
import {
  Wallet,
  Banknote,
  TrendingUp,
  CalendarDays,
  Download,
  Search,
  FileText,
  GraduationCap,
  BookOpen,
  Clock,
  Plus,
  X,
  ArrowUpRight,
  CheckCircle2,
  Clock3,
  IndianRupee,
  Receipt,
  Calculator,
  ClipboardCheck,
  BriefcaseBusiness,
  ChevronDown,
} from "lucide-react";

const formatNPR = (amount) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "NPR",
    maximumFractionDigits: 0,
  }).format(amount);

const initialIncome = [
  {
    id: 1,
    title: "Monthly Basic Salary",
    category: "Salary",
    date: "2026-12-01",
    amount: 35000,
    status: "Paid",
    description: "December monthly salary",
  },
  {
    id: 2,
    title: "SEE Answer Sheet Checking",
    category: "Paper Checking",
    date: "2026-12-08",
    amount: 4500,
    status: "Paid",
    description: "150 answer sheets × Rs. 30",
  },
  {
    id: 3,
    title: "Extra Mathematics Tuition",
    category: "Tuition",
    date: "2026-12-12",
    amount: 6000,
    status: "Paid",
    description: "Extra tuition classes for Grade 10",
  },
  {
    id: 4,
    title: "Examination Supervision",
    category: "Incentive",
    date: "2026-12-15",
    amount: 1500,
    status: "Pending",
    description: "Examination hall supervision",
  },
  {
    id: 5,
    title: "Annual Performance Allowance",
    category: "Allowance",
    date: "2026-12-18",
    amount: 2000,
    status: "Paid",
    description: "Academic performance incentive",
  },
  {
    id: 6,
    title: "Class 9 Extra Tuition",
    category: "Tuition",
    date: "2026-11-14",
    amount: 4000,
    status: "Paid",
    description: "Additional mathematics classes",
  },
  {
    id: 7,
    title: "Unit Test Paper Checking",
    category: "Paper Checking",
    date: "2026-11-20",
    amount: 2500,
    status: "Paid",
    description: "100 answer sheets × Rs. 25",
  },
  {
    id: 8,
    title: "November Monthly Salary",
    category: "Salary",
    date: "2026-11-01",
    amount: 35000,
    status: "Paid",
    description: "November monthly salary",
  },
];

const salaryRecords = [
  {
    month: "December 2026",
    basic: 35000,
    allowance: 2000,
    deductions: 2500,
    net: 34500,
    status: "Paid",
    date: "2026-12-01",
  },
  {
    month: "November 2026",
    basic: 35000,
    allowance: 1500,
    deductions: 2500,
    net: 34000,
    status: "Paid",
    date: "2026-11-01",
  },
  {
    month: "October 2026",
    basic: 35000,
    allowance: 1500,
    deductions: 2500,
    net: 34000,
    status: "Paid",
    date: "2026-10-01",
  },
  {
    month: "September 2026",
    basic: 35000,
    allowance: 1000,
    deductions: 2500,
    net: 33500,
    status: "Paid",
    date: "2026-09-01",
  },
];

const categories = [
  "All",
  "Salary",
  "Paper Checking",
  "Tuition",
  "Incentive",
  "Allowance",
  "Other",
];

const categoryIcons = {
  Salary: Wallet,
  "Paper Checking": FileText,
  Tuition: BookOpen,
  Incentive: TrendingUp,
  Allowance: Banknote,
  Other: Receipt,
};

function MetricCard({ title, value, subtitle, icon: Icon, accent }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-slate-500">{title}</p>
          <h3 className="mt-2 text-2xl font-bold tracking-tight text-slate-900">
            {formatNPR(value)}
          </h3>
          <p className="mt-2 text-xs text-slate-500">{subtitle}</p>
        </div>
        <div className={`rounded-lg p-3 ${accent}`}>
          <Icon size={21} />
        </div>
      </div>
    </div>
  );
}

function StatusBadge({ status }) {
  const paid = status === "Paid";

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ${
        paid
          ? "bg-emerald-50 text-emerald-700"
          : "bg-amber-50 text-amber-700"
      }`}
    >
      {paid ? <CheckCircle2 size={12} /> : <Clock3 size={12} />}
      {status}
    </span>
  );
}

export default function TeacherAccounts() {
  const [income, setIncome] = useState(initialIncome);
  const [activeTab, setActiveTab] = useState("income");
  const [selectedMonth, setSelectedMonth] = useState("2026-12");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [showModal, setShowModal] = useState(false);

  const [newIncome, setNewIncome] = useState({
    title: "",
    category: "Paper Checking",
    amount: "",
    date: "2026-12-31",
    description: "",
  });

  const currentIncome = useMemo(
    () => income.filter((item) => item.date.startsWith(selectedMonth)),
    [income, selectedMonth]
  );

  const totalIncome = currentIncome.reduce(
    (sum, item) => sum + item.amount,
    0
  );

  const paidIncome = currentIncome
    .filter((item) => item.status === "Paid")
    .reduce((sum, item) => sum + item.amount, 0);

  const pendingIncome = currentIncome
    .filter((item) => item.status === "Pending")
    .reduce((sum, item) => sum + item.amount, 0);

  const extraIncome = currentIncome
    .filter((item) => item.category !== "Salary")
    .reduce((sum, item) => sum + item.amount, 0);

  const filteredIncome = useMemo(() => {
    return currentIncome.filter((item) => {
      const matchesCategory =
        selectedCategory === "All" ||
        item.category === selectedCategory;

      const matchesSearch =
        item.title.toLowerCase().includes(search.toLowerCase()) ||
        item.description.toLowerCase().includes(search.toLowerCase());

      return matchesCategory && matchesSearch;
    });
  }, [currentIncome, selectedCategory, search]);

  const addIncome = (e) => {
    e.preventDefault();

    if (!newIncome.title.trim() || !newIncome.amount || Number(newIncome.amount) <= 0) {
      return;
    }

    const item = {
      id: Date.now(),
      ...newIncome,
      amount: Number(newIncome.amount),
      status: "Pending",
      description: newIncome.description || "Additional teacher income",
    };

    setIncome((prev) => [item, ...prev]);
    setSelectedMonth(item.date.slice(0, 7));
    setSelectedCategory("All");
    setSearch("");
    setNewIncome({
      title: "",
      category: "Paper Checking",
      amount: "",
      date: "2026-12-31",
      description: "",
    });
    setShowModal(false);
  };

  const downloadStatement = () => {
    const rows = [
      ["Title", "Category", "Date", "Amount (NPR)", "Status", "Description"],
      ...filteredIncome.map((item) => [
        item.title,
        item.category,
        item.date,
        item.amount,
        item.status,
        item.description,
      ]),
    ];

    const csv = rows
      .map((row) =>
        row.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(",")
      )
      .join("\n");

    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = `teacher-account-${selectedMonth}.csv`;
    link.click();

    URL.revokeObjectURL(url);
  };

  const salary = salaryRecords.find(
    (item) => item.date.startsWith(selectedMonth)
  );

  const monthName = new Date(`${selectedMonth}-01`).toLocaleDateString(
    "en-US",
    { month: "long", year: "numeric" }
  );

  return (
    <div className="min-h-screen bg-[#f8fafc] p-4 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-7xl space-y-6">

        {/* Header */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <div className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-orange-600">
              <Wallet size={14} />
              Teacher Portal / My Account
            </div>

            <h1 className="text-2xl font-bold tracking-tight text-slate-900">
              My Account & Earnings
            </h1>

            <p className="mt-1 text-sm text-slate-500">
              Manage your salary, additional income and payment history.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              onClick={downloadStatement}
              className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
            >
              <Download size={16} />
              Export Statement
            </button>

            <button
              onClick={() => setShowModal(true)}
              className="flex items-center gap-2 rounded-lg bg-orange-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-orange-700"
            >
              <Plus size={17} />
              Add Extra Income
            </button>
          </div>
        </div>

        {/* Teacher Profile */}
        <div className="flex flex-col justify-between gap-4 rounded-xl border border-slate-200 bg-white p-5 sm:flex-row sm:items-center">
          <div className="flex items-center gap-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-orange-100 text-xl font-bold text-orange-700">
              RS
            </div>
            <div>
              <h2 className="font-bold text-slate-900">
                Ramesh Shrestha
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Mathematics Teacher · Employee ID: EMP-1024
              </p>
              <p className="mt-1 text-xs text-slate-400">
                Secondary Level · Full Time
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 self-start rounded-lg bg-emerald-50 px-3 py-2 text-xs font-semibold text-emerald-700 sm:self-center">
            <CheckCircle2 size={15} />
            Active Employee
          </div>
        </div>

        {/* Month Filter */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-bold text-slate-900">Financial Overview</h2>
            <p className="mt-1 text-xs text-slate-500">
              Earnings summary for {monthName}
            </p>
          </div>

          <div className="relative">
            <CalendarDays
              size={16}
              className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            />
            <input
              type="month"
              value={selectedMonth}
              onChange={(e) => setSelectedMonth(e.target.value)}
              className="rounded-lg border border-slate-200 bg-white py-2 pl-9 pr-3 text-sm text-slate-700 outline-none focus:border-orange-500"
            />
          </div>
        </div>

        {/* Metrics */}
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <MetricCard
            title="Total Earnings"
            value={totalIncome}
            subtitle="Salary + additional income"
            icon={Wallet}
            accent="bg-orange-50 text-orange-600"
          />
          <MetricCard
            title="Basic Salary"
            value={salary?.basic || 35000}
            subtitle="Monthly fixed salary"
            icon={Banknote}
            accent="bg-blue-50 text-blue-600"
          />
          <MetricCard
            title="Extra Income"
            value={extraIncome}
            subtitle="Tuition, checking and incentives"
            icon={TrendingUp}
            accent="bg-violet-50 text-violet-600"
          />
          <MetricCard
            title="Pending Payments"
            value={pendingIncome}
            subtitle="Awaiting payment"
            icon={Clock}
            accent="bg-amber-50 text-amber-600"
          />
        </div>

        {/* Salary Summary */}
        <div className="grid gap-5 lg:grid-cols-3">
          <div className="rounded-xl border border-slate-200 bg-white p-5 lg:col-span-2">
            <div className="flex items-center justify-between gap-3">
              <div>
                <h3 className="font-bold text-slate-900">
                  Salary Breakdown
                </h3>
                <p className="mt-1 text-xs text-slate-500">
                  Monthly salary details
                </p>
              </div>
              <div className="rounded-lg bg-orange-50 p-2.5 text-orange-600">
                <Calculator size={20} />
              </div>
            </div>

            <div className="mt-6 space-y-4">
              <div className="flex justify-between text-sm">
                <span className="text-slate-500">Basic Salary</span>
                <span className="font-semibold text-slate-900">
                  {formatNPR(salary?.basic || 35000)}
                </span>
              </div>

              <div className="flex justify-between text-sm">
                <span className="text-slate-500">Allowances</span>
                <span className="font-semibold text-emerald-600">
                  +{formatNPR(salary?.allowance || 0)}
                </span>
              </div>

              <div className="flex justify-between text-sm">
                <span className="text-slate-500">Deductions</span>
                <span className="font-semibold text-red-600">
                  -{formatNPR(salary?.deductions || 2500)}
                </span>
              </div>

              <div className="border-t border-dashed border-slate-200 pt-4">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-slate-900">
                    Net Salary
                  </span>
                  <span className="text-xl font-bold text-orange-600">
                    {formatNPR(salary?.net || 32500)}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Payment Status */}
          <div className="flex flex-col justify-between rounded-xl bg-slate-900 p-5 text-white">
            <div>
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-slate-300">
                  Payment Summary
                </p>
                <Receipt size={19} className="text-orange-400" />
              </div>

              <h3 className="mt-5 text-3xl font-bold">
                {formatNPR(paidIncome)}
              </h3>
              <p className="mt-1 text-xs text-slate-400">
                Total received this month
              </p>
            </div>

            <div className="mt-8 space-y-3 border-t border-slate-700 pt-4">
              <div className="flex justify-between text-sm">
                <span className="text-slate-400">Received</span>
                <span className="font-semibold text-emerald-400">
                  {formatNPR(paidIncome)}
                </span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-slate-400">Awaiting</span>
                <span className="font-semibold text-amber-400">
                  {formatNPR(pendingIncome)}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Extra Income Opportunities */}
        <div>
          <div className="mb-4">
            <h2 className="font-bold text-slate-900">
              Additional Earning Sources
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              Other opportunities to earn through school activities.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {[
              {
                title: "Paper Checking",
                description: "Earn by checking examination answer sheets.",
                rate: "Rs. 25–40 / paper",
                icon: FileText,
              },
              {
                title: "Extra Tuition",
                description: "Conduct additional classes for students.",
                rate: "Rs. 500–1,000 / class",
                icon: GraduationCap,
              },
              {
                title: "Exam Supervision",
                description: "Receive incentives for exam duties.",
                rate: "Rs. 500–1,500 / duty",
                icon: ClipboardCheck,
              },
              {
                title: "Special Classes",
                description: "Take revision and preparation sessions.",
                rate: "Based on school policy",
                icon: BriefcaseBusiness,
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-xl border border-slate-200 bg-white p-4 transition hover:border-orange-200"
                >
                  <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-orange-50 text-orange-600">
                    <Icon size={20} />
                  </div>
                  <h3 className="text-sm font-bold text-slate-900">
                    {item.title}
                  </h3>
                  <p className="mt-2 min-h-10 text-xs leading-5 text-slate-500">
                    {item.description}
                  </p>
                  <p className="mt-3 text-sm font-bold text-orange-600">
                    {item.rate}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Income History */}
        <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
          <div className="flex flex-col justify-between gap-4 border-b border-slate-100 p-5 sm:flex-row sm:items-center">
            <div>
              <h2 className="font-bold text-slate-900">
                Income & Payment History
              </h2>
              <p className="mt-1 text-xs text-slate-500">
                View your salary and additional earning records.
              </p>
            </div>

            <div className="flex gap-2">
              <button
                onClick={() => setActiveTab("income")}
                className={`rounded-lg px-3 py-2 text-xs font-semibold ${
                  activeTab === "income"
                    ? "bg-orange-600 text-white"
                    : "bg-slate-100 text-slate-600"
                }`}
              >
                All Income
              </button>
              <button
                onClick={() => setActiveTab("salary")}
                className={`rounded-lg px-3 py-2 text-xs font-semibold ${
                  activeTab === "salary"
                    ? "bg-orange-600 text-white"
                    : "bg-slate-100 text-slate-600"
                }`}
              >
                Salary History
              </button>
            </div>
          </div>

          {activeTab === "income" ? (
            <>
              <div className="flex flex-col gap-3 border-b border-slate-100 p-4 lg:flex-row">
                <div className="relative flex-1">
                  <Search
                    size={16}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                  />
                  <input
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search income records..."
                    className="w-full rounded-lg border border-slate-200 py-2.5 pl-9 pr-3 text-sm outline-none focus:border-orange-500"
                  />
                </div>

                <div className="relative">
                  <select
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                    className="w-full appearance-none rounded-lg border border-slate-200 bg-white py-2.5 pl-3 pr-9 text-sm outline-none focus:border-orange-500 lg:w-48"
                  >
                    {categories.map((category) => (
                      <option key={category}>{category}</option>
                    ))}
                  </select>
                  <ChevronDown
                    size={15}
                    className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-400"
                  />
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full min-w-[750px] text-left">
                  <thead className="bg-slate-50 text-xs font-semibold uppercase tracking-wide text-slate-500">
                    <tr>
                      <th className="px-5 py-3">Income Details</th>
                      <th className="px-5 py-3">Category</th>
                      <th className="px-5 py-3">Date</th>
                      <th className="px-5 py-3">Amount</th>
                      <th className="px-5 py-3">Status</th>
                    </tr>
                  </thead>

                  <tbody className="divide-y divide-slate-100">
                    {filteredIncome.map((item) => {
                      const Icon = categoryIcons[item.category] || Receipt;

                      return (
                        <tr key={item.id} className="hover:bg-slate-50/70">
                          <td className="px-5 py-4">
                            <div className="flex items-center gap-3">
                              <div className="rounded-lg bg-orange-50 p-2 text-orange-600">
                                <Icon size={17} />
                              </div>
                              <div>
                                <p className="text-sm font-semibold text-slate-800">
                                  {item.title}
                                </p>
                                <p className="mt-1 text-xs text-slate-400">
                                  {item.description}
                                </p>
                              </div>
                            </div>
                          </td>

                          <td className="px-5 py-4 text-sm text-slate-600">
                            {item.category}
                          </td>

                          <td className="px-5 py-4 text-sm text-slate-500">
                            {new Date(`${item.date}T00:00:00`).toLocaleDateString(
                              "en-GB"
                            )}
                          </td>

                          <td className="px-5 py-4 text-sm font-bold text-slate-800">
                            {formatNPR(item.amount)}
                          </td>

                          <td className="px-5 py-4">
                            <StatusBadge status={item.status} />
                          </td>
                        </tr>
                      );
                    })}

                    {filteredIncome.length === 0 && (
                      <tr>
                        <td
                          colSpan="5"
                          className="py-12 text-center text-sm text-slate-400"
                        >
                          No income records found for this filter.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[650px] text-left">
                <thead className="bg-slate-50 text-xs font-semibold uppercase text-slate-500">
                  <tr>
                    <th className="px-5 py-3">Month</th>
                    <th className="px-5 py-3">Basic Salary</th>
                    <th className="px-5 py-3">Allowance</th>
                    <th className="px-5 py-3">Deductions</th>
                    <th className="px-5 py-3">Net Salary</th>
                    <th className="px-5 py-3">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {salaryRecords.map((record) => (
                    <tr key={record.month}>
                      <td className="px-5 py-4 text-sm font-semibold text-slate-800">
                        {record.month}
                      </td>
                      <td className="px-5 py-4 text-sm text-slate-600">
                        {formatNPR(record.basic)}
                      </td>
                      <td className="px-5 py-4 text-sm text-emerald-600">
                        +{formatNPR(record.allowance)}
                      </td>
                      <td className="px-5 py-4 text-sm text-red-600">
                        -{formatNPR(record.deductions)}
                      </td>
                      <td className="px-5 py-4 text-sm font-bold text-slate-800">
                        {formatNPR(record.net)}
                      </td>
                      <td className="px-5 py-4">
                        <StatusBadge status={record.status} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        <p className="text-center text-xs text-slate-400">
          All financial figures are demonstration data. Actual salary and
          additional payments should come from the school's finance records.
        </p>
      </div>

      {/* Add Extra Income Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4">
          <div className="w-full max-w-lg rounded-xl bg-white shadow-xl">
            <div className="flex items-center justify-between border-b border-slate-100 p-5">
              <div>
                <h2 className="font-bold text-slate-900">
                  Add Extra Income
                </h2>
                <p className="mt-1 text-xs text-slate-500">
                  Record additional earnings for your account.
                </p>
              </div>
              <button
                onClick={() => setShowModal(false)}
                className="rounded-lg p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
              >
                <X size={19} />
              </button>
            </div>

            <form onSubmit={addIncome} className="space-y-4 p-5">
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-slate-600">
                  Income Title *
                </label>
                <input
                  required
                  value={newIncome.title}
                  onChange={(e) =>
                    setNewIncome({ ...newIncome, title: e.target.value })
                  }
                  placeholder="e.g. Grade 10 Paper Checking"
                  className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-orange-500"
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-slate-600">
                    Income Category
                  </label>
                  <select
                    value={newIncome.category}
                    onChange={(e) =>
                      setNewIncome({
                        ...newIncome,
                        category: e.target.value,
                      })
                    }
                    className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-orange-500"
                  >
                    {categories
                      .filter((category) => category !== "All" && category !== "Salary")
                      .map((category) => (
                        <option key={category}>{category}</option>
                      ))}
                  </select>
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-slate-600">
                    Amount (NPR) *
                  </label>
                  <input
                    required
                    type="number"
                    min="1"
                    value={newIncome.amount}
                    onChange={(e) =>
                      setNewIncome({
                        ...newIncome,
                        amount: e.target.value,
                      })
                    }
                    placeholder="5000"
                    className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-orange-500"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold text-slate-600">
                  Earning Date
                </label>
                <input
                  required
                  type="date"
                  value={newIncome.date}
                  onChange={(e) =>
                    setNewIncome({ ...newIncome, date: e.target.value })
                  }
                  className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-orange-500"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold text-slate-600">
                  Description
                </label>
                <textarea
                  rows="3"
                  value={newIncome.description}
                  onChange={(e) =>
                    setNewIncome({
                      ...newIncome,
                      description: e.target.value,
                    })
                  }
                  placeholder="Add details about this earning..."
                  className="w-full resize-none rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-orange-500"
                />
              </div>

              <div className="flex justify-end gap-2 border-t border-slate-100 pt-4">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-lg bg-orange-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-orange-700"
                >
                  Save Income
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
