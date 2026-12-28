
import React, { useState } from "react";
import {
  Outlet,
  useLocation,
  useNavigate,
  Navigate,
} from "react-router-dom";

import {
  Search,
  Bell,
  ChevronDown,
  UserRound,
  Settings,
  LogOut,
} from "lucide-react";

import AdminSidebar from "./AdminSidebar";

export default function AdminLayout() {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  const location = useLocation();
  const navigate = useNavigate();

  const activePath = location.pathname;

  // Check logged-in demo user
  const storedUser =
    localStorage.getItem("demoUser") ||
    sessionStorage.getItem("demoUser");

  let currentUser = null;

  try {
    currentUser = storedUser ? JSON.parse(storedUser) : null;
  } catch {
    currentUser = null;
  }

  // Allow only logged-in admin users
  if (!currentUser || currentUser.role !== "admin") {
    return <Navigate to="/login" replace />;
  }

  const pageName =
    activePath.split("/").filter(Boolean).pop()?.replaceAll("-", " ") ||
    "Dashboard";

  const formattedPageName = pageName
    .split(" ")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");

  const handleNavigate = (path) => {
    navigate(path);
  };

  // Logout
  const handleLogout = () => {
    localStorage.removeItem("demoUser");
    sessionStorage.removeItem("demoUser");

    setProfileOpen(false);

    navigate("/login", { replace: true });
  };

  return (
    <div className="min-h-screen bg-[#f7f8fa]">

      {/* Sidebar */}
      <AdminSidebar
        collapsed={collapsed}
        setCollapsed={setCollapsed}
        mobileOpen={mobileOpen}
        setMobileOpen={setMobileOpen}
        activePath={activePath}
        onNavigate={handleNavigate}
      />

      {/* Main area */}
      <div
        className={`
          min-h-screen transition-all duration-300
          ${collapsed ? "lg:ml-[78px]" : "lg:ml-[250px]"}
        `}
      >

        {/* Topbar */}
        <header className="sticky top-0 z-30 flex h-[76px] items-center justify-between gap-4 border-b border-slate-200 bg-white/95 px-4 backdrop-blur-md sm:px-6 lg:px-8">

          {/* Left */}
          <div className="flex min-w-0 items-center gap-4">
            <div className="min-w-0">
              <h1 className="truncate text-lg font-semibold capitalize text-slate-800">
                Welcome Admin !!
              </h1>
            </div>
          </div>

          {/* Right */}
          <div className="flex items-center gap-2 sm:gap-4">

            {/* Search */}
            <button
              type="button"
              onClick={() => navigate("/admin/students")}
              className="rounded-lg p-2 text-slate-500 transition hover:bg-slate-100 hover:text-slate-800"
              aria-label="Search"
            >
              <Search size={19} />
            </button>

            {/* Notifications */}
            <button
              type="button"
              onClick={() => navigate("/admin/notices")}
              className="relative rounded-lg p-2 text-slate-500 transition hover:bg-slate-100 hover:text-slate-800"
              aria-label="Notifications"
            >
              <Bell size={19} />
              <span className="absolute right-2 top-2 h-2 w-2 rounded-full border-2 border-white bg-amber-500" />
            </button>

            <div className="h-8 w-px bg-slate-200" />

            {/* Profile */}
            <div className="relative">

              <button
                type="button"
                onClick={() => setProfileOpen((prev) => !prev)}
                className="flex items-center gap-2 rounded-lg p-1.5 transition hover:bg-slate-50"
              >
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-amber-100 text-sm font-bold text-amber-800">
                  SA
                </div>

                <div className="hidden text-left sm:block">
                  <p className="text-xs font-semibold text-slate-800">
                    {currentUser.name || "School Admin"}
                  </p>

                  <p className="text-[10px] text-slate-400">
                    Administrator
                  </p>
                </div>

                <ChevronDown
                  size={15}
                  className="hidden text-slate-400 sm:block"
                />
              </button>

              {/* Profile Dropdown */}
              {profileOpen && (
                <div className="absolute right-0 top-full mt-2 w-48 overflow-hidden rounded-xl border border-slate-200 bg-white py-2 shadow-lg">

                  <button
                    type="button"
                    onClick={() => {
                      navigate("/admin/settings");
                      setProfileOpen(false);
                    }}
                    className="flex w-full items-center gap-3 px-4 py-2.5 text-sm text-slate-600 hover:bg-slate-50"
                  >
                    <UserRound size={16} />
                    My Profile
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      navigate("/admin/settings");
                      setProfileOpen(false);
                    }}
                    className="flex w-full items-center gap-3 px-4 py-2.5 text-sm text-slate-600 hover:bg-slate-50"
                  >
                    <Settings size={16} />
                    Settings
                  </button>

                  <div className="my-1 border-t border-slate-100" />

                  {/* Logout */}
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="flex w-full items-center gap-3 px-4 py-2.5 text-sm text-red-600 hover:bg-red-50"
                  >
                    <LogOut size={16} />
                    Logout
                  </button>

                </div>
              )}
            </div>
          </div>
        </header>

        {/* Page content */}
        <main className="min-h-[calc(100vh-76px)] p-4 sm:p-6 lg:p-8">
          <Outlet />
        </main>

      </div>
    </div>
  );
}
