
import React, { useMemo, useState } from "react";
import {
  UsersRound,
  Wallet,
  Coins,
  TrendingUp,
  Gift,
  BookOpen,
  ClipboardCheck,
  Clock,
  Search,
  Download,
  Plus,
  X,
  Eye,
  CalendarDays,
  ArrowUpRight,
  Banknote,
  Receipt,
  GraduationCap,
  Bus,
  Award,
  Utensils,
  FileText,
} from "lucide-react";

// ---------------- DEMO DATA ----------------

const initialPayroll = [
  {
    id: 1,
    employeeId: "EMP-001",
    name: "Anita Sharma",
    designation: "Mathematics Teacher",
    department: "Teaching",
    basicSalary: 35000,
    allowances: 3000,
    extraEarnings: [
      { title: "Extra Tuition Classes", category: "Tuition", amount: 3000 },
      { title: "Exam Paper Checking", category: "Examination", amount: 1500 },
      { title: "Exam Invigilation", category: "Examination", amount: 1000 },
    ],
    deductions: [
      { title: "Provident Fund", amount: 2000 },
      { title: "Tax", amount: 500 },
    ],
    status: "Paid",
    paymentMethod: "Bank Transfer",
    paymentDate: "2026-12-25",
  },
  {
    id: 2,
    employeeId: "EMP-002",
    name: "Ramesh Thapa",
    designation: "English Teacher",
    department: "Teaching",
    basicSalary: 32000,
    allowances: 2500,
    extraEarnings: [
      { title: "Extra Classes", category: "Teaching", amount: 2000 },
      { title: "Annual Performance Bonus", category: "Bonus", amount: 3000 },
    ],
    deductions: [
      { title: "Provident Fund", amount: 1800 },
      { title: "Tax", amount: 400 },
    ],
    status: "Paid",
    paymentMethod: "Bank Transfer",
    paymentDate: "2026-12-25",
  },
  {
    id: 3,
    employeeId: "EMP-003",
    name: "Sita Karki",
    designation: "Science Teacher",
    department: "Teaching",
    basicSalary: 38000,
    allowances: 3000,
    extraEarnings: [
      { title: "Laboratory Supervision", category: "Special Duty", amount: 2000 },
      { title: "Question Paper Preparation", category: "Examination", amount: 1500 },
    ],
    deductions: [
      { title: "Provident Fund", amount: 2200 },
      { title: "Tax", amount: 600 },
    ],
    status: "Pending",
    paymentMethod: "Bank Transfer",
    paymentDate: "-",
  },
  {
    id: 4,
    employeeId: "EMP-004",
    name: "Bikash Adhikari",
    designation: "Accountant",
    department: "Administration",
    basicSalary: 30000,
    allowances: 2000,
    extraEarnings: [
      { title: "Festival Bonus", category: "Bonus", amount: 5000 },
      { title: "Event Management", category: "Special Duty", amount: 1500 },
    ],
    deductions: [
      { title: "Provident Fund", amount: 1700 },
    ],
    status: "Paid",
    paymentMethod: "Cash",
    paymentDate: "2026-12-24",
  },
  {
    id: 5,
    employeeId: "EMP-005",
    name: "Mina Oli",
    designation: "Class Teacher",
    department: "Teaching",
    basicSalary: 33000,
    allowances: 2500,
    extraEarnings: [
      { title: "Substitute Classes", category: "Teaching", amount: 1500 },
      { title: "Class Teacher Allowance", category: "Allowance", amount: 2000 },
    ],
    deductions: [
      { title: "Provident Fund", amount: 1900 },
      { title: "Unpaid Leave", amount: 1000 },
    ],
    status: "Processing",
    paymentMethod: "Bank Transfer",
    paymentDate: "-",
  },
  {
    id: 6,
    employeeId: "EMP-006",
    name: "Suman Chaudhary",
    designation: "Transport Supervisor",
    department: "Transport",
    basicSalary: 28000,
    allowances: 3000,
    extraEarnings: [
      { title: "Transport Duty Allowance", category: "Allowance", amount: 2500 },
      { title: "Event Support", category: "Special Duty", amount: 1000 },
    ],
    deductions: [
      { title: "Provident Fund", amount: 1500 },
    ],
    status: "Pending",
    paymentMethod: "Bank Transfer",
    paymentDate: "-",
  },
  {
    id: 7,
    employeeId: "EMP-007",
    name: "Puja Bista",
    designation: "Computer Teacher",
    department: "Teaching",
    basicSalary: 36000,
    allowances: 2500,
    extraEarnings: [
      { title: "Computer Training", category: "Training", amount: 2500 },
      { title: "Extra Tuition Classes", category: "Tuition", amount: 2000 },
    ],
    deductions: [
      { title: "Provident Fund", amount: 2000 },
      { title: "Tax", amount: 500 },
    ],
    status: "Paid",
    paymentMethod: "Online",
    paymentDate: "2026-12-23",
  },
  {
    id: 8,
    employeeId: "EMP-008",
    name: "Hari Prasad",
    designation: "Library Assistant",
    department: "Library",
    basicSalary: 24000,
    allowances: 2000,
    extraEarnings: [
      { title: "Library Management Duty", category: "Special Duty", amount: 1500 },
    ],
    deductions: [
      { title: "Provident Fund", amount: 1300 },
    ],
    status: "Paid",
    paymentMethod: "Cash",
    paymentDate: "2026-12-22",
  },
];

// ---------------- EARNING CATEGORIES ----------------

const earningCategories = [
  "Tuition",
  "Teaching",
  "Examination",
  "Bonus",
  "Special Duty",
  "Allowance",
  "Training",
  "Other",
];

// ---------------- HELPERS ----------------

const money = (amount) =>
  `Rs. ${Number(amount || 0).toLocaleString("en-IN")}`;

const getExtraTotal = (employee) =>
  employee.extraEarnings.reduce((total, item) => total + item.amount, 0);

const getDeductionTotal = (employee) =>
  employee.deductions.reduce((total, item) => total + item.amount, 0);

const getGross = (employee) =>
  employee.basicSalary + employee.allowances + getExtraTotal(employee);

const getNet = (employee) =>
  getGross(employee) - getDeductionTotal(employee);

const formatDate = (date) => {
  if (!date || date === "-") return "-";

  return new Date(`${date}T00:00:00`).toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

// ---------------- COMPONENTS ----------------

function MetricCard({ title, value, icon: Icon, color, subtitle }) {
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-5">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-gray-500">{title}</p>
          <h3 className="mt-2 text-2xl font-bold text-gray-900">
            {value}
          </h3>
        </div>

        <div className={`rounded-xl p-3 ${color}`}>
          <Icon size={22} />
        </div>
      </div>

      <p className="mt-3 text-xs text-gray-400">{subtitle}</p>
    </div>
  );
}

function StatusBadge({ status }) {
  const styles = {
    Paid: "bg-green-50 text-green-700",
    Pending: "bg-yellow-50 text-yellow-700",
    Processing: "bg-blue-50 text-blue-700",
  };

  return (
    <span className={`rounded-full px-3 py-1 text-xs font-semibold ${styles[status] || "bg-gray-100 text-gray-600"}`}>
      {status}
    </span>
  );
}

function Modal({ title, onClose, children }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
      <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-xl bg-white shadow-xl">
        <div className="flex items-center justify-between border-b border-gray-100 px-5 py-4">
          <h2 className="font-bold text-gray-900">{title}</h2>
          <button
            onClick={onClose}
            className="rounded-lg p-2 text-gray-400 hover:bg-gray-100 hover:text-gray-700"
          >
            <X size={19} />
          </button>
        </div>

        <div className="p-5">{children}</div>
      </div>
    </div>
  );
}

// ---------------- MAIN PAGE ----------------

export function HrAndPayroll() {
  const [payroll, setPayroll] = useState(initialPayroll);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [departmentFilter, setDepartmentFilter] = useState("All");
  const [activeTab, setActiveTab] = useState("Payroll");
  const [selectedEmployee, setSelectedEmployee] = useState(null);
  const [showAddEarning, setShowAddEarning] = useState(false);

  const [earningForm, setEarningForm] = useState({
    employeeId: "",
    title: "",
    category: "Tuition",
    amount: "",
    month: "December 2026",
    description: "",
  });

  const totalBasic = payroll.reduce(
    (total, employee) => total + employee.basicSalary,
    0
  );

  const totalAllowances = payroll.reduce(
    (total, employee) => total + employee.allowances,
    0
  );

  const totalExtra = payroll.reduce(
    (total, employee) => total + getExtraTotal(employee),
    0
  );

  const totalDeductions = payroll.reduce(
    (total, employee) => total + getDeductionTotal(employee),
    0
  );

  const totalGross = payroll.reduce(
    (total, employee) => total + getGross(employee),
    0
  );

  const totalNet = payroll.reduce(
    (total, employee) => total + getNet(employee),
    0
  );

  const paidPayroll = payroll
    .filter((employee) => employee.status === "Paid")
    .reduce((total, employee) => total + getNet(employee), 0);

  const pendingPayroll = payroll
    .filter((employee) => employee.status !== "Paid")
    .reduce((total, employee) => total + getNet(employee), 0);

  const filteredPayroll = useMemo(() => {
    return payroll.filter((employee) => {
      const matchesSearch =
        employee.name.toLowerCase().includes(search.toLowerCase()) ||
        employee.employeeId.toLowerCase().includes(search.toLowerCase()) ||
        employee.designation.toLowerCase().includes(search.toLowerCase());

      const matchesStatus =
        statusFilter === "All" || employee.status === statusFilter;

      const matchesDepartment =
        departmentFilter === "All" ||
        employee.department === departmentFilter;

      return matchesSearch && matchesStatus && matchesDepartment;
    });
  }, [payroll, search, statusFilter, departmentFilter]);

  const allExtraEarnings = payroll.flatMap((employee) =>
    employee.extraEarnings.map((earning, index) => ({
      ...earning,
      employeeName: employee.name,
      employeeId: employee.employeeId,
      id: `${employee.id}-${index}`,
    }))
  );

  const departments = [
    ...new Set(payroll.map((employee) => employee.department)),
  ];

  const addEarning = (e) => {
    e.preventDefault();

    if (
      !earningForm.employeeId ||
      !earningForm.title.trim() ||
      !earningForm.amount ||
      Number(earningForm.amount) <= 0
    ) {
      return;
    }

    setPayroll((previous) =>
      previous.map((employee) =>
        employee.id === Number(earningForm.employeeId)
          ? {
              ...employee,
              extraEarnings: [
                ...employee.extraEarnings,
                {
                  title: earningForm.title,
                  category: earningForm.category,
                  amount: Number(earningForm.amount),
                  description: earningForm.description,
                  month: earningForm.month,
                },
              ],
            }
          : employee
      )
    );

    setEarningForm({
      employeeId: "",
      title: "",
      category: "Tuition",
      amount: "",
      month: "December 2026",
      description: "",
    });

    setShowAddEarning(false);
  };

  const markAsPaid = (employeeId) => {
    setPayroll((previous) =>
      previous.map((employee) =>
        employee.id === employeeId
          ? {
              ...employee,
              status: "Paid",
              paymentDate: "2026-12-29",
            }
          : employee
      )
    );

    setSelectedEmployee(null);
  };

  const exportCSV = () => {
    const headers = [
      "Employee ID",
      "Name",
      "Designation",
      "Department",
      "Basic Salary",
      "Allowances",
      "Extra Earnings",
      "Gross Pay",
      "Deductions",
      "Net Pay",
      "Status",
    ];

    const rows = filteredPayroll.map((employee) => [
      employee.employeeId,
      employee.name,
      employee.designation,
      employee.department,
      employee.basicSalary,
      employee.allowances,
      getExtraTotal(employee),
      getGross(employee),
      getDeductionTotal(employee),
      getNet(employee),
      employee.status,
    ]);

    const csv = [headers, ...rows]
      .map((row) =>
        row.map((value) => `"${String(value).replace(/"/g, '""')}"`).join(",")
      )
      .join("\n");

    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "school-payroll-report.csv";
    link.click();

    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen space-y-6 bg-gray-50 p-4 md:p-6">

      {/* HEADER */}
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            HR & Payroll
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            Manage employee salaries, additional earnings, deductions and payroll payments.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            onClick={exportCSV}
            className="flex items-center gap-2 rounded-lg border border-gray-200 bg-white px-4 py-2.5 text-sm font-semibold text-gray-700 hover:bg-gray-50"
          >
            <Download size={16} />
            Export
          </button>

          <button
            onClick={() => setShowAddEarning(true)}
            className="flex items-center gap-2 rounded-lg bg-orange-500 px-4 py-2.5 text-sm font-semibold text-white hover:bg-orange-600"
          >
            <Plus size={17} />
            Add Extra Earning
          </button>
        </div>
      </div>

      {/* METRICS */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <MetricCard
          title="Staff Members"
          value={payroll.length}
          icon={UsersRound}
          color="bg-orange-50 text-orange-600"
          subtitle="Employees included in payroll"
        />

        <MetricCard
          title="Gross Payroll"
          value={money(totalGross)}
          icon={Coins}
          color="bg-blue-50 text-blue-600"
          subtitle="Total earnings before deductions"
        />

        <MetricCard
          title="Extra Earnings"
          value={money(totalExtra)}
          icon={Gift}
          color="bg-purple-50 text-purple-600"
          subtitle="Additional staff earnings"
        />

        <MetricCard
          title="Total Net Pay"
          value={money(totalNet)}
          icon={Wallet}
          color="bg-green-50 text-green-600"
          subtitle="Total payable after deductions"
        />
      </div>

      {/* SECONDARY METRICS */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-gray-200 bg-white p-4">
          <p className="text-xs font-medium text-gray-500">Basic Salaries</p>
          <p className="mt-2 text-lg font-bold text-gray-900">{money(totalBasic)}</p>
        </div>

        <div className="rounded-xl border border-gray-200 bg-white p-4">
          <p className="text-xs font-medium text-gray-500">Total Deductions</p>
          <p className="mt-2 text-lg font-bold text-red-600">{money(totalDeductions)}</p>
        </div>

        <div className="rounded-xl border border-gray-200 bg-white p-4">
          <p className="text-xs font-medium text-gray-500">Total Allowances</p>
          <p className="mt-2 text-lg font-bold text-gray-900">{money(totalAllowances)}</p>
        </div>
      </div>

      {/* PAYROLL PAYMENT SUMMARY */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <div className="flex items-center justify-between rounded-xl border border-green-100 bg-green-50 p-5">
          <div>
            <p className="text-sm font-medium text-green-700">Paid Payroll</p>
            <h3 className="mt-2 text-2xl font-bold text-green-800">{money(paidPayroll)}</h3>
            <p className="mt-1 text-xs text-green-700">Net salaries already paid</p>
          </div>
          <div className="rounded-xl bg-white p-3 text-green-600">
            <Banknote size={24} />
          </div>
        </div>

        <div className="flex items-center justify-between rounded-xl border border-yellow-100 bg-yellow-50 p-5">
          <div>
            <p className="text-sm font-medium text-yellow-700">Pending Payroll</p>
            <h3 className="mt-2 text-2xl font-bold text-yellow-800">{money(pendingPayroll)}</h3>
            <p className="mt-1 text-xs text-yellow-700">Net salaries not yet paid</p>
          </div>
          <div className="rounded-xl bg-white p-3 text-yellow-600">
            <Clock size={24} />
          </div>
        </div>
      </div>

      {/* TABS */}
      <div className="flex gap-6 overflow-x-auto border-b border-gray-200">
        {["Payroll", "Extra Earnings"].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`whitespace-nowrap border-b-2 pb-3 text-sm font-semibold transition ${
              activeTab === tab
                ? "border-orange-500 text-orange-600"
                : "border-transparent text-gray-500 hover:text-gray-800"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* PAYROLL TAB */}
      {activeTab === "Payroll" && (
        <div className="overflow-hidden rounded-xl border border-gray-200 bg-white">

          <div className="flex flex-col justify-between gap-4 border-b border-gray-100 p-5 lg:flex-row lg:items-center">
            <div>
              <h2 className="font-bold text-gray-900">Monthly Payroll</h2>
              <p className="mt-1 text-xs text-gray-500">
                December 2026 salary details
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <div className="relative">
                <Search size={17} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search employee..."
                  className="w-full rounded-lg border border-gray-200 py-2.5 pl-9 pr-3 text-sm outline-none focus:border-orange-500 sm:w-52"
                />
              </div>

              <select
                value={departmentFilter}
                onChange={(e) => setDepartmentFilter(e.target.value)}
                className="rounded-lg border border-gray-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-orange-500"
              >
                <option value="All">All Departments</option>
                {departments.map((department) => (
                  <option key={department} value={department}>{department}</option>
                ))}
              </select>

              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="rounded-lg border border-gray-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-orange-500"
              >
                <option value="All">All Status</option>
                <option value="Paid">Paid</option>
                <option value="Pending">Pending</option>
                <option value="Processing">Processing</option>
              </select>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[1150px] text-left">
              <thead className="bg-gray-50">
                <tr>
                  {[
                    "Employee",
                    "Basic Salary",
                    "Allowances",
                    "Extra Earnings",
                    "Gross Pay",
                    "Deductions",
                    "Net Pay",
                    "Status",
                    "Action",
                  ].map((heading) => (
                    <th key={heading} className="px-5 py-4 text-xs font-semibold uppercase tracking-wide text-gray-500">
                      {heading}
                    </th>
                  ))}
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-100">
                {filteredPayroll.length > 0 ? (
                  filteredPayroll.map((employee) => (
                    <tr key={employee.id} className="transition hover:bg-gray-50">
                      <td className="px-5 py-4">
                        <p className="text-sm font-semibold text-gray-800">{employee.name}</p>
                        <p className="mt-1 text-xs text-gray-400">
                          {employee.employeeId} · {employee.designation}
                        </p>
                      </td>

                      <td className="px-5 py-4 text-sm text-gray-700">{money(employee.basicSalary)}</td>
                      <td className="px-5 py-4 text-sm text-gray-700">{money(employee.allowances)}</td>

                      <td className="px-5 py-4">
                        <span className="text-sm font-semibold text-purple-600">
                          {money(getExtraTotal(employee))}
                        </span>
                      </td>

                      <td className="px-5 py-4 text-sm font-semibold text-gray-900">
                        {money(getGross(employee))}
                      </td>

                      <td className="px-5 py-4 text-sm font-medium text-red-600">
                        {money(getDeductionTotal(employee))}
                      </td>

                      <td className="px-5 py-4 text-sm font-bold text-green-700">
                        {money(getNet(employee))}
                      </td>

                      <td className="px-5 py-4">
                        <StatusBadge status={employee.status} />
                      </td>

                      <td className="px-5 py-4">
                        <button
                          onClick={() => setSelectedEmployee(employee)}
                          className="flex items-center gap-1.5 text-sm font-semibold text-orange-600 hover:text-orange-700"
                        >
                          <Eye size={16} />
                          View
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="9" className="px-5 py-12 text-center text-sm text-gray-400">
                      No employees found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          <div className="border-t border-gray-100 px-5 py-4">
            <p className="text-xs text-gray-500">
              Showing {filteredPayroll.length} of {payroll.length} employees
            </p>
          </div>
        </div>
      )}

      {/* EXTRA EARNINGS TAB */}
      {activeTab === "Extra Earnings" && (
        <div className="overflow-hidden rounded-xl border border-gray-200 bg-white">

          <div className="flex flex-col justify-between gap-3 border-b border-gray-100 p-5 sm:flex-row sm:items-center">
            <div>
              <h2 className="font-bold text-gray-900">Additional Staff Earnings</h2>
              <p className="mt-1 text-xs text-gray-500">
                All payments earned apart from regular basic salary
              </p>
            </div>

            <button
              onClick={() => setShowAddEarning(true)}
              className="flex items-center justify-center gap-2 rounded-lg bg-orange-500 px-4 py-2.5 text-sm font-semibold text-white hover:bg-orange-600"
            >
              <Plus size={17} />
              Add Earning
            </button>
          </div>

          <div className="grid grid-cols-1 gap-4 border-b border-gray-100 p-5 sm:grid-cols-3">
            <div>
              <p className="text-xs text-gray-500">Total Extra Earnings</p>
              <h3 className="mt-2 text-xl font-bold text-purple-600">{money(totalExtra)}</h3>
            </div>
            <div>
              <p className="text-xs text-gray-500">Earning Records</p>
              <h3 className="mt-2 text-xl font-bold text-gray-900">{allExtraEarnings.length}</h3>
            </div>
            <div>
              <p className="text-xs text-gray-500">Employees with Extra Earnings</p>
              <h3 className="mt-2 text-xl font-bold text-gray-900">
                {payroll.filter((employee) => employee.extraEarnings.length > 0).length}
              </h3>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[750px] text-left">
              <thead className="bg-gray-50">
                <tr>
                  {["Employee", "Earning Description", "Category", "Amount"].map((heading) => (
                    <th key={heading} className="px-5 py-4 text-xs font-semibold uppercase tracking-wide text-gray-500">
                      {heading}
                    </th>
                  ))}
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-100">
                {allExtraEarnings.map((earning) => (
                  <tr key={earning.id} className="hover:bg-gray-50">
                    <td className="px-5 py-4">
                      <p className="text-sm font-semibold text-gray-800">{earning.employeeName}</p>
                      <p className="mt-1 text-xs text-gray-400">{earning.employeeId}</p>
                    </td>
                    <td className="px-5 py-4 text-sm text-gray-700">{earning.title}</td>
                    <td className="px-5 py-4">
                      <span className="rounded-full bg-orange-50 px-3 py-1 text-xs font-medium text-orange-700">
                        {earning.category}
                      </span>
                    </td>
                    <td className="px-5 py-4 text-sm font-bold text-green-700">
                      + {money(earning.amount)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* ADD EXTRA EARNING MODAL */}
      {showAddEarning && (
        <Modal title="Add Extra Earning" onClose={() => setShowAddEarning(false)}>
          <form onSubmit={addEarning} className="space-y-4">

            <div>
              <label className="mb-1.5 block text-sm font-medium text-gray-700">
                Select Employee *
              </label>
              <select
                required
                value={earningForm.employeeId}
                onChange={(e) => setEarningForm({ ...earningForm, employeeId: e.target.value })}
                className="w-full rounded-lg border border-gray-200 px-3 py-2.5 text-sm outline-none focus:border-orange-500"
              >
                <option value="">Choose employee</option>
                {payroll.map((employee) => (
                  <option key={employee.id} value={employee.id}>
                    {employee.name} ({employee.employeeId})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-1.5 block text-sm font-medium text-gray-700">
                Earning Title *
              </label>
              <input
                required
                value={earningForm.title}
                onChange={(e) => setEarningForm({ ...earningForm, title: e.target.value })}
                placeholder="e.g. Extra Tuition Classes"
                className="w-full rounded-lg border border-gray-200 px-3 py-2.5 text-sm outline-none focus:border-orange-500"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-sm font-medium text-gray-700">
                Earning Category *
              </label>
              <select
                value={earningForm.category}
                onChange={(e) => setEarningForm({ ...earningForm, category: e.target.value })}
                className="w-full rounded-lg border border-gray-200 px-3 py-2.5 text-sm outline-none focus:border-orange-500"
              >
                {earningCategories.map((category) => (
                  <option key={category} value={category}>{category}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-1.5 block text-sm font-medium text-gray-700">
                Amount (NPR) *
              </label>
              <input
                required
                min="1"
                type="number"
                value={earningForm.amount}
                onChange={(e) => setEarningForm({ ...earningForm, amount: e.target.value })}
                placeholder="Enter amount"
                className="w-full rounded-lg border border-gray-200 px-3 py-2.5 text-sm outline-none focus:border-orange-500"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-sm font-medium text-gray-700">
                Payroll Month
              </label>
              <input
                value={earningForm.month}
                onChange={(e) => setEarningForm({ ...earningForm, month: e.target.value })}
                className="w-full rounded-lg border border-gray-200 px-3 py-2.5 text-sm outline-none focus:border-orange-500"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-sm font-medium text-gray-700">
                Description
              </label>
              <textarea
                rows="3"
                value={earningForm.description}
                onChange={(e) => setEarningForm({ ...earningForm, description: e.target.value })}
                placeholder="Additional details..."
                className="w-full resize-none rounded-lg border border-gray-200 px-3 py-2.5 text-sm outline-none focus:border-orange-500"
              />
            </div>

            <div className="flex justify-end gap-3 border-t border-gray-100 pt-4">
              <button
                type="button"
                onClick={() => setShowAddEarning(false)}
                className="rounded-lg border border-gray-200 px-4 py-2.5 text-sm font-semibold text-gray-600 hover:bg-gray-50"
              >
                Cancel
              </button>

              <button
                type="submit"
                className="rounded-lg bg-orange-500 px-5 py-2.5 text-sm font-semibold text-white hover:bg-orange-600"
              >
                Add Earning
              </button>
            </div>
          </form>
        </Modal>
      )}

      {/* EMPLOYEE PAYROLL DETAILS MODAL */}
      {selectedEmployee && (
        <Modal
          title="Employee Payroll Details"
          onClose={() => setSelectedEmployee(null)}
        >
          <div className="space-y-5">

            <div>
              <h3 className="text-lg font-bold text-gray-900">{selectedEmployee.name}</h3>
              <p className="mt-1 text-sm text-gray-500">
                {selectedEmployee.employeeId} · {selectedEmployee.designation}
              </p>
              <div className="mt-2">
                <StatusBadge status={selectedEmployee.status} />
              </div>
            </div>

            <div className="rounded-lg bg-gray-50 p-4">
              <h4 className="mb-3 text-sm font-bold text-gray-800">Salary Breakdown</h4>

              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-500">Basic Salary</span>
                  <span className="font-medium">{money(selectedEmployee.basicSalary)}</span>
                </div>

                <div className="flex justify-between">
                  <span className="text-gray-500">Allowances</span>
                  <span className="font-medium">{money(selectedEmployee.allowances)}</span>
                </div>

                <div className="flex justify-between">
                  <span className="text-gray-500">Extra Earnings</span>
                  <span className="font-semibold text-purple-600">{money(getExtraTotal(selectedEmployee))}</span>
                </div>

                <div className="flex justify-between border-t border-gray-200 pt-3">
                  <span className="font-semibold text-gray-800">Gross Pay</span>
                  <span className="font-bold text-gray-900">{money(getGross(selectedEmployee))}</span>
                </div>
              </div>
            </div>

            <div>
              <h4 className="mb-3 text-sm font-bold text-gray-800">Extra Earnings Details</h4>
              <div className="space-y-2">
                {selectedEmployee.extraEarnings.map((earning, index) => (
                  <div key={index} className="flex items-center justify-between rounded-lg border border-gray-100 p-3">
                    <div>
                      <p className="text-sm font-medium text-gray-800">{earning.title}</p>
                      <p className="mt-1 text-xs text-gray-400">{earning.category}</p>
                    </div>
                    <span className="text-sm font-semibold text-green-700">
                      + {money(earning.amount)}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h4 className="mb-3 text-sm font-bold text-gray-800">Deductions</h4>
              <div className="space-y-2">
                {selectedEmployee.deductions.map((deduction, index) => (
                  <div key={index} className="flex items-center justify-between rounded-lg border border-gray-100 p-3">
                    <span className="text-sm text-gray-600">{deduction.title}</span>
                    <span className="text-sm font-medium text-red-600">
                      - {money(deduction.amount)}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-lg bg-green-50 p-4">
              <div className="flex justify-between">
                <span className="text-sm font-semibold text-green-800">Net Pay</span>
                <span className="text-xl font-bold text-green-800">
                  {money(getNet(selectedEmployee))}
                </span>
              </div>
              <p className="mt-1 text-xs text-green-700">
                Payment date: {formatDate(selectedEmployee.paymentDate)}
              </p>
            </div>

            {selectedEmployee.status !== "Paid" && (
              <button
                onClick={() => markAsPaid(selectedEmployee.id)}
                className="w-full rounded-lg bg-orange-500 px-4 py-3 text-sm font-semibold text-white hover:bg-orange-600"
              >
                Mark Salary as Paid
              </button>
            )}

          </div>
        </Modal>
      )}

      <div className="flex items-start gap-3 rounded-xl border border-orange-100 bg-orange-50 p-4">
        <Receipt size={20} className="mt-0.5 shrink-0 text-orange-600" />
        <div>
          <h3 className="text-sm font-semibold text-orange-800">Demo Payroll Information</h3>
          <p className="mt-1 text-xs leading-5 text-orange-700">
            This page uses sample employee and payroll data. Adding an earning or marking a salary as paid updates the page state only. Changes will reset when the page is refreshed.
          </p>
        </div>
      </div>

    </div>
  );
}

export default HrAndPayroll;
