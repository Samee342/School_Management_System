import { Bell, Menu, ChevronDown } from "lucide-react";

const Topbar = ({ onMenuClick }) => {
  return (
    <header className="flex h-[76px] items-center justify-between border-b border-slate-200 bg-white px-5 md:px-8">
      {/* Left section */}
      <div className="flex items-center gap-4">
        <button
          onClick={onMenuClick}
          className="rounded-lg p-2 text-slate-600 transition hover:bg-slate-100 lg:hidden"
        >
          <Menu size={22} />
        </button>

        <div>
          <h1 className="text-lg font-semibold tracking-tight text-slate-800">
            Student Portal
          </h1>
          <p className="hidden text-xs text-slate-500 sm:block">
            Welcome back! Here's your academic space.
          </p>
        </div>
      </div>

      {/* Right section */}
      <div className="flex items-center gap-3 md:gap-5">
        {/* Notifications */}
        <button
          aria-label="Notifications"
          className="relative rounded-full p-2.5 text-slate-600 transition hover:bg-slate-100"
        >
          <Bell size={21} />
          <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-red-500 ring-2 ring-white" />
        </button>

        <div className="h-8 w-px bg-slate-200" />

        {/* Student profile */}
        <button className="flex items-center gap-3 rounded-lg p-1.5 transition hover:bg-slate-50">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100 text-sm font-semibold text-blue-700">
            SM
          </div>

          <div className="hidden text-left sm:block">
            <p className="text-sm font-semibold text-slate-800">Student Name</p>
            <p className="text-xs text-slate-500">Grade 10 · Section A</p>
          </div>

          <ChevronDown size={16} className="hidden text-slate-400 sm:block" />
        </button>
      </div>
    </header>
  );
};

export default Topbar;
