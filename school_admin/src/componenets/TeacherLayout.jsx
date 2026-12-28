import React, { useState } from "react";
import { Outlet, useLocation, useNavigate, Navigate } from "react-router-dom";

import {
  Menu,
  Bell,
  Search,
  ChevronDown,
  LogOut,
  UserRound,
  Settings,
  CalendarCheck,
  Clock,
  BookOpen,
  MessageSquare,
} from "lucide-react";

import TeacherSidebar from "./TeacherSidebar";

export default function TeacherLayout() {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();

  // Get logged-in user
  const storedUser =
    localStorage.getItem("demoUser") || sessionStorage.getItem("demoUser");

  let currentUser = null;

  try {
    currentUser = storedUser ? JSON.parse(storedUser) : null;
  } catch {
    currentUser = null;
  }

  // Protect teacher routes
  if (!currentUser || currentUser.role !== "teacher") {
    return <Navigate to="/login" replace />;
  }

  // Generate initials from user name
  const initials = (currentUser.name || "Teacher")
    .split(" ")
    .map((word) => word[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  const today = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    month: "short",
    day: "numeric",
    year: "numeric",
  });

  // Logout
  const handleLogout = () => {
    localStorage.removeItem("demoUser");
    sessionStorage.removeItem("demoUser");

    setProfileOpen(false);
    navigate("/login", { replace: true });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* SIDEBAR */}
      <TeacherSidebar
        collapsed={collapsed}
        setCollapsed={setCollapsed}
        mobileOpen={mobileOpen}
        setMobileOpen={setMobileOpen}
        activePath={location.pathname}
        onNavigate={(path) => navigate(path)}
      />

      {/* MAIN AREA */}
      <div
        className={`flex min-h-screen flex-col transition-all duration-300 ease-in-out ${
          collapsed ? "lg:pl-[70px]" : "lg:pl-[250px]"
        }`}
      >
        {/* TOPBAR */}
        <header className="sticky top-0 z-30 flex h-[68px] shrink-0 items-center justify-between gap-4 border-b border-gray-200 bg-white px-4 sm:px-6">
          {/* Left: Mobile menu + Search */}
          <div className="flex min-w-0 flex-1 items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="rounded-md p-2 text-gray-500 transition hover:bg-gray-100 hover:text-gray-700 lg:hidden"
              aria-label="Open sidebar"
            >
              <Menu size={20} />
            </button>

            <div className="relative hidden flex-1 sm:block sm:max-w-md">
              <Search
                size={15}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
              />

              <input
                type="text"
                placeholder="Search students, classes, assignments..."
                className="w-full rounded-lg border border-gray-200 bg-gray-50 py-2 pl-9 pr-3 text-xs text-gray-700 placeholder:text-gray-400 focus:border-amber-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-amber-500/20"
              />
            </div>
          </div>

          {/* Right: Date, Notifications, Profile */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Date */}
            <div className="hidden items-center gap-2 rounded-lg border border-gray-200 bg-gray-50 px-3 py-2 text-[11px] font-medium text-gray-600 xl:flex">
              <CalendarCheck size={14} className="text-amber-700" />
              {today}
            </div>

            {/* Notifications */}
            <div className="relative">
              <button
                type="button"
                onClick={() => {
                  setNotifOpen((v) => !v);
                  setProfileOpen(false);
                }}
                className="relative rounded-lg p-2 text-gray-500 transition hover:bg-gray-100 hover:text-gray-700"
                aria-label="Notifications"
              >
                <Bell size={18} />

                <span className="absolute right-1.5 top-1.5 flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-amber-400 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-amber-500" />
                </span>
              </button>

              {notifOpen && (
                <>
                  <div
                    className="fixed inset-0 z-40"
                    onClick={() => setNotifOpen(false)}
                  />

                  <div className="absolute right-0 top-full z-50 mt-2 w-80 overflow-hidden rounded-xl border border-gray-200 bg-white shadow-lg">
                    <div className="flex items-center justify-between border-b border-gray-100 px-4 py-3">
                      <h3 className="text-xs font-semibold text-gray-800">
                        Notifications
                      </h3>

                      <span className="rounded-full bg-amber-50 px-2 py-0.5 text-[10px] font-semibold text-amber-700">
                        3 new
                      </span>
                    </div>

                    <div className="max-h-80 divide-y divide-gray-50 overflow-y-auto">
                      {[
                        {
                          icon: BookOpen,
                          title: "New assignment submitted",
                          desc: "Aarav Sharma submitted Grade 5 Math homework",
                          time: "10 min ago",
                          color: "amber",
                        },
                        {
                          icon: MessageSquare,
                          title: "New message from parent",
                          desc: "Sita Thapa's guardian sent you a message",
                          time: "1 hour ago",
                          color: "blue",
                        },
                        {
                          icon: Clock,
                          title: "Attendance reminder",
                          desc: "Grade 6 A attendance not marked yet",
                          time: "2 hours ago",
                          color: "rose",
                        },
                      ].map((n, i) => {
                        const Icon = n.icon;

                        const colorClasses = {
                          amber: "bg-amber-50 text-amber-700",
                          blue: "bg-blue-50 text-blue-700",
                          rose: "bg-rose-50 text-rose-700",
                        }[n.color];

                        return (
                          <button
                            type="button"
                            key={i}
                            className="flex w-full items-start gap-3 px-4 py-3 text-left transition hover:bg-gray-50"
                          >
                            <div
                              className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${colorClasses}`}
                            >
                              <Icon size={14} />
                            </div>

                            <div className="min-w-0 flex-1">
                              <p className="text-xs font-semibold text-gray-800">
                                {n.title}
                              </p>

                              <p className="mt-0.5 text-[11px] text-gray-500">
                                {n.desc}
                              </p>

                              <p className="mt-1 text-[10px] text-gray-400">
                                {n.time}
                              </p>
                            </div>
                          </button>
                        );
                      })}
                    </div>

                    <div className="border-t border-gray-100 px-4 py-2.5 text-center">
                      <button
                        type="button"
                        className="text-[11px] font-semibold text-amber-700 hover:text-amber-800"
                      >
                        View all notifications
                      </button>
                    </div>
                  </div>
                </>
              )}
            </div>

            {/* Profile */}
            <div className="relative">
              <button
                type="button"
                onClick={() => {
                  setProfileOpen((v) => !v);
                  setNotifOpen(false);
                }}
                className="flex items-center gap-2 rounded-lg p-1 pr-2 transition hover:bg-gray-100"
              >
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-amber-100 text-[11px] font-bold text-amber-800">
                  {initials}
                </div>

                <div className="hidden text-left sm:block">
                  <p className="text-[11px] font-semibold leading-tight text-gray-800">
                    {currentUser.name || "Teacher"}
                  </p>

                  <p className="text-[10px] leading-tight text-gray-500">
                    Teacher
                  </p>
                </div>

                <ChevronDown
                  size={14}
                  className="hidden text-gray-400 sm:block"
                />
              </button>

              {profileOpen && (
                <>
                  <div
                    className="fixed inset-0 z-40"
                    onClick={() => setProfileOpen(false)}
                  />

                  <div className="absolute right-0 top-full z-50 mt-2 w-56 overflow-hidden rounded-xl border border-gray-200 bg-white shadow-lg">
                    <div className="border-b border-gray-100 px-4 py-3">
                      <p className="text-xs font-semibold text-gray-800">
                        {currentUser.name || "Teacher"}
                      </p>

                      <p className="mt-0.5 text-[11px] text-gray-500">
                        {currentUser.username}
                      </p>
                    </div>

                    <div className="py-1">
                      <button
                        type="button"
                        onClick={() => {
                          navigate("/teacher/settings");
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
                          navigate("/teacher/settings");
                          setProfileOpen(false);
                        }}
                        className="flex w-full items-center gap-3 px-4 py-2.5 text-sm text-slate-600 hover:bg-slate-50"
                      >
                        <Settings size={16} />
                        Settings
                      </button>
                    </div>

                    <div className="border-t border-gray-100 py-1">
                      <button
                        type="button"
                        onClick={handleLogout}
                        className="flex w-full items-center gap-2.5 px-4 py-2 text-left text-xs font-medium text-rose-600 transition hover:bg-rose-50"
                      >
                        <LogOut size={14} />
                        Sign out
                      </button>
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>
        </header>

        {/* PAGE CONTENT */}
        <main className="flex-1 p-7">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
