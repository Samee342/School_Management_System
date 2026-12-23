import React, { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  BedDouble,
  Building2,
  UsersRound,
  UserRound,
  Phone,
  DoorOpen,
  Plus,
  X,
} from "lucide-react";
import { hostelRooms } from "./Hostel";

const roomStudents = {
  1: [
    {
      id: "STU-1001",
      name: "Aarav Sharma",
      grade: "Grade 10",
      section: "A",
      phone: "9801234567",
      feeStatus: "Paid",
    },
    {
      id: "STU-1002",
      name: "Sujan Thapa",
      grade: "Grade 9",
      section: "B",
      phone: "9801234568",
      feeStatus: "Not Paid",
    },
    {
      id: "STU-1003",
      name: "Niraj Karki",
      grade: "Grade 10",
      section: "A",
      phone: "9801234569",
      feeStatus: "Paid",
    },
  ],
  2: [
    {
      id: "STU-1004",
      name: "Rohan KC",
      grade: "Grade 8",
      section: "A",
      phone: "9801234570",
      feeStatus: "Paid",
    },
    {
      id: "STU-1005",
      name: "Bibek Adhikari",
      grade: "Grade 9",
      section: "A",
      phone: "9801234571",
      feeStatus: "Not Paid",
    },
    {
      id: "STU-1006",
      name: "Sagar Bhandari",
      grade: "Grade 10",
      section: "B",
      phone: "9801234572",
      feeStatus: "Paid",
    },
    {
      id: "STU-1007",
      name: "Prabin Oli",
      grade: "Grade 8",
      section: "B",
      phone: "9801234573",
      feeStatus: "Paid",
    },
  ],
  3: [
    {
      id: "STU-1008",
      name: "Anish Gautam",
      grade: "Grade 9",
      section: "A",
      phone: "9801234574",
      feeStatus: "Paid",
    },
    {
      id: "STU-1009",
      name: "Ritesh Shah",
      grade: "Grade 10",
      section: "B",
      phone: "9801234575",
      feeStatus: "Not Paid",
    },
  ],
  5: [
    {
      id: "STU-1010",
      name: "Aayusha KC",
      grade: "Grade 10",
      section: "A",
      phone: "9801234576",
      feeStatus: "Paid",
    },
    {
      id: "STU-1011",
      name: "Prakriti Sharma",
      grade: "Grade 9",
      section: "B",
      phone: "9801234577",
      feeStatus: "Paid",
    },
    {
      id: "STU-1012",
      name: "Sanjana Rai",
      grade: "Grade 8",
      section: "A",
      phone: "9801234578",
      feeStatus: "Not Paid",
    },
  ],
  6: [
    {
      id: "STU-1013",
      name: "Anusha Thapa",
      grade: "Grade 9",
      section: "A",
      phone: "9801234579",
      feeStatus: "Paid",
    },
    {
      id: "STU-1014",
      name: "Srijana Oli",
      grade: "Grade 10",
      section: "B",
      phone: "9801234580",
      feeStatus: "Not Paid",
    },
  ],
  8: [
    {
      id: "STU-1015",
      name: "Kiran Bista",
      grade: "Grade 8",
      section: "A",
      phone: "9801234581",
      feeStatus: "Paid",
    },
  ],
  9: [
    {
      id: "STU-1016",
      name: "Dipesh Rana",
      grade: "Grade 10",
      section: "A",
      phone: "9801234582",
      feeStatus: "Paid",
    },
    {
      id: "STU-1017",
      name: "Roshan Magar",
      grade: "Grade 9",
      section: "B",
      phone: "9801234583",
      feeStatus: "Not Paid",
    },
    {
      id: "STU-1018",
      name: "Amit Bohara",
      grade: "Grade 8",
      section: "A",
      phone: "9801234584",
      feeStatus: "Paid",
    },
    {
      id: "STU-1019",
      name: "Suman BK",
      grade: "Grade 10",
      section: "B",
      phone: "9801234585",
      feeStatus: "Paid",
    },
  ],
  10: [
    {
      id: "STU-1020",
      name: "Nisha Karki",
      grade: "Grade 9",
      section: "A",
      phone: "9801234586",
      feeStatus: "Paid",
    },
  ],
  11: [
    {
      id: "STU-1021",
      name: "Sanjay Bista",
      grade: "Grade 9",
      section: "B",
      phone: "9801234587",
      feeStatus: "Not Paid",
    },
    {
      id: "STU-1022",
      name: "Prakash Rana",
      grade: "Grade 10",
      section: "A",
      phone: "9801234588",
      feeStatus: "Paid",
    },
  ],
  12: [
    {
      id: "STU-1023",
      name: "Maya Thapa",
      grade: "Grade 8",
      section: "A",
      phone: "9801234589",
      feeStatus: "Paid",
    },
  ],
};

const getStatus = (room) => {
  if (room.occupied === 0) return "Available";
  if (room.occupied >= room.beds) return "Full";
  return "Occupied";
};

function InfoCard({ label, value, icon: Icon }) {
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-5">
      <div className="flex items-center justify-between">
        <p className="text-sm text-gray-500">{label}</p>
        <Icon size={19} className="text-gray-400" />
      </div>
      <p className="mt-3 text-2xl font-semibold text-gray-900">{value}</p>
    </div>
  );
}

export default function RoomDetails() {
  const navigate = useNavigate();
  const { roomId } = useParams();

  const room = hostelRooms.find((item) => String(item.id) === String(roomId));

  const [students, setStudents] = useState(() => [
    ...(roomStudents[roomId] || []),
  ]);
  const [showAddModal, setShowAddModal] = useState(false);

  const [formData, setFormData] = useState({
    id: "",
    name: "",
    grade: "",
    section: "",
    phone: "",
    feeStatus: "Paid",
  });

  if (!room) {
    return (
      <div className="rounded-xl border border-gray-200 bg-white p-8 text-center">
        <DoorOpen size={32} className="mx-auto mb-3 text-gray-400" />
        <h2 className="font-semibold text-gray-900">Room not found</h2>
        <button
          onClick={() => navigate("/admin/hostel")}
          className="mt-4 text-sm font-medium text-gray-700 underline"
        >
          Back to Hostel
        </button>
      </div>
    );
  }

  const availableBeds = room.beds - room.occupied;
  const status = getStatus(room);

  const handleAddStudent = (e) => {
    e.preventDefault();

    if (room.occupied >= room.beds) return;

    const newStudent = {
      ...formData,
      id: formData.id.trim(),
      name: formData.name.trim(),
    };

    setStudents((previous) => [...previous, newStudent]);

    roomStudents[room.id] = [...students, newStudent];
    room.occupied += 1;

    setFormData({
      id: "",
      name: "",
      grade: "",
      section: "",
      phone: "",
      feeStatus: "Paid",
    });

    setShowAddModal(false);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <button
          onClick={() => navigate("/admin/hostel")}
          className="mb-4 flex items-center gap-2 text-sm text-gray-500 transition hover:text-gray-900"
        >
          <ArrowLeft size={17} />
          Back to Hostel
        </button>

        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h1 className="text-xl font-semibold text-gray-900">
              Room {room.room}
            </h1>
            <p className="mt-1 text-sm text-gray-500">
              {room.building} / {room.floor}
            </p>
          </div>

          <span
            className={`rounded-full px-3 py-1.5 text-xs font-medium ${
              status === "Full"
                ? "bg-rose-50 text-rose-700"
                : status === "Available"
                  ? "bg-emerald-50 text-emerald-700"
                  : "bg-amber-50 text-amber-700"
            }`}
          >
            {status}
          </span>
        </div>
      </div>

      {/* Metrics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
        <InfoCard label="Total Beds" value={room.beds} icon={BedDouble} />
        <InfoCard
          label="Occupied Beds"
          value={room.occupied}
          icon={UsersRound}
        />
        <InfoCard
          label="Available Beds"
          value={availableBeds}
          icon={Building2}
        />
      </div>

      {/* Room Information */}
      <div className="rounded-xl border border-gray-200 bg-white">
        <div className="border-b border-gray-200 px-5 py-4">
          <h2 className="font-semibold text-gray-900">Room Information</h2>
          <p className="mt-1 text-xs text-gray-500">
            General details about this hostel room.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 p-5 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="text-xs text-gray-500">Room Number</p>
            <p className="mt-1.5 font-medium text-gray-900">{room.room}</p>
          </div>

          <div>
            <p className="text-xs text-gray-500">Hostel Building</p>
            <p className="mt-1.5 font-medium text-gray-900">{room.building}</p>
          </div>

          <div>
            <p className="text-xs text-gray-500">Floor</p>
            <p className="mt-1.5 font-medium text-gray-900">{room.floor}</p>
          </div>

          <div>
            <p className="text-xs text-gray-500">Bed Capacity</p>
            <p className="mt-1.5 font-medium text-gray-900">
              {room.occupied} / {room.beds} beds
            </p>
          </div>
        </div>
      </div>

      {/* Bed Availability */}
      <div className="rounded-xl border border-gray-200 bg-white p-5">
        <h2 className="font-semibold text-gray-900">Bed Availability</h2>
        <p className="mt-1 text-xs text-gray-500">
          Current room occupancy overview.
        </p>

        <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {Array.from({ length: room.beds }, (_, index) => {
            const occupied = index < room.occupied;

            return (
              <div
                key={index}
                className={`rounded-lg border p-4 ${
                  occupied
                    ? "border-amber-200 bg-amber-50"
                    : "border-emerald-200 bg-emerald-50"
                }`}
              >
                <BedDouble
                  size={22}
                  className={occupied ? "text-amber-600" : "text-emerald-600"}
                />
                <p className="mt-3 text-sm font-semibold text-gray-900">
                  Bed {index + 1}
                </p>
                <p
                  className={`mt-1 text-xs ${
                    occupied ? "text-amber-700" : "text-emerald-700"
                  }`}
                >
                  {occupied ? "Occupied" : "Available"}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Assigned Students */}
      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-200 px-5 py-4">
          <div>
            <h2 className="font-semibold text-gray-900">Assigned Students</h2>
            <p className="mt-1 text-xs text-gray-500">
              Students currently staying in this room.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <span className="rounded-full bg-gray-100 px-3 py-1 text-xs font-medium text-gray-600">
              {students.length} Students
            </span>

            {availableBeds > 0 && (
              <button
                onClick={() => setShowAddModal(true)}
                className="flex items-center gap-2 rounded-lg bg-orange-700 px-4 py-2 text-sm font-medium text-white transition hover:bg-orange-800"
              >
                <Plus size={16} />
                Add Student
              </button>
            )}
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full whitespace-nowrap text-left text-sm">
            <thead className="bg-gray-50 text-xs font-medium uppercase tracking-wide text-gray-500">
              <tr>
                <th className="px-5 py-3.5">Student</th>
                <th className="px-5 py-3.5">Student ID</th>
                <th className="px-5 py-3.5">Class</th>
                <th className="px-5 py-3.5">Section</th>
                <th className="px-5 py-3.5">Contact</th>
                <th className="px-5 py-3.5">Fee Status</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">
              {students.map((student) => (
                <tr key={student.id} className="hover:bg-gray-50">
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gray-100 text-gray-600">
                        <UserRound size={17} />
                      </div>
                      <span className="font-medium text-gray-900">
                        {student.name}
                      </span>
                    </div>
                  </td>

                  <td className="px-5 py-4 text-gray-600">{student.id}</td>
                  <td className="px-5 py-4 text-gray-600">{student.grade}</td>
                  <td className="px-5 py-4 text-gray-600">{student.section}</td>

                  <td className="px-5 py-4 text-gray-600">
                    <span className="flex items-center gap-2">
                      <Phone size={14} className="text-gray-400" />
                      {student.phone}
                    </span>
                  </td>

                  <td className="px-5 py-4">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-medium ${
                        student.feeStatus === "Paid"
                          ? "bg-emerald-50 text-emerald-700"
                          : "bg-rose-50 text-rose-700"
                      }`}
                    >
                      {student.feeStatus || "Not Paid"}
                    </span>
                  </td>
                </tr>
              ))}

              {students.length === 0 && (
                <tr>
                  <td
                    colSpan="6"
                    className="px-5 py-10 text-center text-gray-500"
                  >
                    No students are currently assigned to this room.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Student Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="w-full max-w-lg overflow-hidden rounded-xl bg-white shadow-xl">
            <div className="flex items-center justify-between border-b border-gray-200 px-5 py-4">
              <div>
                <h2 className="font-semibold text-gray-900">Add Student</h2>
                <p className="mt-1 text-xs text-gray-500">
                  Assign a student to Room {room.room}.
                </p>
              </div>

              <button
                onClick={() => setShowAddModal(false)}
                className="rounded-lg p-2 text-gray-400 transition hover:bg-gray-100 hover:text-gray-700"
              >
                <X size={19} />
              </button>
            </div>

            <form onSubmit={handleAddStudent} className="space-y-4 p-5">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-gray-700">
                    Student Name
                  </label>
                  <input
                    required
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    placeholder="Enter student name"
                    className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none focus:border-gray-500"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-sm font-medium text-gray-700">
                    Student ID
                  </label>
                  <input
                    required
                    value={formData.id}
                    onChange={(e) =>
                      setFormData({ ...formData, id: e.target.value })
                    }
                    placeholder="e.g. STU-1024"
                    className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none focus:border-gray-500"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-sm font-medium text-gray-700">
                    Class
                  </label>
                  <input
                    required
                    value={formData.grade}
                    onChange={(e) =>
                      setFormData({ ...formData, grade: e.target.value })
                    }
                    placeholder="e.g. Grade 10"
                    className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none focus:border-gray-500"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-sm font-medium text-gray-700">
                    Section
                  </label>
                  <input
                    required
                    value={formData.section}
                    onChange={(e) =>
                      setFormData({ ...formData, section: e.target.value })
                    }
                    placeholder="e.g. A"
                    className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none focus:border-gray-500"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-sm font-medium text-gray-700">
                    Contact Number
                  </label>
                  <input
                    required
                    type="tel"
                    value={formData.phone}
                    onChange={(e) =>
                      setFormData({ ...formData, phone: e.target.value })
                    }
                    placeholder="Enter contact number"
                    className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none focus:border-gray-500"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-sm font-medium text-gray-700">
                    Hostel Fee Status
                  </label>
                  <select
                    value={formData.feeStatus}
                    onChange={(e) =>
                      setFormData({ ...formData, feeStatus: e.target.value })
                    }
                    className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-gray-500"
                  >
                    <option value="Paid">Paid</option>
                    <option value="Not Paid">Not Paid</option>
                  </select>
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-gray-100 pt-4">
                <p className="text-xs text-gray-500">
                  {availableBeds} bed(s) available in this room.
                </p>

                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setShowAddModal(false)}
                    className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
                  >
                    Cancel
                  </button>

                  <button
                    type="submit"
                    className="rounded-lg bg-gray-900 px-4 py-2 text-sm font-medium text-white hover:bg-gray-700"
                  >
                    Add Student
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
