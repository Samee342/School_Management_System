import React, { useEffect, useState } from "react";
import { Outlet, useLocation, useNavigate } from "react-router-dom";

import {
  Menu,
  PanelLeftClose,
  Bell,
  ChevronDown,
  CalendarDays,
  Settings,
  LogOut,
} from "lucide-react";

import ResellerSidebar from "./ResellerSidebar";

import {
  formatDate,
  getPortfolio,
  getRevenueView,
  periods,
  readPortfolioSchools,
  addSchool,
  saveSubscriptionRenewal,
} from "../portfolio";

const navigation = [
  { id: "overview", label: "Overview" },
  { id: "schools", label: "My Schools" },
  { id: "onboard", label: "Onboard School" },
  { id: "subscriptions", label: "Subscriptions" },
  { id: "licenses", label: "Plans & Licenses" },
  { id: "invoices", label: "Invoices & Payments" },
  { id: "earnings", label: "Earnings" },
  { id: "branding", label: "White-label Branding" },
  { id: "domains", label: "Custom Domains" },
  { id: "team", label: "Team Members" },
  { id: "support", label: "Support" },
  { id: "settings", label: "Settings" },
];

export default function ResellerLayout() {
  const location = useLocation();
  const navigate = useNavigate();

  const [period, setPeriod] = useState(periods[0].id);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [desktopSidebarOpen, setDesktopSidebarOpen] = useState(true);

  const [schools, setSchools] = useState(readPortfolioSchools);
  const [announcement, setAnnouncement] = useState("");

  const isMobile =
    typeof window !== "undefined" &&
    window.matchMedia("(max-width: 1023px)").matches;

  const sectionId =
    location.pathname.split("/").filter(Boolean)[1] || "overview";

  const section =
    navigation.find((item) => item.id === sectionId) || navigation[0];

  const subscriptionQuery =
    new URLSearchParams(location.search).get("school") || "";

  const portfolio = getPortfolio(schools);

  const sidebarExpanded = isMobile ? drawerOpen : desktopSidebarOpen;

  useEffect(() => {
    function syncSchools() {
      setSchools(readPortfolioSchools());
    }

    window.addEventListener("storage", syncSchools);

    return () => {
      window.removeEventListener("storage", syncSchools);
    };
  }, []);

  useEffect(() => {
    setDrawerOpen(false);
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [location.pathname]);

  useEffect(() => {
    function closeOnEscape(event) {
      if (event.key === "Escape") {
        setDrawerOpen(false);
      }
    }

    window.addEventListener("keydown", closeOnEscape);

    return () => {
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, []);

  function toggleSidebar() {
    if (window.matchMedia("(max-width: 1023px)").matches) {
      setDrawerOpen((open) => !open);
    } else {
      setDesktopSidebarOpen((open) => !open);
    }
  }

  function onboard(school) {
    addSchool(school);
    setSchools(readPortfolioSchools());
    setAnnouncement(`${school.name} was onboarded.`);
    navigate("/reseller/schools");
  }

  function renew(school) {
    const updated = saveSubscriptionRenewal(school.id, school);
    setSchools(updated);
    setAnnouncement(`Subscription for ${school.name} saved.`);
  }

  const outletContext = {
    schools,
    portfolio,
    period,
    revenue: getRevenueView(period),
    initialQuery: subscriptionQuery,
    available: portfolio.available,
    onSave: onboard,
    onRenew: renew,
  };

  return (
    <div className="min-h-screen bg-[#f7f8fa]">
      {/* Sidebar */}
      <ResellerSidebar
        drawerOpen={drawerOpen}
        closeDrawer={() => setDrawerOpen(false)}
      />

      {/* Main workspace */}
      <div
        className={`
          min-h-screen transition-all duration-300
          ${desktopSidebarOpen ? "lg:ml-[260px]" : "lg:ml-0"}
        `}
      >
        {/* Topbar */}
        <header className="sticky top-0 z-30 flex h-[76px] items-center justify-between border-b border-slate-200 bg-white/95 px-4 backdrop-blur-md sm:px-6 lg:px-8">
          <div className="flex min-w-0 items-center gap-4">
            <div className="flex min-w-0 items-center gap-2 text-sm">
              <span className="hidden text-slate-400 sm:inline">
                Reseller Panel
              </span>
              <span className="hidden text-slate-300 sm:inline">/</span>
              <h1 className="truncate font-semibold text-slate-800">
                {section.label}
              </h1>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-3 sm:gap-5">
            {/* Period selector */}
            {["overview", "schools", "subscriptions", "earnings"].includes(
              section.id,
            ) && (
              <div className="hidden items-center gap-2 sm:flex">
                <CalendarDays size={16} className="text-slate-400" />

                <select
                  value={period}
                  onChange={(event) => setPeriod(event.target.value)}
                  className="max-w-[145px] cursor-pointer border-0 bg-transparent text-sm font-medium text-slate-600 outline-none focus:ring-0"
                >
                  {periods.map(({ id, label }) => (
                    <option key={id} value={id}>
                      {label}
                    </option>
                  ))}
                </select>
              </div>
            )}

            {/* Notifications */}
            <details className="group relative">
              <summary className="relative flex h-10 w-10 cursor-pointer list-none items-center justify-center rounded-lg text-slate-500 transition hover:bg-slate-100">
                <Bell size={20} />

                {portfolio.upcoming.length > 0 && (
                  <span className="absolute right-2 top-2 h-2 w-2 rounded-full border-2 border-white bg-orange-500" />
                )}
              </summary>

              <div className="absolute right-0 top-12 z-50 w-[300px] rounded-xl border border-slate-200 bg-white p-4 shadow-xl">
                <h3 className="mb-3 text-sm font-bold text-slate-800">
                  Upcoming Renewals
                </h3>

                {portfolio.upcoming.length ? (
                  <div className="space-y-3">
                    {portfolio.upcoming.slice(0, 3).map((item) => (
                      <div
                        key={item.id}
                        className="border-b border-slate-100 pb-3 last:border-0"
                      >
                        <p className="text-sm font-medium text-slate-700">
                          {item.name}
                        </p>
                        <p className="mt-1 text-xs text-slate-400">
                          Renewal: {formatDate(item.renewal)}
                        </p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-sm text-slate-400">
                    No upcoming renewals.
                  </p>
                )}

                <button
                  onClick={() => navigate("/reseller/subscriptions")}
                  className="mt-3 text-xs font-semibold text-orange-600 hover:text-orange-700"
                >
                  View subscriptions
                </button>
              </div>
            </details>

            <div className="h-8 w-px bg-slate-200" />

            {/* Account dropdown */}
            <details className="group relative">
              <summary className="flex cursor-pointer list-none items-center gap-2">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-orange-100 text-xs font-bold text-orange-700">
                  RA
                </div>

                <div className="hidden text-left sm:block">
                  <p className="text-xs font-semibold text-slate-800">
                    Reseller Admin
                  </p>
                  <p className="text-[10px] text-slate-400">Partner account</p>
                </div>

                <ChevronDown
                  size={15}
                  className="hidden text-slate-400 sm:block"
                />
              </summary>

              <div className="absolute right-0 top-12 z-50 w-48 rounded-xl border border-slate-200 bg-white p-2 shadow-xl">
                <button
                  onClick={() => navigate("/reseller/settings")}
                  className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm text-slate-600 hover:bg-slate-50"
                >
                  <Settings size={16} />
                  Settings
                </button>

                <button
                  onClick={() => navigate("/login")}
                  className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm text-red-500 hover:bg-red-50"
                >
                  <LogOut size={16} />
                  Logout
                </button>
              </div>
            </details>
          </div>
        </header>

        {/* Page content */}
        <main className="mx-auto w-full max-w-[1600px] p-4 sm:p-6 lg:p-8">
          <Outlet context={outletContext} />
        </main>

        <span className="sr-only" role="status">
          {announcement}
        </span>
      </div>
    </div>
  );
}
