import React, { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  School,
  PlusCircle,
  Layers,
  Tag,
  Receipt,
  ChartNoAxesCombined,
  Palette,
  Globe,
  Users,
  Headset,
  Settings,
  X,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

const navigation = [
  { id: "overview", label: "Overview", icon: LayoutDashboard },
  { id: "schools", label: "My Schools", icon: School },
  { id: "onboard", label: "Onboard School", icon: PlusCircle },
  { id: "subscriptions", label: "Subscriptions", icon: Layers },
  { id: "licenses", label: "Plans & Licenses", icon: Tag },
  { id: "invoices", label: "Invoices & Payments", icon: Receipt },
  { id: "earnings", label: "Earnings", icon: ChartNoAxesCombined },
  { id: "branding", label: "White-label Branding", icon: Palette },
  { id: "domains", label: "Custom Domains", icon: Globe },
  { id: "team", label: "Team Members", icon: Users },
  { id: "support", label: "Support", icon: Headset },
  { id: "settings", label: "Settings", icon: Settings },
];

export default function ResellerSidebar({ drawerOpen, closeDrawer }) {
  const navigate = useNavigate();
  const [collapsed, setCollapsed] = useState(false);

  return (
    <>
      <style>{`
      .sidebar-nav::-webkit-scrollbar { width: 6px; }
      .sidebar-nav::-webkit-scrollbar-track { background: transparent; }
      .sidebar-nav::-webkit-scrollbar-thumb {
        background-color: #475569;
        border-radius: 9999px;
      }
      .sidebar-nav::-webkit-scrollbar-thumb:hover {
        background-color: #64748b;
      }
      .sidebar-nav {
        scrollbar-width: thin;
        scrollbar-color: #475569 transparent;
      }
    `}</style>

      {drawerOpen && (
        <div
          onClick={closeDrawer}
          className="fixed inset-0 z-40 bg-slate-950/40 backdrop-blur-[2px] lg:hidden"
        />
      )}

      <aside
        className={`
          fixed inset-y-0 left-0 z-50
          flex flex-col
          border-r border-slate-700 bg-slate-900
          transition-all duration-300 ease-in-out
          lg:translate-x-0
          ${collapsed ? "lg:w-[76px]" : "lg:w-[260px]"}
          w-[260px]
          ${drawerOpen ? "translate-x-0" : "-translate-x-full"}
        `}
      >
        {/* Collapse toggle — visible on desktop only */}
        <button
          onClick={() => setCollapsed((c) => !c)}
          title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          className="
            absolute -right-3 top-[88px] z-10
            hidden h-7 w-7 items-center justify-center
            rounded-full border border-slate-700 bg-slate-800
            text-slate-200 shadow-md
            hover:bg-slate-700 hover:text-white
            lg:flex
          "
          style={{ color: "#e2e8f0" }}
        >
          {collapsed ? <ChevronRight size={15} /> : <ChevronLeft size={15} />}
        </button>

        {/* Brand */}
        <div
          className={`
            flex h-[76px] shrink-0 items-center border-b border-slate-700
            ${collapsed ? "justify-center px-0" : "justify-between px-6"}
          `}
        >
          <button
            onClick={() => {
              navigate("/reseller/overview");
              closeDrawer();
            }}
            className="flex items-center gap-3 text-left"
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-orange-500 text-white shadow-sm shadow-orange-500/30">
              <School size={22} strokeWidth={2.2} />
            </div>

            {!collapsed && (
              <div>
                <h2
                  style={{ color: "#ffffff" }}
                  className="text-[15px] font-bold tracking-tight"
                >
                  Reseller Portal
                </h2>
                <p
                  style={{ color: "#e2e8f0" }}
                  className="mt-0.5 text-[11px] font-medium"
                >
                  Partner workspace
                </p>
              </div>
            )}
          </button>

          <button
            onClick={closeDrawer}
            style={{ color: "#e2e8f0" }}
            className="rounded-lg p-2 hover:bg-slate-800 hover:text-white lg:hidden"
          >
            <X size={19} />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 sidebar-nav space-y-1 overflow-y-auto px-3 py-5">
          {!collapsed && (
            <p
              style={{ color: "#cbd5e1" }}
              className="mb-3 px-3 text-[10px] font-bold uppercase tracking-[1.5px]"
            >
              Workspace
            </p>
          )}

          {navigation.map(({ id, label, icon: Icon }) => (
            <NavLink
              key={id}
              to={`/reseller/${id}`}
              end
              onClick={closeDrawer}
              title={collapsed ? label : undefined}
              className={({ isActive }) => `
                group flex items-center rounded-lg
                text-[13px] font-medium transition-all duration-200
                ${collapsed ? "justify-center px-0 py-[11px]" : "gap-3 px-3 py-[11px]"}
                ${
                  isActive
                    ? "bg-orange-500 text-white shadow-sm shadow-orange-500/30"
                    : "hover:bg-slate-800 hover:text-white"
                }
              `}
              style={({ isActive }) => ({
                color: isActive ? "#ffffff" : "#f1f5f9",
              })}
            >
              {({ isActive }) => (
                <>
                  <Icon
                    size={18}
                    strokeWidth={isActive ? 2.2 : 1.8}
                    style={{ color: isActive ? "#ffffff" : "#e2e8f0" }}
                  />

                  {!collapsed && <span>{label}</span>}

                  {isActive && !collapsed && (
                    <span className="ml-auto h-1.5 w-1.5 rounded-full bg-white" />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Bottom section */}
        <div className="border-t border-slate-700 p-4">
          <div
            className={`rounded-xl bg-slate-800 p-3 ${collapsed ? "flex justify-center" : ""}`}
          >
            <div className={`flex items-center ${collapsed ? "" : "gap-2"}`}>
              <div
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-orange-500/20"
                style={{ color: "#fdba74" }}
                title={collapsed ? "Reseller workspace" : undefined}
              >
                <Users size={16} />
              </div>

              {!collapsed && (
                <div>
                  <p
                    style={{ color: "#f1f5f9" }}
                    className="text-[11px] font-medium"
                  >
                    Reseller workspace
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}
