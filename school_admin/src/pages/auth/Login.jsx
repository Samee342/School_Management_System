import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  BookOpen,
  UserRound,
  LockKeyhole,
  Eye,
  EyeOff,
  ArrowRight,
  ShieldCheck,
  Star,
} from "lucide-react";

import schoolImage from "../../../dist/assets/schoolImage2.png";
import {login} from '../../api/auth'

const Login = () => {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [error, setError] = useState("");

  const [formData, setFormData] = useState({
    name: "",
    password: "",
  });

  // Demo user credentials
  const demoUsers = [
    {
      username: "admin",
      password: "admin123",
      role: "admin",
      name: "School Admin",
      dashboard: "/admin/dashboard",
    },
    {
      username: "teacher",
      password: "teacher123",
      role: "teacher",
      name: "Demo Teacher",
      dashboard: "/teacher/dashboard",
    },
    {
      username: "parent",
      password: "parent123",
      role: "parent",
      name: "Demo parent",
      dashboard: "/parent/dashboard",
    },
  ];

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });

    if (error) setError("");
  };

  // Frontend-only demo authentication
  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    const enteredUsername = formData.name.trim().toLowerCase();
    const enteredPassword = formData.password;

    const matchedUser = demoUsers.find(
      (user) =>
        user.username === enteredUsername && user.password === enteredPassword,
    );

    if (!matchedUser) {
      setError("Invalid username or password. Please try again.");
      return;
    }

    // Store logged-in demo user
    const userData = {
      username: matchedUser.username,
      name: matchedUser.name,
      role: matchedUser.role,
    };

    // Clear previous login sessions
    localStorage.removeItem("demoUser");
    sessionStorage.removeItem("demoUser");

    // Store according to Remember Me
    if (rememberMe) {
      localStorage.setItem("demoUser", JSON.stringify(userData));
    } else {
      sessionStorage.setItem("demoUser", JSON.stringify(userData));
    }

    // Navigate according to role
    navigate(matchedUser.dashboard, { replace: true });

    // Navigate according to user role
    navigate(matchedUser.dashboard);
  };

  return (
    <div className="relative min-h-screen w-full overflow-hidden font-sans">
      {/* FULL-SCREEN BACKGROUND IMAGE */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${schoolImage})` }}
      />

      {/* GRADIENT OVERLAY */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/50 to-black/20" />

      {/* CONTENT LAYER */}
      <div className="relative z-10 flex min-h-screen w-full flex-col lg:flex-row">
        {/* LEFT SIDE — BRANDING / TEXT */}
        <section className="flex flex-1 flex-col justify-start px-6 py-12 sm:px-12">
          <div className="max-w-xl">
            <div className="mb-6 h-1 w-16 rounded-full bg-[#E87518]" />

            <p className="text-xs font-semibold tracking-[0.3em] text-orange-300 sm:text-sm">
              BUILDING KNOWLEDGE. SHAPING FUTURES.
            </p>

            <h1 className="mt-5 text-2xl font-extrabold leading-tight tracking-tight text-white drop-shadow-lg sm:text-5xl lg:text-6xl">
              Welcome back !!
            </h1>

            {/* Decorative badge */}
            <div className="mt-8 inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2 backdrop-blur-sm">
              <ShieldCheck size={18} className="text-orange-300" />
              <span className="text-sm font-medium text-white/90">
                Secure &amp; Trusted Portal
              </span>
            </div>
          </div>
        </section>

        {/* RIGHT SIDE — LOGIN CARD */}
        <section className="flex items-center justify-center px-4 py-10 sm:px-8 lg:w-[46%] lg:justify-end lg:px-12">
          <div className="w-full max-w-[460px] rounded-[24px] border border-white/40 bg-white/95 px-6 py-8 shadow-[0_25px_70px_rgba(0,0,0,0.35)] backdrop-blur-md sm:px-9 sm:py-9">
            {/* Logo */}
            <div className="mb-4 flex justify-center">
              <div className="relative flex h-20 w-24 items-center justify-center text-[#E87518]">
                <BookOpen size={54} strokeWidth={1.5} />

                <Star
                  size={18}
                  fill="currentColor"
                  className="absolute left-1/2 top-0 -translate-x-1/2"
                />

                <span className="absolute -left-1 bottom-1 rotate-[-35deg] text-2xl">
                  ❧
                </span>

                <span className="absolute -right-1 bottom-1 -scale-x-100 rotate-[-35deg] text-2xl">
                  ❧
                </span>
              </div>
            </div>

            {/* Heading */}
            <div className="mb-7 text-center">
              <h2 className="text-xl font-extrabold tracking-tight text-[#C85A0A] sm:text-2xl">
                School Management System
              </h2>

              <p className="mt-1.5 text-sm text-gray-500 sm:text-base">
                Enter your username and password to continue
              </p>
            </div>

            {/* Login Form */}
            <form onSubmit={handleSubmit}>
              {/* Username */}
              <div className="mb-4">
                <label
                  htmlFor="name"
                  className="mb-1.5 block text-sm font-semibold text-gray-700"
                >
                  Username
                </label>

                <div className="flex h-[52px] items-center gap-3 rounded-xl border border-gray-200 bg-white px-4 transition-all focus-within:border-[#E87518] focus-within:ring-4 focus-within:ring-[#E87518]/10">
                  <UserRound size={19} className="shrink-0 text-gray-400" />

                  <input
                    id="name"
                    type="text"
                    name="name"
                    placeholder="Enter your username"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    autoComplete="username"
                    className="h-full w-full bg-transparent text-sm text-gray-800 outline-none placeholder:text-gray-400 sm:text-base"
                  />
                </div>
              </div>

              {/* Password */}
              <div>
                <label
                  htmlFor="password"
                  className="mb-1.5 block text-sm font-semibold text-gray-700"
                >
                  Password
                </label>

                <div className="flex h-[52px] items-center gap-3 rounded-xl border border-gray-200 bg-white px-4 transition-all focus-within:border-[#E87518] focus-within:ring-4 focus-within:ring-[#E87518]/10">
                  <LockKeyhole size={19} className="shrink-0 text-gray-400" />

                  <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    name="password"
                    placeholder="Enter your password"
                    value={formData.password}
                    onChange={handleChange}
                    required
                    autoComplete="current-password"
                    className="h-full w-full bg-transparent text-sm text-gray-800 outline-none placeholder:text-gray-400 sm:text-base"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="shrink-0 text-gray-400 transition-colors hover:text-[#E87518]"
                    aria-label={
                      showPassword ? "Hide password" : "Show password"
                    }
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>

              {/* Error Message */}
              {error && (
                <div className="mt-3 rounded-lg border border-red-200 bg-red-50 px-3 py-2.5 text-sm font-medium text-red-600">
                  {error}
                </div>
              )}

              {/* Remember / Forgot */}
              <div className="mb-5 mt-4 flex items-center justify-between gap-3">
                <label className="flex cursor-pointer items-center gap-2 text-sm text-gray-700">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="h-[17px] w-[17px] cursor-pointer accent-[#E87518]"
                  />
                  Remember Me
                </label>

                <a
                  href="/forgot-password"
                  className="text-sm font-semibold text-slate-900 transition-colors hover:text-[#A84305] hover:underline"
                >
                  Forgot Password?
                </a>
              </div>

              {/* Login Button */}
              <button
                type="submit"
                className="group flex h-[52px] w-full items-center justify-center gap-2 rounded-xl bg-[#E87518] text-base font-bold text-white transition-all duration-200 hover:bg-[#C85A0A] active:scale-[0.99]"
              >
                Login
                <ArrowRight
                  size={19}
                  className="transition-transform duration-200 group-hover:translate-x-1"
                />
              </button>
            </form>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Login;
