import React, { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  BedDouble,
  Building2,
  UsersRound,
  Search,
  Plus,
  ChevronRight,
  ChevronLeft,
  ArrowUpDown,
  MoreHorizontal,
  X,
} from "lucide-react";

export const hostelRooms = [
  {
    id: 1,
    room: "A-101",
    building: "Boys Hostel",
    floor: "1st Floor",
    beds: 4,
    occupied: 3,
  },
  {
    id: 2,
    room: "A-102",
    building: "Boys Hostel",
    floor: "1st Floor",
    beds: 4,
    occupied: 4,
  },
  {
    id: 3,
    room: "A-103",
    building: "Boys Hostel",
    floor: "1st Floor",
    beds: 4,
    occupied: 2,
  },
  {
    id: 4,
    room: "A-104",
    building: "Boys Hostel",
    floor: "1st Floor",
    beds: 4,
    occupied: 0,
  },
  {
    id: 5,
    room: "B-201",
    building: "Girls Hostel",
    floor: "2nd Floor",
    beds: 3,
    occupied: 3,
  },
  {
    id: 6,
    room: "B-202",
    building: "Girls Hostel",
    floor: "2nd Floor",
    beds: 3,
    occupied: 2,
  },
  {
    id: 7,
    room: "B-203",
    building: "Girls Hostel",
    floor: "2nd Floor",
    beds: 3,
    occupied: 0,
  },
  {
    id: 8,
    room: "C-301",
    building: "Boys Hostel",
    floor: "3rd Floor",
    beds: 4,
    occupied: 1,
  },
  {
    id: 9,
    room: "C-302",
    building: "Boys Hostel",
    floor: "3rd Floor",
    beds: 4,
    occupied: 4,
  },
  {
    id: 10,
    room: "C-303",
    building: "Girls Hostel",
    floor: "3rd Floor",
    beds: 3,
    occupied: 1,
  },
  {
    id: 11,
    room: "D-401",
    building: "Boys Hostel",
    floor: "4th Floor",
    beds: 4,
    occupied: 2,
  },
  {
    id: 12,
    room: "D-402",
    building: "Girls Hostel",
    floor: "4th Floor",
    beds: 3,
    occupied: 1,
  },
];

const getStatus = (room) => {
  if (room.occupied === 0) return "Available";
  if (room.occupied === room.beds) return "Full";
  return "Occupied";
};

function StatusBadge({ status }) {
  const styles = {
    Available: "bg-emerald-50 text-emerald-700",
    Occupied: "bg-amber-50 text-amber-700",
    Full: "bg-rose-50 text-rose-700",
  };

  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium ${styles[status]}`}
    >
      <span className="mr-1.5 h-1.5 w-1.5 rounded-full bg-current" />
      {status}
    </span>
  );
}

export function Hostel() {
  const navigate = useNavigate();

  const [rooms, setRooms] = useState(() => [...hostelRooms]);
  const [search, setSearch] = useState("");
  const [building, setBuilding] = useState("All");
  const [status, setStatus] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);
  const [sortOrder, setSortOrder] = useState("asc");
  const [showAddModal, setShowAddModal] = useState(false);
  const [error, setError] = useState("");

  const [roomForm, setRoomForm] = useState({
    room: "",
    building: "Boys Hostel",
    floor: "1st Floor",
    beds: "4",
  });

  const pageSize = 8;

  const totalBeds = rooms.reduce((sum, room) => sum + room.beds, 0);
  const occupiedBeds = rooms.reduce((sum, room) => sum + room.occupied, 0);
  const availableBeds = totalBeds - occupiedBeds;

  const filteredRooms = useMemo(() => {
    let result = rooms.filter((room) => {
      const matchesSearch =
        room.room.toLowerCase().includes(search.toLowerCase()) ||
        room.building.toLowerCase().includes(search.toLowerCase());

      const matchesBuilding = building === "All" || room.building === building;

      const matchesStatus = status === "All" || getStatus(room) === status;

      return matchesSearch && matchesBuilding && matchesStatus;
    });

    result.sort((a, b) =>
      sortOrder === "asc"
        ? a.room.localeCompare(b.room)
        : b.room.localeCompare(a.room),
    );

    return result;
  }, [rooms, search, building, status, sortOrder]);

  const totalPages = Math.ceil(filteredRooms.length / pageSize);

  const paginatedRooms = filteredRooms.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize,
  );

  const metrics = [
    {
      label: "Total Rooms",
      value: rooms.length,
      description: "Across all hostels",
      icon: Building2,
      iconBg: "bg-orange-50",
      iconColor: "text-orange-600",
    },
    {
      label: "Occupied Beds",
      value: occupiedBeds,
      description: `${Math.round((occupiedBeds / totalBeds) * 100)}% occupancy rate`,
      icon: UsersRound,
      iconBg: "bg-blue-50",
      iconColor: "text-blue-600",
    },
    {
      label: "Available Beds",
      value: availableBeds,
      description: "Ready for allocation",
      icon: BedDouble,
      iconBg: "bg-emerald-50",
      iconColor: "text-emerald-600",
    },
  ];

  const handleAddRoom = (e) => {
    e.preventDefault();

    const roomNumber = roomForm.room.trim().toUpperCase();
    const beds = Number(roomForm.beds);

    if (!roomNumber) {
      setError("Please enter a room number.");
      return;
    }

    if (
      rooms.some((room) => room.room.toLowerCase() === roomNumber.toLowerCase())
    ) {
      setError("This room number already exists.");
      return;
    }

    if (!Number.isInteger(beds) || beds < 1 || beds > 20) {
      setError("Bed capacity must be between 1 and 20.");
      return;
    }

    const newRoom = {
      id: Math.max(0, ...rooms.map((room) => room.id)) + 1,
      room: roomNumber,
      building: roomForm.building,
      floor: roomForm.floor,
      beds,
      occupied: 0,
    };

    hostelRooms.push(newRoom);
    setRooms((previous) => [...previous, newRoom]);

    setSearch("");
    setBuilding("All");
    setStatus("All");
    setSortOrder("asc");
    setCurrentPage(1);

    setRoomForm({
      room: "",
      building: "Boys Hostel",
      floor: "1st Floor",
      beds: "4",
    });

    setError("");
    setShowAddModal(false);
  };

  const closeModal = () => {
    setShowAddModal(false);
    setError("");
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-xl font-semibold text-gray-900">
            Hostel Management
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            Manage hostel rooms, bed availability and student accommodation.
          </p>
        </div>

        <button
          onClick={() => setShowAddModal(true)}
          className="inline-flex items-center gap-2 rounded-lg bg-orange-700 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-orange-800"
        >
          <Plus size={16} />
          Add Room
        </button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {metrics.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.label}
              className="rounded-xl border border-gray-200 bg-white p-5"
            >
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-gray-500 ">
                  {item.label}
                </p>

                <div
                  className={`flex h-10 w-10 items-center justify-center rounded-lg ${item.iconBg}`}
                >
                  <Icon size={19} className={item.iconColor} />
                </div>
              </div>

              <p className="mt-3 text-2xl font-semibold text-gray-900">
                {item.value}
              </p>

              <p className="mt-1 text-xs text-gray-500">{item.description}</p>
            </div>
          );
        })}
      </div>

      {/* Rooms Table */}
      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-200 px-5 py-4">
          <div>
            <h2 className="text-base font-semibold text-gray-900">
              Hostel Rooms
            </h2>
            <p className="mt-1 text-xs text-gray-500">
              View and manage all hostel room allocations.
            </p>
          </div>

          <button className="rounded-lg border border-gray-200 p-2 text-gray-500 hover:bg-gray-50">
            <MoreHorizontal size={18} />
          </button>
        </div>

        {/* Search and Filters */}
        <div className="flex flex-col gap-3 border-b border-gray-200 p-4 sm:flex-row">
          <div className="relative flex-1">
            <Search
              size={17}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            />
            <input
              type="text"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setCurrentPage(1);
              }}
              placeholder="Search room or hostel..."
              className="w-full rounded-lg border border-gray-200 py-2.5 pl-9 pr-3 text-sm outline-none focus:border-gray-400"
            />
          </div>

          <select
            value={building}
            onChange={(e) => {
              setBuilding(e.target.value);
              setCurrentPage(1);
            }}
            className="rounded-lg border border-gray-200 bg-white px-3 py-2.5 text-sm text-gray-600 outline-none"
          >
            <option value="All">All Hostels</option>
            <option value="Boys Hostel">Boys Hostel</option>
            <option value="Girls Hostel">Girls Hostel</option>
          </select>

          <select
            value={status}
            onChange={(e) => {
              setStatus(e.target.value);
              setCurrentPage(1);
            }}
            className="rounded-lg border border-gray-200 bg-white px-3 py-2.5 text-sm text-gray-600 outline-none"
          >
            <option value="All">All Status</option>
            <option value="Available">Available</option>
            <option value="Occupied">Occupied</option>
            <option value="Full">Full</option>
          </select>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full whitespace-nowrap text-left text-sm">
            <thead className="bg-gray-50 text-xs font-medium uppercase tracking-wide text-gray-500">
              <tr>
                <th className="px-5 py-3.5">
                  <button
                    onClick={() =>
                      setSortOrder((prev) => (prev === "asc" ? "desc" : "asc"))
                    }
                    className="flex items-center gap-2"
                  >
                    Room
                    <ArrowUpDown size={13} />
                  </button>
                </th>
                <th className="px-5 py-3.5">Hostel</th>
                <th className="px-5 py-3.5">Floor</th>
                <th className="px-5 py-3.5">Total Beds</th>
                <th className="px-5 py-3.5">Occupied</th>
                <th className="px-5 py-3.5">Available</th>
                <th className="px-5 py-3.5">Status</th>
                <th className="px-5 py-3.5"></th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">
              {paginatedRooms.map((room) => (
                <tr
                  key={room.id}
                  onClick={() => navigate(`/admin/hostel/${room.id}`)}
                  className="cursor-pointer transition-colors hover:bg-gray-50"
                >
                  <td className="px-5 py-4 font-semibold text-gray-900 hover:font-bold hover:text-red-600">
                    {room.room}
                  </td>
                  <td className="px-5 py-4 text-gray-600">{room.building}</td>
                  <td className="px-5 py-4 text-gray-600">{room.floor}</td>
                  <td className="px-5 py-4 text-gray-700">{room.beds}</td>
                  <td className="px-5 py-4 text-gray-700">{room.occupied}</td>
                  <td className="px-5 py-4 text-gray-700">
                    {room.beds - room.occupied}
                  </td>
                  <td className="px-5 py-4">
                    <StatusBadge status={getStatus(room)} />
                  </td>
                  <td className="px-5 py-4 text-gray-400">
                    <ChevronRight size={17} />
                  </td>
                </tr>
              ))}

              {paginatedRooms.length === 0 && (
                <tr>
                  <td colSpan="8" className="px-5 py-12 text-center">
                    <BedDouble
                      size={30}
                      className="mx-auto mb-3 text-gray-300"
                    />
                    <p className="font-medium text-gray-700">No rooms found</p>
                    <p className="mt-1 text-sm text-gray-400">
                      Try changing your search or filters.
                    </p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-gray-200 px-5 py-4">
          <p className="text-sm text-gray-500">
            Showing{" "}
            {filteredRooms.length === 0 ? 0 : (currentPage - 1) * pageSize + 1}{" "}
            to {Math.min(currentPage * pageSize, filteredRooms.length)} of{" "}
            {filteredRooms.length} rooms
          </p>

          <div className="flex items-center gap-2">
            <button
              disabled={currentPage === 1}
              onClick={() => setCurrentPage((page) => page - 1)}
              className="rounded-lg border border-gray-200 p-2 text-gray-600 hover:bg-gray-50 disabled:opacity-40"
            >
              <ChevronLeft size={17} />
            </button>

            <span className="px-2 text-sm text-gray-600">
              Page {totalPages === 0 ? 0 : currentPage} of {totalPages}
            </span>

            <button
              disabled={currentPage >= totalPages}
              onClick={() => setCurrentPage((page) => page + 1)}
              className="rounded-lg border border-gray-200 p-2 text-gray-600 hover:bg-gray-50 disabled:opacity-40"
            >
              <ChevronRight size={17} />
            </button>
          </div>
        </div>
      </div>

      {/* Add Room Modal */}
      {showAddModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
          onClick={closeModal}
        >
          <div
            className="w-full max-w-lg rounded-xl bg-white shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between border-b border-gray-200 px-6 py-4">
              <div>
                <h2 className="text-lg font-semibold text-gray-900">
                  Add Hostel Room
                </h2>
                <p className="mt-1 text-sm text-gray-500">
                  Enter the details to create a new hostel room.
                </p>
              </div>

              <button
                type="button"
                onClick={closeModal}
                className="rounded-lg p-2 text-gray-400 hover:bg-gray-100 hover:text-gray-700"
              >
                <X size={19} />
              </button>
            </div>

            {/* Modal Form */}
            <form onSubmit={handleAddRoom} className="space-y-5 p-6">
              <div>
                <label className="mb-1.5 block text-sm font-medium text-gray-700">
                  Room Number <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  autoFocus
                  placeholder="e.g. A-105"
                  value={roomForm.room}
                  onChange={(e) => {
                    setRoomForm({ ...roomForm, room: e.target.value });
                    setError("");
                  }}
                  className="w-full rounded-lg border border-gray-200 px-3 py-2.5 text-sm outline-none focus:border-gray-400"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-medium text-gray-700">
                  Hostel Building <span className="text-red-500">*</span>
                </label>
                <select
                  value={roomForm.building}
                  onChange={(e) =>
                    setRoomForm({ ...roomForm, building: e.target.value })
                  }
                  className="w-full rounded-lg border border-gray-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-gray-400"
                >
                  <option value="Boys Hostel">Boys Hostel</option>
                  <option value="Girls Hostel">Girls Hostel</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-gray-700">
                    Floor
                  </label>
                  <select
                    value={roomForm.floor}
                    onChange={(e) =>
                      setRoomForm({ ...roomForm, floor: e.target.value })
                    }
                    className="w-full rounded-lg border border-gray-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-gray-400"
                  >
                    <option>Ground Floor</option>
                    <option>1st Floor</option>
                    <option>2nd Floor</option>
                    <option>3rd Floor</option>
                    <option>4th Floor</option>
                    <option>5th Floor</option>
                  </select>
                </div>

                <div>
                  <label className="mb-1.5 block text-sm font-medium text-gray-700">
                    Total Beds
                  </label>
                  <input
                    type="number"
                    min="1"
                    max="20"
                    required
                    value={roomForm.beds}
                    onChange={(e) =>
                      setRoomForm({ ...roomForm, beds: e.target.value })
                    }
                    className="w-full rounded-lg border border-gray-200 px-3 py-2.5 text-sm outline-none focus:border-gray-400"
                  />
                </div>
              </div>

              {error && (
                <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-600">
                  {error}
                </p>
              )}

              <div className="rounded-lg bg-gray-50 p-3">
                <p className="text-xs text-gray-600">
                  <BedDouble size={15} className="mr-2 inline-block" />
                  The new room will initially have all beds available.
                </p>
              </div>

              {/* Footer */}
              <div className="flex justify-end gap-3 border-t border-gray-100 pt-4">
                <button
                  type="button"
                  onClick={closeModal}
                  className="rounded-lg border border-gray-200 px-4 py-2.5 text-sm font-medium text-gray-600 hover:bg-gray-50"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="rounded-lg bg-gray-900 px-5 py-2.5 text-sm font-medium text-white hover:bg-gray-800"
                >
                  Add Room
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
