import { NavLink } from "react-router-dom";
//icon imports
import {
  LayoutDashboard,
  UserRound,
  CalendarCheck,
  CalendarDays,
  BookOpen,
  GraduationCap,
  Wallet,
  Bell,
  ChevronLeft,
  ChevronRight,
  X,
} from "lucide-react";

const navigation = [
  {
    title: "Main",
    items: [{ name: "Dashboard", path: "/student", icon: LayoutDashboard }],
  },
  {
    title: "Academics",
    items: [
      { name: "My Profile", path: "/student/profile", icon: UserRound },
      { name: "Attendance", path: "/student/attendance", icon: CalendarCheck },
      { name: "Class Routine", path: "/student/routine", icon: CalendarDays },
      { name: "Homework", path: "/student/homework", icon: BookOpen },
      { name: "Results", path: "/student/results", icon: GraduationCap },
    ],
  },
  {
    title: "Finance",
    items: [{ name: "Fees", path: "/student/fees", icon: Wallet }],
  },
  {
    title: "General",
    items: [{ name: "Notices", path: "/student/notices", icon: Bell }],
  },
];

export default function Sidebar({
  collapsed,
  setCollapsed,
  mobileOpen,
  setMobileOpen,
}) {
  return (
    <>
      {/* Mobile overlay */}
      {mobileOpen && (
        <div
          onClick={() => setMobileOpen(false)}
          className="fixed inset-0 z-40 bg-black/40 lg:hidden"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex flex-col bg-slate-950 text-slate-300 transition-all duration-300
          ${collapsed ? "w-20" : "w-64"}
          ${mobileOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}
        `}
      >
        {/* Branding */}
        <div className="flex h-20 items-center justify-between border-b border-white/10 px-5">
          {!collapsed && (
            <div>
              <h2 className="text-lg font-bold text-white">School Portal</h2>
              <p className="text-xs text-slate-400">Student Dashboard</p>
            </div>
          )}

          <button
            onClick={() => setCollapsed(!collapsed)}
            className="hidden rounded-lg p-2 hover:bg-white/10 lg:block"
          >
            {collapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
          </button>

          <button onClick={() => setMobileOpen(false)} className="lg:hidden">
            <X size={20} />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 space-y-6 overflow-y-auto px-3 py-6">
          {navigation.map((group) => (
            <div key={group.title}>
              {!collapsed && (
                <p className="mb-3 px-3 text-xs font-semibold uppercase tracking-wider text-slate-500">
                  {group.title}
                </p>
              )}

              <div className="space-y-1">
                {group.items.map((item) => {
                  const Icon = item.icon;

                  return (
                    <NavLink
                      key={item.path}
                      to={item.path}
                      end={item.path === "/student"}
                      onClick={() => setMobileOpen(false)}
                      title={collapsed ? item.name : ""}
                      className={({ isActive }) =>
                        `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                          isActive
                            ? "bg-blue-600 text-white"
                            : "text-slate-400 hover:bg-white/10 hover:text-white"
                        }`
                      }
                    >
                      <Icon size={19} />
                      {!collapsed && <span>{item.name}</span>}
                    </NavLink>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>

        {/* Student information */}
        <div className="border-t border-white/10 p-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-600 font-semibold text-white">
              SM
            </div>

            {!collapsed && (
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-white">
                  Student Name
                </p>
                <p className="text-xs text-slate-400">Grade 10 - Section A</p>
              </div>
            )}
          </div>
        </div>
      </aside>
    </>
  );
}
