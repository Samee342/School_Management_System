import React, { useState } from "react";
import {
  House,
  ClipboardPlus,
  UsersRound,
  UserRound,
  GraduationCap,
  Layers,
  CalendarCheck,
  CalendarDays,
  FileText,
  BookOpen,
  Coins,
  BarChart3,
  Wallet,
  LibraryBig,
  BusFront,
  Warehouse,
  Globe,
  Settings,
  ChevronRight,
  ChevronDown,
  ChevronLeft,
  X,
  School,
} from "lucide-react";

const navigation = [
  {
    items: [{ label: "Overview", path: "/admin/dashboard", icon: House }],
  },
  {
    title: "ACADEMIC",
    items: [
      { label: "Admissions", path: "/admin/admissions", icon: ClipboardPlus },
      {
        label: "Members",
        icon: UsersRound,
        children: [
          { label: "Students", path: "/admin/students", icon: UsersRound },
          {
            label: "Parents & Guardians",
            path: "/admin/parents",
            icon: UserRound,
          },
          {
            label: "Teachers & Staff",
            path: "/admin/staff",
            icon: GraduationCap,
          },
        ],
      },
      { label: "Academic Setup", path: "/admin/academic", icon: Layers },
      { label: "Homework & Learning", path: "/admin/homework", icon: BookOpen },
    ],
  },
  {
    title: "OPERATIONS",
    items: [
      {
        label: "Academic Operations",
        icon: CalendarCheck,
        children: [
          {
            label: "Attendance",
            path: "/admin/attendance",
            icon: CalendarCheck,
          },
          { label: "Timetable", path: "/admin/timetable", icon: CalendarDays },
          {
            label: "Examinations",
            path: "/admin/examinations",
            icon: FileText,
          },
        ],
      },
      {
        label: "Finance & Accounts",
        icon: Coins,
        children: [
          { label: "Fees & Finance", path: "/admin/fees", icon: Coins },
          {
            label: "School Expenses",
            path: "/admin/accounts",
            icon: BarChart3,
          },
          { label: "HR & Payroll", path: "/admin/payroll", icon: Wallet },
          {
            label: "Inventory & Assets",
            path: "/admin/inventory",
            icon: Warehouse,
          },
        ],
      },
      {
        label: "School Services",
        icon: House,
        children: [
          { label: "Library", path: "/admin/library", icon: LibraryBig },
          { label: "Transport", path: "/admin/transport", icon: BusFront },
          { label: "Hostel", path: "/admin/hostel", icon: House },
        ],
      },
    ],
  },
  {
    title: "COMMUNICATION",
    items: [
      { label: "Notices & Events", path: "/admin/notices", icon: CalendarDays },
      {
        label: "Documents & ID Cards",
        path: "/admin/documents",
        icon: FileText,
      },
      { label: "Website CMS", path: "/admin/website", icon: Globe },
      {
        label: "Reports",
        icon: BarChart3,
        children: [
          {
            label: "Student Report",
            path: "/admin/reports/students",
            icon: UsersRound,
          },
          {
            label: "Teacher Report",
            path: "/admin/reports/teachers",
            icon: GraduationCap,
          },
          {
            label: "Finance Report",
            path: "/admin/reports/finance",
            icon: GraduationCap,
          },
        ],
      },
      { label: "Settings", path: "/admin/settings", icon: Settings },
    ],
  },
];

export default function AdminSidebar({
  collapsed,
  setCollapsed,
  mobileOpen,
  setMobileOpen,
  activePath,
  onNavigate,
}) {
  const initialOpen = {};

  navigation.forEach((group) => {
    group.items.forEach((item) => {
      if (item.children) {
        initialOpen[item.label] = item.children.some(
          (c) => c.path === activePath,
        );
      }
    });
  });

  const [openDropdowns, setOpenDropdowns] = useState(initialOpen);

  const toggleDropdown = (label) => {
    setOpenDropdowns((prev) => ({ ...prev, [label]: !prev[label] }));
  };

  const handleNavigate = (path) => {
    onNavigate(path);
    setMobileOpen(false);
  };

  const renderNavItem = (item, isChild = false) => {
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
          rounded-md py-[9px]
          text-left transition-colors duration-150
          ${isChild ? "pl-9 pr-2.5" : "px-2.5"}
          ${collapsed ? "justify-center px-0" : ""}
          ${
            active
              ? "bg-amber-700 text-slate-50"
              : "text-slate-100 hover:bg-slate-700 hover:text-white"
          }
        `}
      >
        {active && !isChild && (
          <span className="absolute left-0 top-2 bottom-2 w-[2.5px] rounded-r-full bg-orange-600" />
        )}

        <Icon
          size={isChild ? 15 : 17}
          strokeWidth={active ? 2.1 : 1.7}
          className="shrink-0 text-slate-100"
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
  };

  return (
    <>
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
          {/* Floating Open Arrow */}
          {collapsed && (
            <button
              type="button"
              onClick={() => setCollapsed(false)}
              title="Open sidebar"
              aria-label="Open sidebar"
              className="absolute -right-3 top-[22px] z-50 flex h-7 w-7 items-center justify-center rounded-full border border-slate-600 bg-slate-900 text-slate-200 shadow-md transition hover:border-orange-400 hover:text-orange-400 lg:flex"
            >
              <ChevronRight size={15} strokeWidth={2.2} />
            </button>
          )}

          {/* Brand */}
          <div className="flex h-[68px] shrink-0 items-center justify-between border-b border-slate-700 px-4">
            <div className="flex min-w-0 items-center gap-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-amber-100 text-amber-800">
                <School size={20} strokeWidth={1.8} />
              </div>

              {!collapsed && (
                <div className="min-w-0">
                  <h2 className="text-[15px] font-bold tracking-tight text-slate-100">
                    EduManage
                  </h2>

                  <p className="mt-0.5 text-[10px] font-medium tracking-wide text-slate-400">
                    SCHOOL ADMINISTRATION
                  </p>
                </div>
              )}
            </div>

            {/* Desktop Collapse */}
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
              <div key={group.title || "overview"} className="mb-2 last:mb-0">
                {group.title && !collapsed && (
                  <div className="mb-1 px-2.5 py-1">
                    <span className="text-[9px] font-bold tracking-[1.3px] text-slate-400">
                      {group.title}
                    </span>
                  </div>
                )}

                <div className="space-y-0.5">
                  {group.items.map((item) => {
                    if (item.children) {
                      const Icon = item.icon;

                      const hasActiveChild = item.children.some(
                        (c) => c.path === activePath,
                      );

                      const isOpen = !!openDropdowns[item.label];

                      return (
                        <div key={item.label}>
                          <button
                            type="button"
                            onClick={() => toggleDropdown(item.label)}
                            title={collapsed ? item.label : undefined}
                            aria-expanded={isOpen}
                            className={`
                            relative flex w-full items-center gap-3
                            rounded-md px-2.5 py-[9px]
                            text-left transition-colors duration-150
                            ${collapsed ? "justify-center px-0" : ""}
                            ${
                              hasActiveChild
                                ? "text-amber-400"
                                : "text-slate-100 hover:bg-slate-700 hover:text-white"
                            }
                          `}
                          >
                            <Icon
                              size={17}
                              strokeWidth={hasActiveChild ? 2.1 : 1.7}
                              className={`shrink-0 ${
                                hasActiveChild
                                  ? "text-amber-400"
                                  : "text-slate-100"
                              }`}
                            />

                            {!collapsed && (
                              <>
                                <span
                                  className={`flex-1 truncate text-[12px] ${
                                    hasActiveChild
                                      ? "font-semibold"
                                      : "font-medium"
                                  }`}
                                >
                                  {item.label}
                                </span>

                                {isOpen ? (
                                  <ChevronDown
                                    size={14}
                                    className="shrink-0 text-slate-400"
                                  />
                                ) : (
                                  <ChevronRight
                                    size={14}
                                    className="shrink-0 text-slate-400"
                                  />
                                )}
                              </>
                            )}
                          </button>

                          {!collapsed && isOpen && (
                            <div className="mt-0.5 space-y-0.5">
                              {item.children.map((child) =>
                                renderNavItem(child, true),
                              )}
                            </div>
                          )}
                        </div>
                      );
                    }

                    return renderNavItem(item);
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
                SA
              </div>

              {!collapsed && (
                <div className="min-w-0">
                  <p className="truncate text-[11px] font-semibold text-slate-100">
                    School Administrator
                  </p>

                  <p className="mt-0.5 text-[10px] text-slate-400">
                    Administrator
                  </p>
                </div>
              )}
            </div>
          </div>
        </aside>
      </div>
    </>
  );
}
