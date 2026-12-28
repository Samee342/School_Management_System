
import React from "react";
import {
  House,
  CalendarCheck,
  CalendarDays,
  FileText,
  NotebookPen,
  UserRound,
  Wallet,
  School,
  ChevronLeft,
  ChevronRight,
  X,
} from "lucide-react";

const navigation = [
  {
    items: [
      { label: "Dashboard", path: "/student/dashboard", icon: House },
    ],
  },
  {
    title: "ACADEMICS",
    items: [
      { label: "My Attendance", path: "/student/attendance", icon: CalendarCheck },
      { label: "Timetable", path: "/student/timetable", icon: CalendarDays },
      { label: "Homework", path: "/student/homework", icon: NotebookPen },
      { label: "Results", path: "/student/results", icon: FileText },
    ],
  },
  {
    title: "ACCOUNT",
    items: [
      { label: "Fees", path: "/student/fees", icon: Wallet },
    ],
  },
  {
    title: "PERSONAL",
    items: [
      { label: "My Profile", path: "/student/profile", icon: UserRound },
    ],
  },
];

export default function StudentSidebar({
  collapsed,
  setCollapsed,
  mobileOpen,
  setMobileOpen,
  activePath,
  onNavigate,
}) {
  const handleNavigate = (path) => {
    onNavigate(path);
    setMobileOpen(false);
  };

  return (
    <div className="sidebar-scroll overflow-y-auto">
      {/* Mobile Overlay */}
      {mobileOpen && (
        <div
          onClick={() => setMobileOpen(false)}
          className="fixed inset-0 z-40 bg-slate-950/30 backdrop-blur-[1px] lg:hidden"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
          fixed inset-y-0 left-0 z-50 flex h-screen flex-col
          border-r border-slate-700/70 bg-slate-900
          transition-all duration-300 ease-in-out
          ${collapsed ? "w-[70px]" : "w-[250px]"}
          ${mobileOpen ? "translate-x-0" : "-translate-x-full"}
          lg:translate-x-0
        `}
      >
        {/* Expand Sidebar */}
        {collapsed && (
          <button
            type="button"
            onClick={() => setCollapsed(false)}
            title="Open sidebar"
            aria-label="Open sidebar"
            className="absolute -right-3 top-[22px] z-50 flex h-7 w-7 items-center justify-center rounded-full border border-slate-600 bg-slate-900 text-slate-200 shadow-md transition hover:border-orange-400 hover:text-orange-400"
          >
            <ChevronRight size={15} />
          </button>
        )}

        {/* Brand */}
        <div className="flex h-[68px] shrink-0 items-center justify-between border-b border-slate-700 px-4">
          <div className="flex min-w-0 items-center gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-amber-100 text-amber-800">
              <School size={20} />
            </div>

            {!collapsed && (
              <div className="min-w-0">
                <h2 className="text-[15px] font-bold tracking-tight text-slate-100">
                  EduManage
                </h2>
                <p className="mt-0.5 text-[10px] font-medium tracking-wide text-slate-400">
                  STUDENT PORTAL
                </p>
              </div>
            )}
          </div>

          {/* Collapse Sidebar */}
          {!collapsed && (
            <button
              type="button"
              onClick={() => setCollapsed(true)}
              title="Close sidebar"
              aria-label="Close sidebar"
              className="hidden rounded-md p-1.5 text-slate-400 transition hover:bg-slate-700 hover:text-white lg:block"
            >
              <ChevronLeft size={18} />
            </button>
          )}

          {/* Mobile Close */}
          <button
            type="button"
            onClick={() => setMobileOpen(false)}
            className="rounded-md p-1.5 text-slate-400 transition hover:bg-slate-700 hover:text-white lg:hidden"
            aria-label="Close sidebar"
          >
            <X size={18} />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto px-2.5 py-3">
          {navigation.map((group, index) => (
            <div key={group.title || "overview"} className="mb-2">
              {group.title && !collapsed && (
                <div className="mb-1 px-2.5 py-1">
                  <span className="text-[9px] font-bold tracking-[1.3px] text-slate-400">
                    {group.title}
                  </span>
                </div>
              )}

              <div className="space-y-0.5">
                {group.items.map((item) => {
                  const Icon = item.icon;
                  const active = activePath === item.path;

                  return (
                    <button
                      key={item.path}
                      type="button"
                      title={collapsed ? item.label : undefined}
                      onClick={() => handleNavigate(item.path)}
                      className={`
                        relative flex w-full items-center gap-3
                        rounded-md py-[9px] text-left transition-colors duration-150
                        ${collapsed ? "justify-center px-0" : "px-2.5"}
                        ${
                          active
                            ? "bg-amber-700 text-slate-50"
                            : "text-slate-100 hover:bg-slate-700 hover:text-white"
                        }
                      `}
                    >
                      {active && (
                        <span className="absolute left-0 top-2 bottom-2 w-[2.5px] rounded-r-full bg-orange-600" />
                      )}

                      <Icon
                        size={17}
                        strokeWidth={active ? 2.1 : 1.7}
                        className="shrink-0"
                      />

                      {!collapsed && (
                        <span
                          className={`truncate text-[12px] ${
                            active ? "font-semibold" : "font-medium"
                          }`}
                        >
                          {item.label}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>

              {index === 0 && (
                <div className="mx-2.5 mt-2 border-b border-slate-700" />
              )}
            </div>
          ))}
        </nav>

        {/* Footer */}
        <div className="shrink-0 border-t border-slate-700 p-3">
          <div
            className={`flex items-center gap-2.5 rounded-lg px-2 py-2 ${
              collapsed ? "justify-center px-0" : "bg-slate-800"
            }`}
          >
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-slate-700 text-[11px] font-bold text-slate-100">
              S
            </div>

            {!collapsed && (
              <div className="min-w-0">
                <p className="truncate text-[11px] font-semibold text-slate-100">
                  Student
                </p>
                <p className="mt-0.5 text-[10px] text-slate-400">
                  Student Account
                </p>
              </div>
            )}
          </div>
        </div>
      </aside>
    </div>
  );
}
