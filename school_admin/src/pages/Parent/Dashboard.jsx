import { useNavigate } from "react-router-dom";
import {
  Users,
  GraduationCap,
  ArrowRight,
  UserRound,
  BookOpen,
} from "lucide-react";

const demoChildren = [
  {
    id: "ST-0001",
    name: "Aarav Sharma",
    grade: "Grade 6",
    section: "A",
    roll: 12,
  },
  {
    id: "ST-0002",
    name: "Anisha Sharma",
    grade: "Grade 3",
    section: "B",
    roll: 8,
  },
];

export default function ParentDashboard() {
  const navigate = useNavigate();

  const handleSelectChild = (child) => {
    sessionStorage.setItem("selectedChildId", child.id);
    navigate("/parent/children");
  };

  return (
    <div className="space-y-8">
      {/* Welcome */}
      <section>
        <p className="text-sm font-medium text-amber-600">PARENT PORTAL</p>
        <h1 className="mt-2 text-2xl font-bold text-slate-800">
          Welcome back, Parent!
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          Manage your children's academic information in one place.
        </p>
      </section>

      {/* Summary */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="flex items-center gap-4 rounded-xl border border-slate-200 bg-white p-5">
          <div className="rounded-lg bg-amber-100 p-3 text-amber-600">
            <Users size={24} />
          </div>
          <div>
            <p className="text-sm text-slate-500">Linked Children</p>
            <h2 className="text-2xl font-bold text-slate-800">
              {demoChildren.length}
            </h2>
          </div>
        </div>

        <div className="flex items-center gap-4 rounded-xl border border-slate-200 bg-white p-5">
          <div className="rounded-lg bg-blue-100 p-3 text-blue-600">
            <GraduationCap size={24} />
          </div>
          <div>
            <p className="text-sm text-slate-500">Academic Session</p>
            <h2 className="text-lg font-bold text-slate-800">2083</h2>
          </div>
        </div>
      </section>

      {/* Children */}
      <section>
        <div className="mb-4">
          <h2 className="text-lg font-bold text-slate-800">My Children</h2>
          <p className="text-sm text-slate-500">
            Select a child to view their academic information.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
          {demoChildren.map((child) => (
            <div
              key={child.id}
              className="rounded-xl border border-slate-200 bg-white p-5"
            >
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-amber-100 text-amber-700">
                    <UserRound size={24} />
                  </div>

                  <div>
                    <button
                      onClick={() => handleSelectChild(child)}
                      className="text-left font-semibold text-slate-800 hover:text-amber-600"
                    >
                      {child.name}
                    </button>
                    <p className="text-xs text-slate-500">
                      Student ID: {child.id}
                    </p>
                  </div>
                </div>

                <span className="rounded-full bg-green-50 px-3 py-1 text-xs font-medium text-green-700">
                  Active
                </span>
              </div>

              <div className="my-5 grid grid-cols-3 gap-3 border-y border-slate-100 py-4">
                <div>
                  <p className="text-xs text-slate-400">Class</p>
                  <p className="mt-1 text-sm font-semibold text-slate-700">
                    {child.grade}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-slate-400">Section</p>
                  <p className="mt-1 text-sm font-semibold text-slate-700">
                    {child.section}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-slate-400">Roll No.</p>
                  <p className="mt-1 text-sm font-semibold text-slate-700">
                    {child.roll}
                  </p>
                </div>
              </div>

              <button
                onClick={() => handleSelectChild(child)}
                className="flex w-full items-center justify-between rounded-lg bg-slate-900 px-4 py-3 text-sm font-medium text-white transition hover:bg-slate-800"
              >
                <span className="flex items-center gap-2">
                  <BookOpen size={17} />
                  View Academic Information
                </span>
                <ArrowRight size={17} />
              </button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
