import React, { useEffect, useState } from "react";
import { Outlet, useLocation, useNavigate } from "react-router-dom";

import {
  Menu,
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

  // Get logged-in user
  const getCurrentUser = () => {
    try {
      const storedUser =
        localStorage.getItem("demoUser") || sessionStorage.getItem("demoUser");

      return storedUser ? JSON.parse(storedUser) : null;
    } catch {
      return null;
    }
  };

  const currentUser = getCurrentUser();

  // Use default profile when API/demo user is unavailable
  const userName = currentUser?.name || currentUser?.username || "School Admin";
  const userInitial = userName.charAt(0).toUpperCase();

  // Active route
  const activePath = location.pathname;

  // Close mobile menu and profile when route changes
  useEffect(() => {
    setMobileOpen(false);
    setProfileOpen(false);
  }, [location.pathname]);

  // Logout
  const handleLogout = () => {
    localStorage.removeItem("demoUser");
    sessionStorage.removeItem("demoUser");

    localStorage.removeItem("accessToken");
    localStorage.removeItem("refreshToken");

    sessionStorage.removeItem("accessToken");
    sessionStorage.removeItem("refreshToken");

    setProfileOpen(false);
    setMobileOpen(false);

    navigate("/login", { replace: true });
  };

  // Navigation
  const handleNavigate = (path) => {
    navigate(path);
    setMobileOpen(false);
    setProfileOpen(false);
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

      {/* Main Area */}
      <div
        className={`
          min-h-screen transition-all duration-300
          ${collapsed ? "lg:ml-[78px]" : "lg:ml-[250px]"}
        `}
      >
        {/* Topbar */}
        <header
          className="
            sticky top-0 z-40
            flex h-[68px] sm:h-[76px]
            items-center justify-between gap-3
            border-b border-slate-200
            bg-white/95 px-3 sm:px-6 lg:px-8
            backdrop-blur-md
          "
        >
          {/* Left Section */}
          <div className="flex min-w-0 items-center gap-3 sm:gap-4">
            {/* Mobile Menu Button */}
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="
                flex h-9 w-9 shrink-0
                items-center justify-center
                rounded-lg border border-slate-200
                text-slate-600 transition
                hover:bg-slate-100 hover:text-slate-900
                lg:hidden
              "
              aria-label="Open sidebar"
            >
              <Menu size={21} />
            </button>

            {/* Welcome */}
            <div className="min-w-0">
              <h1 className="truncate text-sm font-semibold text-slate-800 sm:text-lg">
                Welcome, {userName}!
              </h1>

              <p className="hidden text-[11px] text-slate-400 sm:block">
                Manage your school from one place
              </p>
            </div>
          </div>

          {/* Right Section */}
          <div className="flex shrink-0 items-center gap-1.5 sm:gap-4">
            {/* Notifications */}
            <button
              type="button"
              className="
                relative flex h-9 w-9
                items-center justify-center
                rounded-lg text-slate-500
                transition hover:bg-slate-100
                hover:text-slate-800
              "
              aria-label="Notifications"
            >
              <Bell size={19} />

              <span
                className="
                  absolute right-2 top-2
                  h-2 w-2 rounded-full
                  border-2 border-white bg-amber-500
                "
              />
            </button>

            <div className="hidden h-8 w-px bg-slate-200 sm:block" />

            {/* Profile */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setProfileOpen((prev) => !prev)}
                className="
                  flex items-center gap-2
                  rounded-lg p-1.5
                  transition hover:bg-slate-50
                "
                aria-expanded={profileOpen}
                aria-label="Open profile menu"
              >
                {/* Avatar */}
                <div
                  className="
                    flex h-9 w-9 shrink-0
                    items-center justify-center
                    rounded-full bg-amber-100
                    text-sm font-bold text-amber-800
                  "
                >
                  {userInitial}
                </div>

                {/* User Details */}
                <div className="hidden text-left sm:block">
                  <p className="max-w-[130px] truncate text-xs font-semibold text-slate-800">
                    {userName}
                  </p>

                  <p className="text-[10px] text-slate-400">Administrator</p>
                </div>

                <ChevronDown
                  size={15}
                  className="hidden text-slate-400 sm:block"
                />
              </button>

              {/* Profile Dropdown */}
              {profileOpen && (
                <>
                  {/* Outside Click */}
                  <div
                    className="fixed inset-0 z-40"
                    onClick={() => setProfileOpen(false)}
                  />

                  <div
                    className="
                      absolute right-0 top-full z-50 mt-2
                      w-52 overflow-hidden
                      rounded-xl border border-slate-200
                      bg-white py-2 shadow-xl
                    "
                  >
                    {/* Profile Info */}
                    <div className="border-b border-slate-100 px-4 py-3">
                      <p className="truncate text-sm font-semibold text-slate-800">
                        {userName}
                      </p>

                      <p className="mt-0.5 text-[11px] text-slate-400">
                        School Administrator
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleNavigate("/admin/settings")}
                      className="
                        flex w-full items-center gap-3
                        px-4 py-2.5 text-sm text-slate-600
                        transition hover:bg-slate-50
                      "
                    >
                      <UserRound size={16} />
                      My Profile
                    </button>

                    <button
                      type="button"
                      onClick={() => handleNavigate("/admin/settings")}
                      className="
                        flex w-full items-center gap-3
                        px-4 py-2.5 text-sm text-slate-600
                        transition hover:bg-slate-50
                      "
                    >
                      <Settings size={16} />
                      Settings
                    </button>

                    <div className="my-1 border-t border-slate-100" />

                    <button
                      type="button"
                      onClick={handleLogout}
                      className="
                        flex w-full items-center gap-3
                        px-4 py-2.5 text-sm text-red-600
                        transition hover:bg-red-50
                      "
                    >
                      <LogOut size={16} />
                      Logout
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main
          className="
            min-h-[calc(100vh-68px)]
            overflow-x-hidden
            p-3 sm:min-h-[calc(100vh-76px)]
            sm:p-5 lg:p-8
          "
        >
          <Outlet />
        </main>
      </div>
    </div>
  );
}
