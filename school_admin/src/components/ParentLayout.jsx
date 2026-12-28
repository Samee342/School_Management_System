
import { useState } from "react";
import { Outlet, useLocation, useNavigate } from "react-router-dom";
import {
  Menu,
  Bell,
  ChevronDown,
  UserRound,
  LogOut,
} from "lucide-react";

import ParentSidebar from "./ParentSidebar";

export default function ParentLayout() {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [selectedChild, setSelectedChild] = useState("");

  const location = useLocation();
  const navigate = useNavigate();

  const pageTitles = {
    "/parent/dashboard": "Dashboard",
    "/parent/children": "My Children",
    "/parent/attendance": "Attendance",
    "/parent/timetable": "Timetable",
    "/parent/homework": "Homework",
    "/parent/results": "Results",
    "/parent/fees": "Fees",
    "/parent/profile": "My Profile",
  };

  const pageTitle = pageTitles[location.pathname] || "Parent Portal";

  return (
    <div className="min-h-screen bg-slate-50">
      <ParentSidebar
        collapsed={collapsed}
        setCollapsed={setCollapsed}
        mobileOpen={mobileOpen}
        setMobileOpen={setMobileOpen}
      />

      <div
        className={`min-h-screen transition-all duration-300 ${
          collapsed ? "lg:ml-20" : "lg:ml-64"
        }`}
      >
        {/* Topbar */}
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-slate-200 bg-white px-4 sm:px-6">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setMobileOpen(true)}
              className="text-slate-600 hover:text-slate-950 lg:hidden"
            >
              <Menu size={22} />
            </button>

            <div>
              <h2 className="text-lg font-semibold text-slate-800">
                {pageTitle}
              </h2>
              <p className="hidden text-xs text-slate-500 sm:block">
                Parent Portal
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {/* Child Selector - temporary until child data is connected */}
            <div className="relative">
              <select
                value={selectedChild}
                onChange={(e) => setSelectedChild(e.target.value)}
                className="max-w-36 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 outline-none focus:border-amber-500 sm:max-w-48"
              >
                <option value="">Select Child</option>
              </select>
            </div>

            <button className="relative rounded-lg p-2 text-slate-500 hover:bg-slate-100">
              <Bell size={20} />
              <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-amber-500" />
            </button>

            {/* Profile Menu */}
            <div className="relative">
              <button
                onClick={() => setProfileOpen(!profileOpen)}
                className="flex items-center gap-2 rounded-lg p-1.5 hover:bg-slate-100"
              >
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-amber-100 text-sm font-bold text-amber-700">
                  P
                </div>

                <div className="hidden text-left sm:block">
                  <p className="text-sm font-semibold text-slate-700">
                    Parent
                  </p>
                  <p className="text-xs text-slate-500">Parent Account</p>
                </div>

                <ChevronDown size={16} className="text-slate-500" />
              </button>

              {profileOpen && (
                <div className="absolute right-0 top-12 w-48 rounded-xl border border-slate-200 bg-white p-2 shadow-lg">
                  <button
                    onClick={() => {
                      navigate("/parent/profile");
                      setProfileOpen(false);
                    }}
                    className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm text-slate-600 hover:bg-slate-100"
                  >
                    <UserRound size={16} />
                    My Profile
                  </button>

                  <button
                    onClick={() => setProfileOpen(false)}
                    className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm text-red-600 hover:bg-red-50"
                  >
                    <LogOut size={16} />
                    Logout
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="p-4 sm:p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
