import {
  LayoutDashboard,
  Users,
  CalendarCheck,
  CalendarDays,
  BookOpen,
  ClipboardList,
  Wallet,
  UserRound,
  X,
  ChevronLeft,
  ChevronRight,
  GraduationCap,
  Megaphone,
} from "lucide-react";
import { NavLink } from "react-router-dom";

const navigation = [
  {
    title: "MAIN",
    items: [
      { name: "Dashboard", path: "/parent/dashboard", icon: LayoutDashboard },
      { name: "My Children", path: "/parent/children", icon: Users },
    ],
  },
  {
    title: "ACADEMICS",
    items: [
      { name: "Attendance", path: "/parent/attendance", icon: CalendarCheck },
      { name: "Timetable", path: "/parent/timetable", icon: CalendarDays },
      { name: "Homework", path: "/parent/homework", icon: BookOpen },
      { name: "Results", path: "/parent/results", icon: ClipboardList },
    ],
  },
  {
    title: "ACCOUNT",
    items: [{ name: "Fees", path: "/parent/fees", icon: Wallet }],
  },
  {
    title: "COMMUNICATION",
    items: [
      {
        name: "Notices & Announcements",
        path: "/parent/notices",
        icon: Megaphone,
      },
    ],
  },
  {
    title: "PERSONAL",
    items: [{ name: "My Profile", path: "/parent/profile", icon: UserRound }],
  },
];

export default function ParentSidebar({
  collapsed,
  setCollapsed,
  mobileOpen,
  setMobileOpen,
}) {
  return (
    <>
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex flex-col bg-slate-950 text-slate-300 transition-all duration-300
        ${collapsed ? "w-20" : "w-64"}
        ${mobileOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}`}
      >
        {/* Brand */}
        <div className="flex h-16 items-center justify-between border-b border-white/10 px-5">
          <div className="flex items-center gap-3 overflow-hidden">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-amber-500 text-slate-950">
              <GraduationCap size={21} />
            </div>

            {!collapsed && (
              <div className="whitespace-nowrap">
                <h1 className="text-sm font-bold text-white">EduManage</h1>
                <p className="text-[10px] uppercase tracking-wider text-slate-400">
                  Parent Portal
                </p>
              </div>
            )}
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setCollapsed(!collapsed)}
              className="hidden rounded-lg p-1 text-slate-400 hover:bg-white/10 hover:text-white lg:block"
              title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
            >
              {collapsed ? (
                <ChevronRight size={19} />
              ) : (
                <ChevronLeft size={19} />
              )}
            </button>

            <button
              onClick={() => setMobileOpen(false)}
              className="text-slate-400 hover:text-white lg:hidden"
            >
              <X size={20} />
            </button>
          </div>
        </div>

        {/* Navigation */}
        <nav className="custom-sidebar-scroll flex-1 space-y-6 overflow-y-auto px-3 py-6">
          {navigation.map((group) => (
            <div key={group.title}>
              {!collapsed && (
                <p className="mb-2 px-3 text-[10px] font-semibold tracking-widest text-slate-500">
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
                      end={item.path === "/parent/dashboard"}
                      onClick={() => setMobileOpen(false)}
                      title={collapsed ? item.name : ""}
                      className={({ isActive }) =>
                        `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-colors ${
                          isActive
                            ? "bg-amber-700 font-semibold text-slate-950"
                            : "text-slate-400 hover:bg-white/5 hover:text-white"
                        } ${collapsed ? "justify-center" : ""}`
                      }
                    >
                      <Icon size={19} className="shrink-0" />

                      {!collapsed && (
                        <span className="whitespace-nowrap">{item.name}</span>
                      )}
                    </NavLink>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>

        {/* Collapse Button */}
        
      </aside>
    </>
  );
}
