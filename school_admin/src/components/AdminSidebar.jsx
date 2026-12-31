import React, { useEffect, useState } from "react";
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
            label: "Timetable",
            path: "/admin/timetable",
            icon: CalendarDays,
          },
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
      {
        label: "Notices & Events",
        path: "/admin/notices",
        icon: CalendarDays,
      },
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
  const [openDropdowns, setOpenDropdowns] = useState({});

  // Automatically open the dropdown containing the active page.
  useEffect(() => {
    const activeDropdowns = {};

    navigation.forEach((group) => {
      group.items.forEach((item) => {
        if (item.children) {
          activeDropdowns[item.label] = item.children.some(
            (child) => child.path === activePath,
          );
        }
      });
    });

    setOpenDropdowns((prev) => ({
      ...prev,
      ...activeDropdowns,
    }));
  }, [activePath]);

  // Prevent background scrolling when mobile sidebar is open.
  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  // Close mobile sidebar using Escape key.
  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, [setMobileOpen]);

  const toggleDropdown = (label) => {
    setOpenDropdowns((prev) => ({
      ...prev,
      [label]: !prev[label],
    }));
  };

  const handleNavigate = (path) => {
    onNavigate(path);
    setMobileOpen(false);
  };

  // On mobile, always display the expanded sidebar.
  const expanded = !collapsed || mobileOpen;

  const renderNavItem = (item, isChild = false) => {
    const Icon = item.icon;
    const active = activePath === item.path;

    return (
      <button
        key={item.path}
        type="button"
        title={!expanded ? item.label : undefined}
        onClick={() => handleNavigate(item.path)}
        aria-current={active ? "page" : undefined}
        className={`
          relative flex w-full items-center gap-3
          rounded-md py-[10px]
          text-left transition-colors duration-150
          ${isChild ? "pl-9 pr-2.5" : "px-2.5"}
          ${!expanded ? "justify-center px-0" : ""}
          ${
            active
              ? "bg-amber-700 text-white"
              : "text-slate-100 hover:bg-slate-700 hover:text-white"
          }
        `}
      >
        {active && !isChild && (
          <span className="absolute left-0 top-2 bottom-2 w-[2.5px] rounded-r-full bg-orange-500" />
        )}

        <Icon
          size={isChild ? 15 : 17}
          strokeWidth={active ? 2.1 : 1.7}
          className={`shrink-0 ${active ? "text-white" : "text-slate-100"}`}
        />

        {expanded && (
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
      {/* Mobile Overlay */}
      {mobileOpen && (
        <div
          onClick={() => setMobileOpen(false)}
          aria-hidden="true"
          className="fixed inset-0 z-[60] bg-slate-950/60 backdrop-blur-[2px] lg:hidden"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
          fixed inset-y-0 left-0 z-[70]
          flex h-[100dvh] flex-col
          overflow-hidden
          border-r border-slate-700/70
          bg-slate-900
          shadow-xl lg:shadow-none
          transition-all duration-300 ease-in-out

          w-[280px]
          ${collapsed ? "lg:w-[70px]" : "lg:w-[250px]"}

          ${mobileOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}
        `}
      >
        {/* Desktop Expand Button */}
        {collapsed && (
          <button
            type="button"
            onClick={() => setCollapsed(false)}
            title="Expand sidebar"
            aria-label="Expand sidebar"
            className="
              absolute -right-3 top-[22px] z-50
              hidden h-7 w-7 items-center justify-center
              rounded-full border border-slate-600
              bg-slate-900 text-slate-200 shadow-md
              transition hover:border-orange-400
              hover:text-orange-400 lg:flex
            "
          >
            <ChevronRight size={15} strokeWidth={2.2} />
          </button>
        )}

        {/* Brand Header */}
        <div className="flex h-[68px] min-h-[68px] shrink-0 items-center justify-between border-b border-slate-700 px-4">
          <div className="flex min-w-0 items-center gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-amber-100 text-amber-800">
              <School size={20} strokeWidth={1.8} />
            </div>

            {expanded && (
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
              title="Collapse sidebar"
              aria-label="Collapse sidebar"
              className="
                hidden rounded-md p-1.5
                text-slate-400 transition
                hover:bg-slate-700 hover:text-white
                lg:block
              "
            >
              <ChevronLeft size={18} />
            </button>
          )}

          {/* Mobile Close */}
          <button
            type="button"
            onClick={() => setMobileOpen(false)}
            className="
              rounded-md p-2 text-slate-400
              transition hover:bg-slate-700
              hover:text-white lg:hidden
            "
            aria-label="Close sidebar"
          >
            <X size={19} />
          </button>
        </div>

        {/* Navigation */}
        <nav
          className="
            min-h-0 flex-1
    overflow-x-hidden overflow-y-auto
    overscroll-contain
    bg-slate-900
    px-2.5 py-3

    [&::-webkit-scrollbar]:w-1.5
    [&::-webkit-scrollbar-track]:bg-slate-900
    [&::-webkit-scrollbar-thumb]:rounded-full
    [&::-webkit-scrollbar-thumb]:bg-slate-600
    [&::-webkit-scrollbar-thumb:hover]:bg-slate-400
  "
        >
          {navigation.map((group, index) => (
            <div key={group.title || "overview"} className="mb-2 last:mb-0">
              {group.title && expanded && (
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
                      (child) => child.path === activePath,
                    );

                    const isOpen = !!openDropdowns[item.label];

                    return (
                      <div key={item.label}>
                        <button
                          type="button"
                          onClick={() => {
                            if (!expanded) {
                              setCollapsed(false);
                            } else {
                              toggleDropdown(item.label);
                            }
                          }}
                          title={!expanded ? item.label : undefined}
                          aria-expanded={expanded ? isOpen : undefined}
                          className={`
                            relative flex w-full items-center gap-3
                            rounded-md px-2.5 py-[10px]
                            text-left transition-colors duration-150
                            ${!expanded ? "justify-center px-0" : ""}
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

                          {expanded && (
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

                        {expanded && isOpen && (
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
            className={`
              flex items-center gap-2.5
              rounded-lg px-2 py-2
              ${!expanded ? "justify-center px-0" : "bg-slate-800"}
            `}
          >
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-slate-700 text-[11px] font-bold text-slate-100">
              SA
            </div>

            {expanded && (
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
    </>
  );
}
