import {useOutletContext} from 'react-router-dom'
import {
  UserRound,
  Mail,
  CalendarDays,
  GraduationCap,
  Users,
  Hash,
  Phone,
  MapPin,
  ShieldCheck,
  BookOpen,
  AlertCircle,
} from "lucide-react";

export default function StudentProfile({ db }) {
  const {selectedChildId}=useOutletContext();
  // Temporary student selection until login is connected
  const student = db?.students?.find(
    (item) => item.id === selectedChildId
  );

  const formatDate = (date) => {
    if (!date) return "Not available";

    return new Date(`${date}T00:00:00`).toLocaleDateString(
      "en-GB",
      {
        day: "numeric",
        month: "long",
        year: "numeric",
      }
    );
  };

  if (!student) {
    return (
      <div className="rounded-xl border border-slate-200 bg-white p-8 text-center">
        <AlertCircle
          className="mx-auto mb-3 text-slate-400"
          size={32}
        />
        <h2 className="font-semibold text-slate-800">
          Student not found
        </h2>
        <p className="mt-1 text-sm text-slate-500">
          Unable to load student information.
        </p>
      </div>
    );
  }

  const personalInfo = [
    {
      label: "Full Name",
      value: student.name,
      icon: UserRound,
    },
    {
      label: "Student ID",
      value: student.id,
      icon: Hash,
    },
    {
      label: "Date of Birth",
      value: formatDate(student.dob),
      icon: CalendarDays,
    },
    {
      label: "Email Address",
      value: student.email || "Not available",
      icon: Mail,
    },
    {
      label: "Admission Date",
      value: formatDate(student.joined),
      icon: CalendarDays,
    },
    {
      label: "Guardian",
      value: student.guardian || "Not available",
      icon: Users,
    },
  ];

  const academicInfo = [
    {
      label: "Class",
      value: student.grade,
      icon: GraduationCap,
    },
    {
      label: "Section",
      value: student.section,
      icon: BookOpen,
    },
    {
      label: "Roll Number",
      value: student.roll,
      icon: Hash,
    },
  ];

  return (
    <div className="space-y-6">
      {/* Page heading */}
      <div>
        <p className="text-sm text-slate-500">
          Student Portal / Personal
        </p>

        <h1 className="mt-1 text-2xl font-bold text-slate-800">
          My Profile
        </h1>

        <p className="mt-1 text-sm text-slate-500">
          View your personal and academic information.
        </p>
      </div>

      {/* Profile header */}
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
        <div className="h-28 bg-amber-700" />

        <div className="px-6 pb-6">
          <div className="-mt-12 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="flex items-end gap-4">
              <div className="flex h-24 w-24 items-center justify-center rounded-xl border-4 border-white bg-blue-100 text-3xl font-bold text-blue-700 shadow-sm">
                {student.name?.charAt(0)?.toUpperCase() || "S"}
              </div>

              <div className="pb-1">
                <h2 className="text-xl font-bold text-slate-800">
                  {student.name}
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                  Student ID: {student.id}
                </p>
              </div>
            </div>

            <span
              className={`mb-1 inline-flex w-fit items-center gap-1 rounded-full px-3 py-1 text-xs font-medium ${
                student.status === "Active"
                  ? "bg-emerald-50 text-emerald-700"
                  : "bg-red-50 text-red-700"
              }`}
            >
              <ShieldCheck size={14} />
              {student.status || "Status unavailable"}
            </span>
          </div>
        </div>
      </div>

      {/* Personal information */}
      <div className="rounded-xl border border-slate-200 bg-white">
        <div className="border-b border-slate-200 p-5">
          <h2 className="font-semibold text-slate-800">
            Personal Information
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            Your registered personal details.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 p-5 sm:grid-cols-2 lg:grid-cols-3">
          {personalInfo.map((item) => {
            const Icon = item.icon;

            return (
              <div key={item.label}>
                <div className="flex items-center gap-2 text-sm text-slate-500">
                  <Icon size={16} />
                  {item.label}
                </div>

                <p className="mt-2 break-words font-medium text-slate-800">
                  {item.value}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Academic information */}
      <div className="rounded-xl border border-slate-200 bg-white">
        <div className="border-b border-slate-200 p-5">
          <h2 className="font-semibold text-slate-800">
            Academic Information
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            Your current academic placement.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 p-5 sm:grid-cols-3">
          {academicInfo.map((item) => {
            const Icon = item.icon;

            return (
              <div key={item.label}>
                <div className="flex items-center gap-2 text-sm text-slate-500">
                  <Icon size={16} />
                  {item.label}
                </div>

                <p className="mt-2 font-semibold text-slate-800">
                  {item.value ?? "Not available"}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Guardian information */}
      <div className="rounded-xl border border-slate-200 bg-white p-5">
        <div className="flex items-center gap-2">
          <Users size={19} className="text-blue-600" />

          <h2 className="font-semibold text-slate-800">
            Guardian Information
          </h2>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <p className="text-sm text-slate-500">
              Guardian Name
            </p>

            <p className="mt-2 font-medium text-slate-800">
              {student.guardian || "Not available"}
            </p>
          </div>

          <div>
            <p className="text-sm text-slate-500">
              Contact Information
            </p>

            <p className="mt-2 flex items-center gap-2 font-medium text-slate-800">
              <Phone size={16} className="text-slate-400" />
              {student.guardianPhone || "Not available"}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
