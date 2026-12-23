import React, { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  BusFront,
  MapPin,
  Clock,
  UsersRound,
  Coins,
  Wallet,
  Sunrise,
  Sunset,
  CircleDollarSign,
  CheckCircle2,
  AlertTriangle,
  ArrowLeft,
  Phone,
  UserRound,
  TrendingUp,
  Plus,
  X,
  Search,
  Check,
} from "lucide-react";

/* ------------------------------------------------------------------
   Formatters
------------------------------------------------------------------ */
const money = (n) =>
  `₨ ${Number(n || 0).toLocaleString("en-US", { maximumFractionDigits: 0 })}`;
const number = (n) => Number(n || 0).toLocaleString("en-US");
const time12 = (t) => {
  if (!t) return "—";
  const [h, m] = t.split(":").map(Number);
  const ampm = h >= 12 ? "PM" : "AM";
  const hh = ((h + 11) % 12) + 1;
  return `${hh}:${String(m).padStart(2, "0")} ${ampm}`;
};

/* ------------------------------------------------------------------
   DEMO STUDENTS — shared list used by the picker.
   routeId = which route they're on (null = unassigned, offered in picker)
------------------------------------------------------------------ */
const ALL_STUDENTS = [
  // R-01 riders
  {
    id: "S-1001",
    name: "Aarav Sharma",
    grade: "8A",
    guardian: "Mr. Sharma",
    guardianPhone: "+977-9810000001",
    routeId: "R-01",
    feePaid: 12000,
  },
  {
    id: "S-1002",
    name: "Diya Thapa",
    grade: "8B",
    guardian: "Mrs. Thapa",
    guardianPhone: "+977-9810000002",
    routeId: "R-01",
    feePaid: 8000,
  },
  {
    id: "S-1003",
    name: "Kiran Basnet",
    grade: "9A",
    guardian: "Mr. Basnet",
    guardianPhone: "+977-9810000003",
    routeId: "R-01",
    feePaid: 12000,
  },
  {
    id: "S-1004",
    name: "Sneha Rai",
    grade: "9B",
    guardian: "Mrs. Rai",
    guardianPhone: "+977-9810000004",
    routeId: "R-01",
    feePaid: 0,
  },
  {
    id: "S-1005",
    name: "Rohan Karki",
    grade: "10A",
    guardian: "Mr. Karki",
    guardianPhone: "+977-9810000005",
    routeId: "R-01",
    feePaid: 12000,
  },
  {
    id: "S-1006",
    name: "Puja Shrestha",
    grade: "10B",
    guardian: "Mrs. Shrestha",
    guardianPhone: "+977-9810000006",
    routeId: "R-01",
    feePaid: 6000,
  },
  {
    id: "S-1007",
    name: "Nabin Lama",
    grade: "7A",
    guardian: "Mr. Lama",
    guardianPhone: "+977-9810000007",
    routeId: "R-01",
    feePaid: 12000,
  },

  // R-02 riders
  {
    id: "S-1008",
    name: "Asha Tamang",
    grade: "6A",
    guardian: "Mrs. Tamang",
    guardianPhone: "+977-9810000008",
    routeId: "R-02",
    feePaid: 10000,
  },
  {
    id: "S-1009",
    name: "Sagar Magar",
    grade: "7B",
    guardian: "Mr. Magar",
    guardianPhone: "+977-9810000009",
    routeId: "R-02",
    feePaid: 5000,
  },
  {
    id: "S-1010",
    name: "Rita Bista",
    grade: "8A",
    guardian: "Mrs. Bista",
    guardianPhone: "+977-9810000010",
    routeId: "R-02",
    feePaid: 10000,
  },
  {
    id: "S-1011",
    name: "Deepak Saud",
    grade: "9A",
    guardian: "Mr. Saud",
    guardianPhone: "+977-9810000011",
    routeId: "R-02",
    feePaid: 0,
  },
  {
    id: "S-1012",
    name: "Mina BK",
    grade: "10A",
    guardian: "Mrs. BK",
    guardianPhone: "+977-9810000012",
    routeId: "R-02",
    feePaid: 10000,
  },

  // R-03 riders
  {
    id: "S-1013",
    name: "Arjun Prajapati",
    grade: "7A",
    guardian: "Mr. Prajapati",
    guardianPhone: "+977-9810000013",
    routeId: "R-03",
    feePaid: 15000,
  },
  {
    id: "S-1014",
    name: "Laxmi Suwal",
    grade: "8B",
    guardian: "Mrs. Suwal",
    guardianPhone: "+977-9810000014",
    routeId: "R-03",
    feePaid: 15000,
  },
  {
    id: "S-1015",
    name: "Hari Duwal",
    grade: "9B",
    guardian: "Mr. Duwal",
    guardianPhone: "+977-9810000015",
    routeId: "R-03",
    feePaid: 7500,
  },
  {
    id: "S-1016",
    name: "Sita Bhandari",
    grade: "10B",
    guardian: "Mrs. Bhandari",
    guardianPhone: "+977-9810000016",
    routeId: "R-03",
    feePaid: 15000,
  },
  {
    id: "S-1017",
    name: "Gopal Koju",
    grade: "6A",
    guardian: "Mr. Koju",
    guardianPhone: "+977-9810000017",
    routeId: "R-03",
    feePaid: 0,
  },
  {
    id: "S-1018",
    name: "Anita Dangol",
    grade: "8A",
    guardian: "Mrs. Dangol",
    guardianPhone: "+977-9810000018",
    routeId: "R-03",
    feePaid: 15000,
  },

  // Unassigned — these show up in the picker
  {
    id: "S-1019",
    name: "Riya Karki",
    grade: "9A",
    guardian: "Mr. Karki",
    guardianPhone: "+977-9810000019",
    routeId: null,
    feePaid: 0,
  },
  {
    id: "S-1020",
    name: "Manish Adhikari",
    grade: "8B",
    guardian: "Mrs. Adhikari",
    guardianPhone: "+977-9810000020",
    routeId: null,
    feePaid: 0,
  },
  {
    id: "S-1021",
    name: "Sujata Bhandari",
    grade: "10A",
    guardian: "Mr. Bhandari",
    guardianPhone: "+977-9810000021",
    routeId: null,
    feePaid: 0,
  },
  {
    id: "S-1022",
    name: "Prakash Gurung",
    grade: "6A",
    guardian: "Mr. Gurung",
    guardianPhone: "+977-9810000022",
    routeId: null,
    feePaid: 0,
  },
  {
    id: "S-1023",
    name: "Sarita Magar",
    grade: "7B",
    guardian: "Mrs. Magar",
    guardianPhone: "+977-9810000023",
    routeId: null,
    feePaid: 0,
  },
  {
    id: "S-1024",
    name: "Bikash Tamang",
    grade: "9B",
    guardian: "Mr. Tamang",
    guardianPhone: "+977-9810000024",
    routeId: null,
    feePaid: 0,
  },
  {
    id: "S-1025",
    name: "Nisha Rai",
    grade: "10B",
    guardian: "Mrs. Rai",
    guardianPhone: "+977-9810000025",
    routeId: null,
    feePaid: 0,
  },
  {
    id: "S-1026",
    name: "Suman Basnet",
    grade: "8A",
    guardian: "Mr. Basnet",
    guardianPhone: "+977-9810000026",
    routeId: null,
    feePaid: 0,
  },
  {
    id: "S-1027",
    name: "Kabita Thapa",
    grade: "7A",
    guardian: "Mrs. Thapa",
    guardianPhone: "+977-9810000027",
    routeId: null,
    feePaid: 0,
  },
  {
    id: "S-1028",
    name: "Rajan Lama",
    grade: "6A",
    guardian: "Mr. Lama",
    guardianPhone: "+977-9810000028",
    routeId: null,
    feePaid: 0,
  },
];

/* ------------------------------------------------------------------
   ROUTES — students array removed; riders come from ALL_STUDENTS by routeId
------------------------------------------------------------------ */
const ROUTES = [
  {
    id: "R-01",
    name: "North Ring Route",
    busNo: "BUS-12",
    driver: "Ramesh Thapa",
    driverPhone: "+977-9800000001",
    capacity: 40,
    feePerStudent: 12000,
    morning: {
      startTime: "06:45",
      stops: [
        { name: "School Gate", time: "06:45", landmark: "Main entrance" },
        { name: "Baneshwor Chowk", time: "07:05", landmark: "Near bank" },
        { name: "Koteshwor", time: "07:20", landmark: "Bus park" },
        { name: "Sinamangal", time: "07:35", landmark: "Airport road" },
        { name: "School Gate", time: "07:50", landmark: "Drop off" },
      ],
    },
    evening: {
      startTime: "15:30",
      stops: [
        { name: "School Gate", time: "15:30", landmark: "Pick up" },
        { name: "Sinamangal", time: "15:45", landmark: "Airport road" },
        { name: "Koteshwor", time: "16:00", landmark: "Bus park" },
        { name: "Baneshwor Chowk", time: "16:15", landmark: "Near bank" },
        { name: "North Terminal", time: "16:30", landmark: "Final drop" },
      ],
    },
  },
  {
    id: "R-02",
    name: "South Valley Route",
    busNo: "BUS-08",
    driver: "Sita Gurung",
    driverPhone: "+977-9800000002",
    capacity: 36,
    feePerStudent: 10000,
    morning: {
      startTime: "06:30",
      stops: [
        { name: "School Gate", time: "06:30", landmark: "Main entrance" },
        { name: "Patan Dhoka", time: "06:55", landmark: "Patan Durbar" },
        { name: "Lagankhel", time: "07:10", landmark: "Bus park" },
        { name: "Jawalakhel", time: "07:25", landmark: "Zoo gate" },
        { name: "School Gate", time: "07:45", landmark: "Drop off" },
      ],
    },
    evening: {
      startTime: "15:30",
      stops: [
        { name: "School Gate", time: "15:30", landmark: "Pick up" },
        { name: "Jawalakhel", time: "15:45", landmark: "Zoo gate" },
        { name: "Lagankhel", time: "16:00", landmark: "Bus park" },
        { name: "Patan Dhoka", time: "16:15", landmark: "Patan Durbar" },
        { name: "South Terminal", time: "16:35", landmark: "Final drop" },
      ],
    },
  },
  {
    id: "R-03",
    name: "East Highway Route",
    busNo: "BUS-21",
    driver: "Bikash Rai",
    driverPhone: "+977-9800000003",
    capacity: 44,
    feePerStudent: 15000,
    morning: {
      startTime: "06:15",
      stops: [
        { name: "School Gate", time: "06:15", landmark: "Main entrance" },
        { name: "Kaushaltar", time: "06:40", landmark: "Highway junction" },
        { name: "Thimi", time: "06:55", landmark: "Bus stop" },
        { name: "Bhaktapur", time: "07:15", landmark: "Durbar square" },
        { name: "School Gate", time: "07:50", landmark: "Drop off" },
      ],
    },
    evening: {
      startTime: "15:45",
      stops: [
        { name: "School Gate", time: "15:45", landmark: "Pick up" },
        { name: "Bhaktapur", time: "16:05", landmark: "Durbar square" },
        { name: "Thimi", time: "16:25", landmark: "Bus stop" },
        { name: "Kaushaltar", time: "16:40", landmark: "Highway junction" },
        { name: "East Terminal", time: "17:00", landmark: "Final drop" },
      ],
    },
  },
];

/* ------------------------------------------------------------------
   UI primitives
------------------------------------------------------------------ */
function Card({ children, className = "" }) {
  return (
    <div
      className={`rounded-2xl border border-slate-200 bg-white shadow-sm ${className}`}
    >
      {children}
    </div>
  );
}

function Badge({ children, tone = "slate" }) {
  const tones = {
    green: "bg-emerald-100 text-emerald-800",
    amber: "bg-amber-100 text-amber-800",
    orange: "bg-orange-100 text-orange-800",
    slate: "bg-slate-100 text-slate-700",
    red: "bg-red-100 text-red-800",
    blue: "bg-sky-100 text-sky-800",
  };
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-bold ${tones[tone]}`}
    >
      {children}
    </span>
  );
}

/* ------------------------------------------------------------------
   PAGE — single route, no db
------------------------------------------------------------------ */
export default function TransportDetails({ route: passedRoute }) {
  const navigate = useNavigate();

  const idFromUrl = window.location.pathname.split("/").pop();
  const picked =
    passedRoute?.id ||
    (ROUTES.some((r) => r.id === idFromUrl) ? idFromUrl : ROUTES[0].id);

  /* ---- students state (starts from ALL_STUDENTS) ---- */
  const [students, setStudents] = useState(ALL_STUDENTS);

  /* ---- picker modal open/closed ---- */
  const [pickerOpen, setPickerOpen] = useState(false);

  /* ---- route + derived stats ---- */
  const route = useMemo(() => {
    const raw = ROUTES.find((r) => r.id === picked) ?? ROUTES[0];

    const riders = students.filter((s) => s.routeId === raw.id);
    const riderCount = riders.length;
    const capacity = raw.capacity ?? 0;
    const feePerStudent = raw.feePerStudent ?? 0;
    const expected = riderCount * feePerStudent;
    const collected = riders.reduce((s, x) => s + (x.feePaid || 0), 0);

    return {
      ...raw,
      riders,
      riderCount,
      capacity,
      seatsFree: Math.max(0, capacity - riderCount),
      occupancy: capacity ? (riderCount / capacity) * 100 : 0,
      feePerStudent,
      expected,
      collected,
      outstanding: Math.max(0, expected - collected),
      collectionRate: expected ? (collected / expected) * 100 : 0,
    };
  }, [picked, students]);

  const [activeTab, setActiveTab] = useState("morning");

  /* ---- assign selected students to this route ---- */
  const handleAddRiders = (ids) => {
    setStudents((prev) =>
      prev.map((s) => (ids.includes(s.id) ? { ...s, routeId: route.id } : s)),
    );
    setPickerOpen(false);
  };

  return (
    <div className="min-h-screen bg-slate-100 p-5 sm:p-8">
      <div className="mx-auto max-w-6xl space-y-6">
        {/* ================= HEADER ================= */}
        <header className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            <button
              onClick={() => navigate("/admin/transport")}
              aria-label="Back to routes"
              className="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-300 bg-white text-slate-700 shadow-sm transition hover:border-orange-400 hover:text-orange-600"
            >
              <ArrowLeft size={18} strokeWidth={2.2} />
            </button>

            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-orange-500 to-amber-500 text-white shadow">
              <BusFront size={22} strokeWidth={2} />
            </div>

            <div>
              <h1 className="text-2xl font-extrabold tracking-tight text-slate-900">
                {route.name}
              </h1>
              <p className="mt-0.5 flex flex-wrap items-center gap-x-3 text-sm font-medium text-slate-600">
                <span className="rounded bg-orange-100 px-2 py-0.5 text-xs font-bold text-orange-800">
                  {route.busNo}
                </span>
                <span className="inline-flex items-center gap-1">
                  <UserRound size={14} /> {route.driver}
                </span>
                <span className="inline-flex items-center gap-1">
                  <Phone size={14} /> {route.driverPhone}
                </span>
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {route.seatsFree > 0 ? (
              <Badge tone="green">{route.seatsFree} seats free</Badge>
            ) : (
              <Badge tone="red">Bus full</Badge>
            )}
            <Badge tone="blue">{route.riderCount} riders</Badge>
          </div>
        </header>

        {/* ================= KPI ROW ================= */}
        <div className="grid grid-cols-2 gap-4 xl:grid-cols-5">
          <Kpi
            icon={UsersRound}
            tint="bg-violet-100 text-violet-700"
            label="Students on bus"
            value={number(route.riderCount)}
            hint={`${route.occupancy.toFixed(0)}% of capacity`}
          />
          <Kpi
            icon={BusFront}
            tint="bg-amber-100 text-amber-700"
            label="Total capacity"
            value={number(route.capacity)}
            hint={`${number(route.seatsFree)} seats free`}
          />
          <Kpi
            icon={Coins}
            tint="bg-emerald-100 text-emerald-700"
            label="Fee per student"
            value={money(route.feePerStudent)}
            hint="Per term"
          />
          <Kpi
            icon={CircleDollarSign}
            tint="bg-sky-100 text-sky-700"
            label="Fees collected"
            value={money(route.collected)}
            hint={`of ${money(route.expected)}`}
          />
          <Kpi
            icon={Wallet}
            tint="bg-red-100 text-red-700"
            label="Outstanding"
            value={money(route.outstanding)}
            hint="Pending dues"
          />
        </div>

        {/* ================= SCHEDULE + FEE ================= */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          <Card className="lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 px-6 py-4">
              <h3 className="text-base font-bold text-slate-900">
                Route schedule
              </h3>

              <div className="flex gap-1 rounded-xl bg-slate-100 p-1">
                {[
                  { id: "morning", label: "Morning", icon: Sunrise },
                  { id: "evening", label: "Evening", icon: Sunset },
                ].map(({ id, label, icon: Icon }) => (
                  <button
                    key={id}
                    onClick={() => setActiveTab(id)}
                    className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-sm font-semibold transition ${
                      activeTab === id
                        ? "bg-white text-slate-900 shadow"
                        : "text-slate-600 hover:text-slate-900"
                    }`}
                  >
                    <Icon size={15} /> {label}
                  </button>
                ))}
              </div>
            </div>

            <div className="p-6">
              <Timeline schedule={route[activeTab]} mode={activeTab} />
            </div>
          </Card>

          <Card className="lg:col-span-5">
            <div className="border-b border-slate-200 px-6 py-4">
              <h3 className="text-base font-bold text-slate-900">
                Fee summary
              </h3>
              <p className="mt-0.5 text-sm text-slate-500">
                {route.riderCount} riders × {money(route.feePerStudent)}
              </p>
            </div>

            <div className="space-y-4 p-6">
              <div className="rounded-xl bg-slate-50 p-4">
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                  Total expected
                </p>
                <p className="mt-1 text-2xl font-extrabold text-slate-900">
                  {money(route.expected)}
                </p>
              </div>

              <FeeRow
                label="Collected"
                value={money(route.collected)}
                tone="green"
                icon={CheckCircle2}
              />
              <FeeRow
                label="Outstanding"
                value={money(route.outstanding)}
                tone={route.outstanding > 0 ? "red" : "slate"}
                icon={AlertTriangle}
              />

              <div>
                <div className="mb-2 flex items-center justify-between text-sm">
                  <span className="font-medium text-slate-600">
                    Collection rate
                  </span>
                  <span className="font-bold text-slate-900">
                    {route.collectionRate.toFixed(0)}%
                  </span>
                </div>
                <div className="h-2.5 overflow-hidden rounded-full bg-slate-200">
                  <div
                    className="h-full rounded-full bg-emerald-500 transition-all"
                    style={{
                      width: `${Math.min(100, route.collectionRate)}%`,
                    }}
                  />
                </div>
              </div>
            </div>
          </Card>
        </div>

        {/* ================= RIDERS TABLE ================= */}
        <Card>
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 px-6 py-4">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-100 text-sky-700">
                <UsersRound size={18} />
              </span>
              <div>
                <h3 className="text-base font-bold text-slate-900">
                  Students on this route
                </h3>
                <p className="text-sm text-slate-500">
                  {route.riderCount} students · {money(route.collected)}{" "}
                  collected
                </p>
              </div>
            </div>

            <button
              onClick={() => setPickerOpen(true)}
              disabled={route.seatsFree === 0}
              className="inline-flex items-center gap-2 rounded-xl bg-orange-600 px-4 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-orange-700 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <Plus size={16} strokeWidth={2.5} />
              Add riders
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 text-xs font-bold uppercase tracking-wide text-slate-600">
                  <th className="px-6 py-3.5">#</th>
                  <th className="px-6 py-3.5">Student</th>
                  <th className="px-6 py-3.5">Class</th>
                  <th className="px-6 py-3.5">Guardian</th>
                  <th className="px-6 py-3.5 text-right">Fee</th>
                  <th className="px-6 py-3.5 text-right">Paid</th>
                  <th className="px-6 py-3.5 text-right">Balance</th>
                  <th className="px-6 py-3.5 text-center">Status</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100">
                {route.riders.map((s, idx) => {
                  const paid = s.feePaid || 0;
                  const fee = route.feePerStudent;
                  const balance = Math.max(0, fee - paid);
                  const status =
                    paid >= fee ? "Paid" : paid > 0 ? "Partial" : "Unpaid";

                  return (
                    <tr key={s.id} className="transition hover:bg-orange-50/50">
                      <td className="px-6 py-4 text-sm font-semibold text-slate-500">
                        {idx + 1}
                      </td>

                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-orange-400 to-amber-400 text-xs font-bold text-white">
                            {String(s.name || "")
                              .split(" ")
                              .map((p) => p[0])
                              .slice(0, 2)
                              .join("")}
                          </div>
                          <div className="min-w-0">
                            <p className="truncate text-sm font-bold text-slate-900">
                              {s.name}
                            </p>
                            <p className="text-xs font-medium text-slate-500">
                              {s.id}
                            </p>
                          </div>
                        </div>
                      </td>

                      <td className="px-6 py-4 text-sm font-medium text-slate-700">
                        {s.grade}
                      </td>

                      <td className="px-6 py-4">
                        <p className="text-sm font-medium text-slate-700">
                          {s.guardian}
                        </p>
                        <p className="text-xs text-slate-500">
                          {s.guardianPhone || "—"}
                        </p>
                      </td>

                      <td className="px-6 py-4 text-right text-sm font-semibold text-slate-800">
                        {money(fee)}
                      </td>

                      <td className="px-6 py-4 text-right text-sm font-bold text-emerald-700">
                        {money(paid)}
                      </td>

                      <td
                        className={`px-6 py-4 text-right text-sm font-bold ${
                          balance > 0 ? "text-red-700" : "text-slate-400"
                        }`}
                      >
                        {money(balance)}
                      </td>

                      <td className="px-6 py-4 text-center">
                        <Badge
                          tone={
                            status === "Paid"
                              ? "green"
                              : status === "Partial"
                                ? "amber"
                                : "red"
                          }
                        >
                          {status === "Paid" && <CheckCircle2 size={12} />}
                          {status === "Partial" && <AlertTriangle size={12} />}
                          {status}
                        </Badge>
                      </td>
                    </tr>
                  );
                })}

                {!route.riders.length && (
                  <tr>
                    <td
                      colSpan={8}
                      className="px-6 py-12 text-center text-sm font-medium text-slate-500"
                    >
                      No students assigned to this route. Click{" "}
                      <strong>Add riders</strong> to assign students.
                    </td>
                  </tr>
                )}
              </tbody>

              {route.riders.length > 0 && (
                <tfoot>
                  <tr className="border-t-2 border-slate-200 bg-slate-50 text-sm font-bold text-slate-800">
                    <td className="px-6 py-4" colSpan={4}>
                      Totals · {route.riderCount} riders
                    </td>
                    <td className="px-6 py-4 text-right">
                      {money(route.expected)}
                    </td>
                    <td className="px-6 py-4 text-right text-emerald-700">
                      {money(route.collected)}
                    </td>
                    <td
                      className={`px-6 py-4 text-right ${
                        route.outstanding > 0
                          ? "text-red-700"
                          : "text-slate-400"
                      }`}
                    >
                      {money(route.outstanding)}
                    </td>
                    <td className="px-6 py-4 text-center">
                      {route.collectionRate.toFixed(0)}%
                    </td>
                  </tr>
                </tfoot>
              )}
            </table>
          </div>
        </Card>
      </div>

      {/* ================= ADD RIDERS PICKER ================= */}
      {pickerOpen && (
        <RiderPicker
          students={students}
          route={route}
          onClose={() => setPickerOpen(false)}
          onConfirm={handleAddRiders}
        />
      )}
    </div>
  );
}

/* ------------------------------------------------------------------
   RiderPicker — modal with search, class filter, multi-select
------------------------------------------------------------------ */
function RiderPicker({ students, route, onClose, onConfirm }) {
  const [search, setSearch] = useState("");
  const [gradeFilter, setGradeFilter] = useState("all");
  const [selected, setSelected] = useState([]);

  /* Only students with no route are offered */
  const available = useMemo(
    () => students.filter((s) => !s.routeId),
    [students],
  );

  const grades = useMemo(
    () => [...new Set(available.map((s) => s.grade))].sort(),
    [available],
  );

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return available.filter((s) => {
      const matchesSearch =
        !q ||
        s.name.toLowerCase().includes(q) ||
        s.id.toLowerCase().includes(q) ||
        (s.guardian || "").toLowerCase().includes(q);
      const matchesGrade = gradeFilter === "all" || s.grade === gradeFilter;
      return matchesSearch && matchesGrade;
    });
  }, [available, search, gradeFilter]);

  const toggle = (id) =>
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
    );

  const allVisibleSelected =
    filtered.length > 0 && filtered.every((s) => selected.includes(s.id));

  const toggleAllVisible = () => {
    const visibleIds = filtered.map((s) => s.id);
    if (allVisibleSelected) {
      setSelected((prev) => prev.filter((id) => !visibleIds.includes(id)));
    } else {
      setSelected((prev) => [...new Set([...prev, ...visibleIds])]);
    }
  };

  const overCapacity = selected.length > route.seatsFree;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4"
      onClick={onClose}
    >
      <div
        className="flex max-h-[88vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* header */}
        <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
          <div>
            <h2 className="text-lg font-extrabold text-slate-900">
              Add riders to {route.name}
            </h2>
            <p className="text-sm text-slate-500">
              {money(route.feePerStudent)} per term · {route.seatsFree} seats
              free
            </p>
          </div>
          <button
            onClick={onClose}
            aria-label="Close"
            className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
          >
            <X size={18} />
          </button>
        </div>

        {/* toolbar */}
        <div className="flex flex-wrap items-center gap-3 border-b border-slate-100 px-6 py-3">
          <div className="relative min-w-[200px] flex-1">
            <Search
              size={15}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search name, ID, guardian…"
              className="w-full rounded-xl border border-slate-200 bg-white py-2 pl-9 pr-3 text-sm text-slate-800 outline-none placeholder:text-slate-400 focus:border-orange-400 focus:ring-2 focus:ring-orange-100"
            />
          </div>

          <select
            value={gradeFilter}
            onChange={(e) => setGradeFilter(e.target.value)}
            className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-700 outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100"
          >
            <option value="all">All classes</option>
            {grades.map((g) => (
              <option key={g} value={g}>
                Class {g}
              </option>
            ))}
          </select>

          <button
            type="button"
            onClick={toggleAllVisible}
            className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-700 transition hover:border-orange-300 hover:text-orange-700"
          >
            {allVisibleSelected ? "Unselect all" : "Select all"}
          </button>
        </div>

        {/* list */}
        <div className="flex-1 overflow-y-auto">
          {filtered.length === 0 ? (
            <p className="py-12 text-center text-sm text-slate-500">
              No available students match your filters.
            </p>
          ) : (
            <ul className="divide-y divide-slate-100">
              {filtered.map((s) => {
                const checked = selected.includes(s.id);
                return (
                  <li key={s.id}>
                    <button
                      type="button"
                      onClick={() => toggle(s.id)}
                      className={`flex w-full items-center gap-3 px-6 py-3 text-left transition ${
                        checked ? "bg-orange-50" : "hover:bg-slate-50"
                      }`}
                    >
                      <span
                        className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-md border-2 ${
                          checked
                            ? "border-orange-600 bg-orange-600 text-white"
                            : "border-slate-300 bg-white"
                        }`}
                      >
                        {checked && <Check size={13} strokeWidth={3} />}
                      </span>

                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-orange-400 to-amber-400 text-xs font-bold text-white">
                        {String(s.name || "")
                          .split(" ")
                          .map((p) => p[0])
                          .slice(0, 2)
                          .join("")}
                      </span>

                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-bold text-slate-900">
                          {s.name}
                        </p>
                        <p className="text-xs font-medium text-slate-500">
                          {s.id} · Class {s.grade} · {s.guardian}
                        </p>
                      </div>
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        {/* footer */}
        <div className="flex items-center justify-between gap-3 border-t border-slate-200 bg-slate-50 px-6 py-4">
          <p className="text-sm font-medium text-slate-600">
            <span className="font-bold text-slate-900">{selected.length}</span>{" "}
            selected
            {overCapacity && (
              <span className="ml-2 font-bold text-red-600">
                · exceeds {route.seatsFree} free seats
              </span>
            )}
          </p>

          <div className="flex gap-2">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
            >
              Cancel
            </button>
            <button
              type="button"
              disabled={selected.length === 0 || overCapacity}
              onClick={() => onConfirm(selected)}
              className="inline-flex items-center gap-1.5 rounded-xl bg-orange-600 px-4 py-2 text-sm font-bold text-white shadow-sm transition hover:bg-orange-700 disabled:cursor-not-allowed disabled:opacity-40"
            >
              Add {selected.length || ""} rider
              {selected.length === 1 ? "" : "s"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------
   Sub-components
------------------------------------------------------------------ */
function Kpi({ icon: Icon, tint, label, value, hint }) {
  return (
    <Card className="p-5">
      <div className="flex items-center justify-between">
        <span
          className={`flex h-10 w-10 items-center justify-center rounded-xl ${tint}`}
        >
          <Icon size={19} />
        </span>
        <TrendingUp size={16} className="text-slate-300" />
      </div>
      <p className="mt-4 text-xs font-bold uppercase tracking-wide text-slate-500">
        {label}
      </p>
      <p className="mt-1 text-2xl font-extrabold leading-none tracking-tight text-slate-900">
        {value}
      </p>
      <p className="mt-2 truncate text-sm text-slate-500">{hint}</p>
    </Card>
  );
}

function Timeline({ schedule, mode }) {
  const stops = schedule?.stops ?? [];
  const first = stops[0];
  const last = stops[stops.length - 1];

  return (
    <div>
      <div className="mb-4 flex items-center justify-between">
        <h4 className="text-sm font-bold uppercase tracking-wide text-slate-700">
          {mode === "morning" ? "Morning pickup run" : "Evening return run"}
        </h4>
        <Badge tone={mode === "morning" ? "amber" : "blue"}>
          <Clock size={12} /> Starts {time12(schedule?.startTime)}
        </Badge>
      </div>

      <div className="relative pl-1">
        <div className="absolute left-[9px] top-2 bottom-2 w-[2px] bg-slate-200" />

        <ul className="space-y-5">
          {stops.map((stop, idx) => {
            const isFirst = idx === 0;
            const isLast = idx === stops.length - 1;
            return (
              <li key={`${stop.name}-${idx}`} className="relative flex gap-4">
                <span
                  className={`relative z-10 mt-1.5 flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-full ring-4 ring-white ${
                    isFirst
                      ? "bg-emerald-500"
                      : isLast
                        ? "bg-orange-500"
                        : "bg-slate-300"
                  }`}
                />

                <div className="min-w-0 flex-1">
                  <div className="flex items-baseline justify-between gap-3">
                    <p className="text-[15px] font-bold text-slate-900">
                      {stop.name}
                    </p>
                    <p className="shrink-0 text-sm font-bold text-orange-700">
                      {time12(stop.time)}
                    </p>
                  </div>
                  <p className="mt-1 flex items-center gap-1.5 text-sm text-slate-600">
                    <MapPin size={13} /> {stop.landmark || "—"}
                  </p>
                </div>
              </li>
            );
          })}
        </ul>
      </div>

      {first && last && (
        <div className="mt-5 flex items-center gap-2 rounded-xl bg-slate-50 px-4 py-3 text-sm font-medium text-slate-700">
          <Clock size={15} />
          Departs {time12(first.time)} · arrives {time12(last.time)} ·{" "}
          <span className="font-bold text-slate-900">
            {stops.length - 1} legs
          </span>
        </div>
      )}
    </div>
  );
}

function FeeRow({ label, value, tone, icon: Icon }) {
  const tones = {
    green: "text-emerald-700",
    red: "text-red-700",
    slate: "text-slate-600",
  };
  return (
    <div className="flex items-center justify-between rounded-xl border border-slate-200 px-4 py-3">
      <span className="flex items-center gap-2 text-sm font-semibold text-slate-700">
        <Icon size={16} className={tones[tone]} />
        {label}
      </span>
      <span className={`text-base font-extrabold ${tones[tone]}`}>{value}</span>
    </div>
  );
}
