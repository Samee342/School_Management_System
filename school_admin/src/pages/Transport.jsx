import React, { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  Bus,
  Users,
  Armchair,
  Route,
  Plus,
  Search,
  Filter,
  MoreVertical,
  Clock,
  Phone,
  X,
  CheckCircle2,
  AlertCircle,
  Eye,
  Pencil,
  Trash2,
} from "lucide-react";

const demoRoutes = [
  {
    id: 1,
    routeName: "Route 01 - Main Road",
    routeNumber: "R-001",
    vehicleNumber: "BHE 1 KHA 2456",
    vehicleType: "School Bus",
    driver: "Ram Bahadur",
    driverPhone: "9848123456",
    capacity: 40,
    assigned: 32,
    startPoint: "Nepalgunj",
    endPoint: "Kohalpur",
    stops: ["Nepalgunj", "Dhamboji", "Ranjha", "Kohalpur"],
    departure: "07:00 AM",
    returnTime: "04:00 PM",
    fee: 1500,
    status: "Active",
  },
  {
    id: 2,
    routeName: "Route 02 - Airport Road",
    routeNumber: "R-002",
    vehicleNumber: "BHE 1 KHA 3789",
    vehicleType: "School Bus",
    driver: "Hari Prasad",
    driverPhone: "9812345678",
    capacity: 35,
    assigned: 35,
    startPoint: "Airport",
    endPoint: "New Road",
    stops: ["Airport", "Karkando", "Pushpalal Chowk", "New Road"],
    departure: "07:15 AM",
    returnTime: "04:15 PM",
    fee: 1800,
    status: "Active",
  },
  {
    id: 3,
    routeName: "Route 03 - Residential Area",
    routeNumber: "R-003",
    vehicleNumber: "BHE 1 KHA 4567",
    vehicleType: "Mini Bus",
    driver: "Sita Ram Sharma",
    driverPhone: "9801234567",
    capacity: 25,
    assigned: 18,
    startPoint: "Manikapur",
    endPoint: "Tribhuvan Chowk",
    stops: ["Manikapur", "Belaspur", "Ganeshpur", "Tribhuvan Chowk"],
    departure: "06:45 AM",
    returnTime: "03:45 PM",
    fee: 1200,
    status: "Active",
  },
  {
    id: 4,
    routeName: "Route 04 - City Area",
    routeNumber: "R-004",
    vehicleNumber: "BHE 1 KHA 5678",
    vehicleType: "School Van",
    driver: "Mohan Thapa",
    driverPhone: "9860123456",
    capacity: 15,
    assigned: 10,
    startPoint: "Bageshwori",
    endPoint: "Bus Park",
    stops: ["Bageshwori", "Sadarline", "Dhamboji", "Bus Park"],
    departure: "07:30 AM",
    returnTime: "04:30 PM",
    fee: 1000,
    status: "Maintenance",
  },
  {
    id: 5,
    routeName: "Route 05 - Outer Area",
    routeNumber: "R-005",
    vehicleNumber: "BHE 1 KHA 6789",
    vehicleType: "School Bus",
    driver: "Dinesh Karki",
    driverPhone: "9845678901",
    capacity: 45,
    assigned: 28,
    startPoint: "Khajura",
    endPoint: "Nepalgunj",
    stops: ["Khajura", "Ranital", "Paraspur", "Nepalgunj"],
    departure: "06:30 AM",
    returnTime: "04:15 PM",
    fee: 2000,
    status: "Active",
  },
];

const STORAGE_KEY = "school_transport_routes";

const emptyForm = {
  routeName: "",
  routeNumber: "",
  vehicleNumber: "",
  vehicleType: "School Bus",
  driver: "",
  driverPhone: "",
  capacity: "",
  assigned: "0",
  startPoint: "",
  endPoint: "",
  stops: "",
  departure: "07:00 AM",
  returnTime: "04:00 PM",
  fee: "",
  status: "Active",
};

function StatCard({ title, value, subtitle, icon: Icon, color }) {
  const colors = {
    orange: "bg-orange-50 text-orange-600",
    blue: "bg-blue-50 text-blue-600",
    green: "bg-green-50 text-green-600",
    purple: "bg-purple-50 text-purple-600",
  };

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5">
      <div className="flex justify-between">
        <div>
          <p className="text-sm text-slate-500">{title}</p>
          <h3 className="mt-3 text-2xl font-bold text-slate-800">{value}</h3>
          <p className="mt-1 text-xs text-slate-400">{subtitle}</p>
        </div>
        <div className={`rounded-xl p-3 ${colors[color]}`}>
          <Icon size={22} />
        </div>
      </div>
    </div>
  );
}

function StatusBadge({ status }) {
  const styles = {
    Active: "bg-green-50 text-green-700",
    Maintenance: "bg-amber-50 text-amber-700",
    Inactive: "bg-slate-100 text-slate-600",
  };

  return (
    <span
      className={`rounded-full px-3 py-1 text-xs font-semibold ${styles[status] || styles.Inactive}`}
    >
      {status}
    </span>
  );
}

export function Transport() {
  const [routes, setRoutes] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : demoRoutes;
    } catch {
      return demoRoutes;
    }
  });

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [showModal, setShowModal] = useState(false);
  const [editingRoute, setEditingRoute] = useState(null);
  const [menuId, setMenuId] = useState(null);
  const [formData, setFormData] = useState(emptyForm);
  const [error, setError] = useState("");

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(routes));
  }, [routes]);

  const metrics = useMemo(
    () => ({
      totalRoutes: routes.length,
      students: routes.reduce((sum, r) => sum + Number(r.assigned), 0),
      capacity: routes.reduce((sum, r) => sum + Number(r.capacity), 0),
      available: routes
        .filter((r) => r.status === "Active")
        .reduce((sum, r) => sum + Number(r.capacity) - Number(r.assigned), 0),
      active: routes.filter((r) => r.status === "Active").length,
    }),
    [routes],
  );

  const filteredRoutes = routes.filter((route) => {
    const term = search.toLowerCase();

    const matchesSearch =
      route.routeName.toLowerCase().includes(term) ||
      route.routeNumber.toLowerCase().includes(term) ||
      route.vehicleNumber.toLowerCase().includes(term) ||
      route.driver.toLowerCase().includes(term);

    return (
      matchesSearch && (statusFilter === "All" || route.status === statusFilter)
    );
  });

  const openAddModal = () => {
    setEditingRoute(null);
    setFormData(emptyForm);
    setError("");
    setShowModal(true);
  };

  const openEditModal = (route) => {
    setEditingRoute(route);
    setFormData({ ...route, stops: route.stops.join(", ") });
    setMenuId(null);
    setError("");
    setShowModal(true);
  };

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const capacity = Number(formData.capacity);
    const assigned = Number(formData.assigned);

    if (capacity <= 0 || assigned < 0 || assigned > capacity) {
      setError("Assigned students cannot exceed vehicle capacity.");
      return;
    }

    const routeData = {
      ...formData,
      id: editingRoute ? editingRoute.id : Date.now(),
      capacity,
      assigned,
      fee: Number(formData.fee),
      stops: formData.stops
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean),
    };

    setRoutes((prev) =>
      editingRoute
        ? prev.map((r) => (r.id === editingRoute.id ? routeData : r))
        : [...prev, routeData],
    );

    setShowModal(false);
    setEditingRoute(null);
    setFormData(emptyForm);
  };

  const deleteRoute = (id) => {
    if (window.confirm("Are you sure you want to delete this route?")) {
      setRoutes((prev) => prev.filter((r) => r.id !== id));
      setMenuId(null);
    }
  };

  return (
    <div className="space-y-6 pb-10">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="text-sm text-slate-400">
            School Services / <span className="text-orange-600">Transport</span>
          </p>
          <h1 className="mt-2 text-2xl font-bold text-slate-800">
            Transport Management
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Manage school vehicles, routes, drivers and student assignments.
          </p>
        </div>

        <button
          onClick={openAddModal}
          className="flex items-center justify-center gap-2 rounded-xl bg-orange-500 px-5 py-3 text-sm font-semibold text-white hover:bg-orange-600"
        >
          <Plus size={18} /> Add New Route
        </button>
      </div>

      {/* Metrics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Total Routes"
          value={metrics.totalRoutes}
          subtitle="Registered routes"
          icon={Route}
          color="orange"
        />
        <StatCard
          title="Assigned Students"
          value={metrics.students}
          subtitle="Students using transport"
          icon={Users}
          color="blue"
        />
        <StatCard
          title="Available Seats"
          value={metrics.available}
          subtitle="Seats in active vehicles"
          icon={Armchair}
          color="green"
        />
        <StatCard
          title="Active Routes"
          value={metrics.active}
          subtitle="Currently operational"
          icon={Bus}
          color="purple"
        />
      </div>

      {/* Capacity */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5">
        <div className="mb-4 flex justify-between gap-3">
          <div>
            <h3 className="font-bold text-slate-800">Transport Capacity</h3>
            <p className="mt-1 text-xs text-slate-400">
              Overall student allocation
            </p>
          </div>
          <span className="text-sm font-semibold text-orange-600">
            {metrics.students} / {metrics.capacity}
          </span>
        </div>

        <div className="h-3 overflow-hidden rounded-full bg-slate-100">
          <div
            className="h-full rounded-full bg-orange-500"
            style={{
              width: `${metrics.capacity ? (metrics.students / metrics.capacity) * 100 : 0}%`,
            }}
          />
        </div>
      </div>

      {/* Table */}
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
        <div className="flex flex-col justify-between gap-4 border-b border-slate-100 p-5 lg:flex-row lg:items-center">
          <div>
            <h3 className="font-bold text-slate-800">Transport Routes</h3>
            <p className="mt-1 text-xs text-slate-400">
              Select a route name to view its complete details.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <div className="relative">
              <Search
                size={17}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search routes..."
                className="w-full rounded-xl border border-slate-200 py-2.5 pl-10 pr-4 text-sm outline-none focus:border-orange-400 sm:w-64"
              />
            </div>

            <div className="relative">
              <Filter
                size={16}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              />
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="w-full appearance-none rounded-xl border border-slate-200 bg-white py-2.5 pl-9 pr-8 text-sm outline-none sm:w-40"
              >
                <option value="All">All Status</option>
                <option value="Active">Active</option>
                <option value="Maintenance">Maintenance</option>
                <option value="Inactive">Inactive</option>
              </select>
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[850px] text-left">
            <thead className="bg-slate-50 text-xs uppercase text-slate-500">
              <tr>
                <th className="px-5 py-4">Route Details</th>
                <th className="px-5 py-4">Vehicle</th>
                <th className="px-5 py-4">Driver</th>
                <th className="px-5 py-4">Students</th>
                <th className="px-5 py-4">Schedule</th>
                <th className="px-5 py-4">Status</th>
                <th className="px-5 py-4 text-right">Actions</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {filteredRoutes.map((route) => (
                <tr key={route.id} className="hover:bg-orange-50/30">
                  <td className="px-5 py-4">
                    <Link
                      to={`/admin/transport/${route.id}`}
                      state={{ route }}
                      className="group"
                    >
                      <p className="text-sm font-semibold text-slate-800 group-hover:text-orange-600">
                        {route.routeName}
                      </p>
                      <p className="mt-1 text-xs text-slate-400">
                        {route.routeNumber}
                      </p>
                    </Link>
                  </td>

                  <td className="px-5 py-4">
                    <p className="text-sm font-medium text-slate-700">
                      {route.vehicleNumber}
                    </p>
                    <p className="mt-1 text-xs text-slate-400">
                      {route.vehicleType}
                    </p>
                  </td>

                  <td className="px-5 py-4">
                    <p className="text-sm font-medium text-slate-700">
                      {route.driver}
                    </p>
                    <p className="mt-1 text-xs text-slate-400">
                      {route.driverPhone}
                    </p>
                  </td>

                  <td className="px-5 py-4">
                    <p className="text-sm font-semibold text-slate-700">
                      {route.assigned} / {route.capacity}
                    </p>
                    <div className="mt-2 h-1.5 w-24 overflow-hidden rounded-full bg-slate-100">
                      <div
                        className="h-full rounded-full bg-orange-500"
                        style={{
                          width: `${(route.assigned / route.capacity) * 100}%`,
                        }}
                      />
                    </div>
                  </td>

                  <td className="px-5 py-4">
                    <p className="text-sm text-slate-700">{route.departure}</p>
                    <p className="mt-1 text-xs text-slate-400">
                      Return: {route.returnTime}
                    </p>
                  </td>

                  <td className="px-5 py-4">
                    <StatusBadge status={route.status} />
                  </td>

                  <td className="px-5 py-4 text-right">
                    <div className="relative inline-flex">
                      <button
                        onClick={() =>
                          setMenuId(menuId === route.id ? null : route.id)
                        }
                        className="rounded-lg p-2 text-slate-400 hover:bg-slate-100"
                      >
                        <MoreVertical size={18} />
                      </button>

                      {menuId === route.id && (
                        <div className="absolute right-0 top-9 z-20 w-40 rounded-xl border border-slate-200 bg-white py-2 text-left shadow-lg">
                          <Link
                            to={`/admin/transport/${route.id}`}
                            state={{ route }}
                            onClick={() => setMenuId(null)}
                            className="flex items-center gap-2 px-4 py-2 text-sm text-slate-600 hover:bg-slate-50"
                          >
                            <Eye size={15} /> View Details
                          </Link>

                          <button
                            onClick={() => openEditModal(route)}
                            className="flex w-full items-center gap-2 px-4 py-2 text-sm text-slate-600 hover:bg-slate-50"
                          >
                            <Pencil size={15} /> Edit Route
                          </button>

                          <button
                            onClick={() => deleteRoute(route.id)}
                            className="flex w-full items-center gap-2 px-4 py-2 text-sm text-red-600 hover:bg-red-50"
                          >
                            <Trash2 size={15} /> Delete
                          </button>
                        </div>
                      )}
                    </div>
                  </td>
                </tr>
              ))}

              {filteredRoutes.length === 0 && (
                <tr>
                  <td
                    colSpan="7"
                    className="py-12 text-center text-sm text-slate-400"
                  >
                    No transport routes found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="border-t border-slate-100 px-5 py-4 text-xs text-slate-400">
          Showing {filteredRoutes.length} of {routes.length} routes
        </div>
      </div>

      {/* Add/Edit Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-slate-900/50 p-4">
          <div className="my-auto max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white">
            <div className="sticky top-0 flex items-center justify-between border-b border-slate-100 bg-white p-5">
              <div>
                <h3 className="font-bold text-slate-800">
                  {editingRoute ? "Edit Transport Route" : "Add New Route"}
                </h3>
                <p className="mt-1 text-xs text-slate-400">
                  Enter route and vehicle information.
                </p>
              </div>
              <button
                onClick={() => setShowModal(false)}
                className="rounded-lg p-2 text-slate-400 hover:bg-slate-100"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5 p-5">
              <div className="grid gap-4 sm:grid-cols-2">
                {[
                  ["routeName", "Route Name"],
                  ["routeNumber", "Route Number"],
                  ["startPoint", "Starting Point"],
                  ["endPoint", "Destination"],
                  ["vehicleNumber", "Vehicle Number"],
                  ["driver", "Driver Name"],
                  ["driverPhone", "Driver Phone"],
                  ["capacity", "Total Capacity"],
                  ["assigned", "Assigned Students"],
                  ["fee", "Monthly Fee (NPR)"],
                  ["departure", "Departure Time"],
                  ["returnTime", "Return Time"],
                  ["stops", "Stops (comma separated)"],
                ].map(([name, label]) => (
                  <div key={name}>
                    <label className="mb-2 block text-sm font-medium text-slate-700">
                      {label}
                    </label>
                    <input
                      name={name}
                      value={formData[name]}
                      onChange={handleChange}
                      type={
                        ["capacity", "assigned", "fee"].includes(name)
                          ? "number"
                          : "text"
                      }
                      min={
                        ["capacity", "assigned", "fee"].includes(name)
                          ? "0"
                          : undefined
                      }
                      required
                      className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-orange-400"
                    />
                  </div>
                ))}

                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-700">
                    Vehicle Type
                  </label>
                  <select
                    name="vehicleType"
                    value={formData.vehicleType}
                    onChange={handleChange}
                    className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm"
                  >
                    <option>School Bus</option>
                    <option>Mini Bus</option>
                    <option>School Van</option>
                  </select>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-700">
                    Status
                  </label>
                  <select
                    name="status"
                    value={formData.status}
                    onChange={handleChange}
                    className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm"
                  >
                    <option>Active</option>
                    <option>Maintenance</option>
                    <option>Inactive</option>
                  </select>
                </div>
              </div>

              {error && (
                <div className="flex items-center gap-2 rounded-xl bg-red-50 p-3 text-sm text-red-600">
                  <AlertCircle size={17} /> {error}
                </div>
              )}

              <div className="flex flex-col-reverse justify-end gap-3 border-t border-slate-100 pt-5 sm:flex-row">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-600"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex items-center justify-center gap-2 rounded-xl bg-orange-500 px-6 py-3 text-sm font-semibold text-white hover:bg-orange-600"
                >
                  <CheckCircle2 size={17} />
                  {editingRoute ? "Save Changes" : "Add Route"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
