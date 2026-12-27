import React, { useState } from "react";
import {
  Settings,
  UserRound,
  LockKeyhole,
  Bell,
  SlidersHorizontal,
  Camera,
  Save,
  Eye,
  EyeOff,
  Mail,
  Phone,
  MapPin,
  BookOpen,
  ShieldCheck,
  CheckCircle2,
  Trash2,
  Globe,
  Moon,
  Sun,
  Monitor,
  MessageSquare,
  Calendar,
  FileText,
} from "lucide-react";

/* ---------------- COMPONENT ---------------- */
const SettingsPage = () => {
  const [activeTab, setActiveTab] = useState("profile");
  const [showPassword, setShowPassword] = useState(false);
  const [saved, setSaved] = useState(false);

  /* ---- profile state ---- */
  const [profile, setProfile] = useState({
    name: "Mrs. Sharma",
    email: "sharma.teacher@school.edu",
    phone: "+91 98765 43210",
    subject: "Mathematics",
    department: "Science & Math",
    address: "School Campus, Block A",
    bio: "Mathematics teacher with 8+ years of experience. Passionate about making math engaging for students.",
  });

  /* ---- security state ---- */
  const [security, setSecurity] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
    twoFactor: false,
  });

  /* ---- notifications state ---- */
  const [notifications, setNotifications] = useState({
    emailNotices: true,
    emailMessages: true,
    emailAttendance: false,
    pushNotices: true,
    pushMessages: true,
    pushAttendance: true,
    smsAlerts: false,
  });

  /* ---- preferences state ---- */
  const [preferences, setPreferences] = useState({
    theme: "light",
    language: "English",
    timezone: "Asia/Kolkata (IST)",
    dateFormat: "DD/MM/YYYY",
    defaultClass: "Class 10 - A",
  });

  const tabs = [
    { id: "profile", label: "Profile", icon: UserRound },
    { id: "security", label: "Security", icon: LockKeyhole },
    { id: "notifications", label: "Notifications", icon: Bell },
    { id: "preferences", label: "Preferences", icon: SlidersHorizontal },
  ];

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
    // Connect your update API here
    console.log({ profile, security, notifications, preferences });
  };

  /* ---- reusable toggle ---- */
  const Toggle = ({ checked, onChange }) => (
    <button
      type="button"
      onClick={() => onChange(!checked)}
      className={`relative h-6 w-11 shrink-0 rounded-full transition-colors ${
        checked ? "bg-[#E87518]" : "bg-gray-300"
      }`}
      aria-pressed={checked}
    >
      <span
        className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform ${
          checked ? "translate-x-5.5 left-0.5" : "left-0.5"
        }`}
        style={{ transform: checked ? "translateX(22px)" : "translateX(0)" }}
      />
    </button>
  );

  return (
    <div className="min-h-screen w-full bg-[#FFF7ED] px-4 py-6 font-sans sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        {/* ---------- HEADER ---------- */}
        <header className="mb-7">
          <div className="flex items-center gap-2 text-sm font-semibold text-[#D9660D]">
            <Settings size={16} />
            Teacher Panel
          </div>
          <h1 className="mt-1 text-2xl font-extrabold tracking-tight text-gray-900 sm:text-3xl">
            Settings
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            Manage your profile, security, notifications and preferences.
          </p>
        </header>

        {/* ---------- SAVED TOAST ---------- */}
        {saved && (
          <div className="mb-5 flex items-center gap-2.5 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-700 shadow-sm">
            <CheckCircle2 size={18} />
            Settings saved successfully!
          </div>
        )}

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[260px_1fr]">
          {/* ---------- SIDEBAR TABS ---------- */}
          <aside className="rounded-2xl border border-orange-100 bg-white p-3 shadow-sm">
            <nav className="space-y-1">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex w-full items-center gap-3 rounded-xl px-3.5 py-3 text-sm font-semibold transition-all ${
                      active
                        ? "bg-[#E87518] text-white shadow-sm"
                        : "text-gray-600 hover:bg-orange-50 hover:text-[#C85A0A]"
                    }`}
                  >
                    <Icon size={18} />
                    {tab.label}
                  </button>
                );
              })}
            </nav>

            {/* account card */}
            <div className="mt-4 rounded-xl border border-orange-100 bg-orange-50/60 p-3.5 text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#E87518] text-lg font-bold text-white">
                MS
              </div>
              <p className="mt-2 truncate text-sm font-bold text-gray-900">
                {profile.name}
              </p>
              <p className="truncate text-xs text-gray-500">{profile.subject}</p>
            </div>
          </aside>

          {/* ---------- MAIN PANEL ---------- */}
          <section className="rounded-2xl border border-orange-100 bg-white p-5 shadow-sm sm:p-6">
            {/* ================= PROFILE ================= */}
            {activeTab === "profile" && (
              <div>
                <h2 className="text-lg font-bold text-gray-900">
                  Profile Information
                </h2>
                <p className="mt-0.5 text-sm text-gray-500">
                  Update your personal details and profile picture.
                </p>

                {/* avatar */}
                <div className="mt-6 flex flex-col items-center gap-4 sm:flex-row">
                  <div className="relative">
                    <div className="flex h-24 w-24 items-center justify-center rounded-full bg-orange-100 text-3xl font-bold text-[#C85A0A]">
                      MS
                    </div>
                    <button
                      type="button"
                      className="absolute bottom-0 right-0 flex h-8 w-8 items-center justify-center rounded-full bg-[#E87518] text-white shadow-md transition-colors hover:bg-[#C85A0A]"
                      aria-label="Change photo"
                    >
                      <Camera size={15} />
                    </button>
                  </div>

                  <div className="text-center sm:text-left">
                    <p className="text-sm font-bold text-gray-900">
                      Profile Photo
                    </p>
                    <p className="mt-0.5 text-xs text-gray-500">
                      JPG or PNG, max 2 MB
                    </p>
                    <div className="mt-2 flex justify-center gap-2 sm:justify-start">
                      <button className="rounded-lg border border-orange-200 bg-orange-50 px-3 py-1.5 text-xs font-semibold text-[#C85A0A] hover:bg-orange-100">
                        Upload
                      </button>
                      <button className="rounded-lg px-3 py-1.5 text-xs font-semibold text-gray-400 hover:text-red-500">
                        Remove
                      </button>
                    </div>
                  </div>
                </div>

                {/* fields */}
                <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-sm font-semibold text-gray-700">
                      Full Name
                    </label>
                    <div className="flex h-11 items-center gap-2.5 rounded-xl border border-gray-200 px-3.5 focus-within:border-[#E87518] focus-within:ring-2 focus-within:ring-[#E87518]/10">
                      <UserRound size={17} className="text-gray-400" />
                      <input
                        value={profile.name}
                        onChange={(e) =>
                          setProfile({ ...profile, name: e.target.value })
                        }
                        className="w-full bg-transparent text-sm outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="mb-1.5 block text-sm font-semibold text-gray-700">
                      Email
                    </label>
                    <div className="flex h-11 items-center gap-2.5 rounded-xl border border-gray-200 px-3.5 focus-within:border-[#E87518] focus-within:ring-2 focus-within:ring-[#E87518]/10">
                      <Mail size={17} className="text-gray-400" />
                      <input
                        type="email"
                        value={profile.email}
                        onChange={(e) =>
                          setProfile({ ...profile, email: e.target.value })
                        }
                        className="w-full bg-transparent text-sm outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="mb-1.5 block text-sm font-semibold text-gray-700">
                      Phone
                    </label>
                    <div className="flex h-11 items-center gap-2.5 rounded-xl border border-gray-200 px-3.5 focus-within:border-[#E87518] focus-within:ring-2 focus-within:ring-[#E87518]/10">
                      <Phone size={17} className="text-gray-400" />
                      <input
                        value={profile.phone}
                        onChange={(e) =>
                          setProfile({ ...profile, phone: e.target.value })
                        }
                        className="w-full bg-transparent text-sm outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="mb-1.5 block text-sm font-semibold text-gray-700">
                      Subject
                    </label>
                    <div className="flex h-11 items-center gap-2.5 rounded-xl border border-gray-200 px-3.5 focus-within:border-[#E87518] focus-within:ring-2 focus-within:ring-[#E87518]/10">
                      <BookOpen size={17} className="text-gray-400" />
                      <input
                        value={profile.subject}
                        onChange={(e) =>
                          setProfile({ ...profile, subject: e.target.value })
                        }
                        className="w-full bg-transparent text-sm outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="mb-1.5 block text-sm font-semibold text-gray-700">
                      Department
                    </label>
                    <input
                      value={profile.department}
                      onChange={(e) =>
                        setProfile({ ...profile, department: e.target.value })
                      }
                      className="h-11 w-full rounded-xl border border-gray-200 px-3.5 text-sm outline-none focus:border-[#E87518] focus:ring-2 focus:ring-[#E87518]/10"
                    />
                  </div>

                  <div>
                    <label className="mb-1.5 block text-sm font-semibold text-gray-700">
                      Address
                    </label>
                    <div className="flex h-11 items-center gap-2.5 rounded-xl border border-gray-200 px-3.5 focus-within:border-[#E87518] focus-within:ring-2 focus-within:ring-[#E87518]/10">
                      <MapPin size={17} className="text-gray-400" />
                      <input
                        value={profile.address}
                        onChange={(e) =>
                          setProfile({ ...profile, address: e.target.value })
                        }
                        className="w-full bg-transparent text-sm outline-none"
                      />
                    </div>
                  </div>
                </div>

                <div className="mt-4">
                  <label className="mb-1.5 block text-sm font-semibold text-gray-700">
                    Bio
                  </label>
                  <textarea
                    rows={3}
                    value={profile.bio}
                    onChange={(e) =>
                      setProfile({ ...profile, bio: e.target.value })
                    }
                    className="w-full resize-none rounded-xl border border-gray-200 px-3.5 py-3 text-sm outline-none focus:border-[#E87518] focus:ring-2 focus:ring-[#E87518]/10"
                  />
                </div>
              </div>
            )}

            {/* ================= SECURITY ================= */}
            {activeTab === "security" && (
              <div>
                <h2 className="text-lg font-bold text-gray-900">
                  Password &amp; Security
                </h2>
                <p className="mt-0.5 text-sm text-gray-500">
                  Keep your account secure by updating your password regularly.
                </p>

                <div className="mt-6 space-y-4">
                  <div>
                    <label className="mb-1.5 block text-sm font-semibold text-gray-700">
                      Current Password
                    </label>
                    <div className="flex h-11 items-center gap-2.5 rounded-xl border border-gray-200 px-3.5 focus-within:border-[#E87518] focus-within:ring-2 focus-within:ring-[#E87518]/10">
                      <LockKeyhole size={17} className="text-gray-400" />
                      <input
                        type={showPassword ? "text" : "password"}
                        value={security.currentPassword}
                        onChange={(e) =>
                          setSecurity({
                            ...security,
                            currentPassword: e.target.value,
                          })
                        }
                        placeholder="Enter current password"
                        className="w-full bg-transparent text-sm outline-none placeholder:text-gray-400"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="mb-1.5 block text-sm font-semibold text-gray-700">
                      New Password
                    </label>
                    <div className="flex h-11 items-center gap-2.5 rounded-xl border border-gray-200 px-3.5 focus-within:border-[#E87518] focus-within:ring-2 focus-within:ring-[#E87518]/10">
                      <LockKeyhole size={17} className="text-gray-400" />
                      <input
                        type={showPassword ? "text" : "password"}
                        value={security.newPassword}
                        onChange={(e) =>
                          setSecurity({
                            ...security,
                            newPassword: e.target.value,
                          })
                        }
                        placeholder="Enter new password"
                        className="w-full bg-transparent text-sm outline-none placeholder:text-gray-400"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="text-gray-400 hover:text-[#E87518]"
                        aria-label="Toggle password visibility"
                      >
                        {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                      </button>
                    </div>
                  </div>

                  <div>
                    <label className="mb-1.5 block text-sm font-semibold text-gray-700">
                      Confirm New Password
                    </label>
                    <div className="flex h-11 items-center gap-2.5 rounded-xl border border-gray-200 px-3.5 focus-within:border-[#E87518] focus-within:ring-2 focus-within:ring-[#E87518]/10">
                      <LockKeyhole size={17} className="text-gray-400" />
                      <input
                        type={showPassword ? "text" : "password"}
                        value={security.confirmPassword}
                        onChange={(e) =>
                          setSecurity({
                            ...security,
                            confirmPassword: e.target.value,
                          })
                        }
                        placeholder="Confirm new password"
                        className="w-full bg-transparent text-sm outline-none placeholder:text-gray-400"
                      />
                    </div>
                  </div>

                  {/* 2FA */}
                  <div className="flex items-center justify-between rounded-xl border border-orange-100 bg-orange-50/50 px-4 py-3.5">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-100 text-[#C85A0A]">
                        <ShieldCheck size={20} />
                      </div>
                      <div>
                        <p className="text-sm font-bold text-gray-900">
                          Two-Factor Authentication
                        </p>
                        <p className="text-xs text-gray-500">
                          Add an extra layer of security to your account
                        </p>
                      </div>
                    </div>
                    <Toggle
                      checked={security.twoFactor}
                      onChange={(v) => setSecurity({ ...security, twoFactor: v })}
                    />
                  </div>
                </div>

                {/* danger zone */}
                <div className="mt-8 rounded-xl border border-red-200 bg-red-50/50 p-4">
                  <div className="flex items-center gap-2 text-sm font-bold text-red-700">
                    <Trash2 size={16} />
                    Danger Zone
                  </div>
                  <p className="mt-1 text-xs text-red-600/80">
                    Once you delete your account, there is no going back.
                  </p>
                  <button className="mt-3 rounded-lg border border-red-300 bg-white px-4 py-2 text-xs font-semibold text-red-600 transition-colors hover:bg-red-100">
                    Delete Account
                  </button>
                </div>
              </div>
            )}

            {/* ================= NOTIFICATIONS ================= */}
            {activeTab === "notifications" && (
              <div>
                <h2 className="text-lg font-bold text-gray-900">
                  Notification Preferences
                </h2>
                <p className="mt-0.5 text-sm text-gray-500">
                  Choose how you want to be notified about school activity.
                </p>

                <div className="mt-6 space-y-6">
                  {/* email */}
                  <div>
                    <h3 className="mb-3 flex items-center gap-2 text-sm font-bold text-gray-800">
                      <Mail size={16} className="text-[#E87518]" />
                      Email Notifications
                    </h3>
                    <div className="space-y-2.5">
                      {[
                        { key: "emailNotices", label: "New notices & announcements" },
                        { key: "emailMessages", label: "Parent / student messages" },
                        { key: "emailAttendance", label: "Attendance alerts" },
                      ].map((item) => (
                        <div
                          key={item.key}
                          className="flex items-center justify-between rounded-xl border border-gray-100 px-4 py-3"
                        >
                          <span className="text-sm text-gray-700">{item.label}</span>
                          <Toggle
                            checked={notifications[item.key]}
                            onChange={(v) =>
                              setNotifications({ ...notifications, [item.key]: v })
                            }
                          />
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* push */}
                  <div>
                    <h3 className="mb-3 flex items-center gap-2 text-sm font-bold text-gray-800">
                      <MessageSquare size={16} className="text-[#E87518]" />
                      Push Notifications
                    </h3>
                    <div className="space-y-2.5">
                      {[
                        { key: "pushNotices", label: "New notices & announcements" },
                        { key: "pushMessages", label: "Parent / student messages" },
                        { key: "pushAttendance", label: "Attendance alerts" },
                      ].map((item) => (
                        <div
                          key={item.key}
                          className="flex items-center justify-between rounded-xl border border-gray-100 px-4 py-3"
                        >
                          <span className="text-sm text-gray-700">{item.label}</span>
                          <Toggle
                            checked={notifications[item.key]}
                            onChange={(v) =>
                              setNotifications({ ...notifications, [item.key]: v })
                            }
                          />
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* sms */}
                  <div className="flex items-center justify-between rounded-xl border border-gray-100 px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-50 text-[#E87518]">
                        <Phone size={18} />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-gray-800">
                          SMS Alerts
                        </p>
                        <p className="text-xs text-gray-500">
                          Receive important alerts via SMS
                        </p>
                      </div>
                    </div>
                    <Toggle
                      checked={notifications.smsAlerts}
                      onChange={(v) =>
                        setNotifications({ ...notifications, smsAlerts: v })
                      }
                    />
                  </div>
                </div>
              </div>
            )}

            {/* ================= PREFERENCES ================= */}
            {activeTab === "preferences" && (
              <div>
                <h2 className="text-lg font-bold text-gray-900">
                  App Preferences
                </h2>
                <p className="mt-0.5 text-sm text-gray-500">
                  Customize how the dashboard looks and behaves.
                </p>

                <div className="mt-6 space-y-5">
                  {/* theme */}
                  <div>
                    <label className="mb-2 block text-sm font-semibold text-gray-700">
                      Theme
                    </label>
                    <div className="grid grid-cols-3 gap-3">
                      {[
                        { id: "light", label: "Light", icon: Sun },
                        { id: "dark", label: "Dark", icon: Moon },
                        { id: "system", label: "System", icon: Monitor },
                      ].map((t) => {
                        const Icon = t.icon;
                        const active = preferences.theme === t.id;
                        return (
                          <button
                            key={t.id}
                            type="button"
                            onClick={() =>
                              setPreferences({ ...preferences, theme: t.id })
                            }
                            className={`flex flex-col items-center gap-2 rounded-xl border px-3 py-4 text-xs font-semibold transition-all ${
                              active
                                ? "border-[#E87518] bg-orange-50 text-[#C85A0A] ring-2 ring-[#E87518]/15"
                                : "border-gray-200 text-gray-500 hover:border-orange-200 hover:bg-orange-50/40"
                            }`}
                          >
                            <Icon size={20} />
                            {t.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-1.5 block text-sm font-semibold text-gray-700">
                        Language
                      </label>
                      <div className="flex h-11 items-center gap-2.5 rounded-xl border border-gray-200 px-3.5 focus-within:border-[#E87518]">
                        <Globe size={17} className="text-gray-400" />
                        <select
                          value={preferences.language}
                          onChange={(e) =>
                            setPreferences({
                              ...preferences,
                              language: e.target.value,
                            })
                          }
                          className="w-full bg-transparent text-sm outline-none"
                        >
                          <option>English</option>
                          <option>Hindi</option>
                          <option>Nepali</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="mb-1.5 block text-sm font-semibold text-gray-700">
                        Timezone
                      </label>
                      <div className="flex h-11 items-center gap-2.5 rounded-xl border border-gray-200 px-3.5 focus-within:border-[#E87518]">
                        <Globe size={17} className="text-gray-400" />
                        <select
                          value={preferences.timezone}
                          onChange={(e) =>
                            setPreferences({
                              ...preferences,
                              timezone: e.target.value,
                            })
                          }
                          className="w-full bg-transparent text-sm outline-none"
                        >
                          <option>Asia/Kolkata (IST)</option>
                          <option>Asia/Kathmandu (NPT)</option>
                          <option>UTC</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="mb-1.5 block text-sm font-semibold text-gray-700">
                        Date Format
                      </label>
                      <div className="flex h-11 items-center gap-2.5 rounded-xl border border-gray-200 px-3.5 focus-within:border-[#E87518]">
                        <Calendar size={17} className="text-gray-400" />
                        <select
                          value={preferences.dateFormat}
                          onChange={(e) =>
                            setPreferences({
                              ...preferences,
                              dateFormat: e.target.value,
                            })
                          }
                          className="w-full bg-transparent text-sm outline-none"
                        >
                          <option>DD/MM/YYYY</option>
                          <option>MM/DD/YYYY</option>
                          <option>YYYY-MM-DD</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="mb-1.5 block text-sm font-semibold text-gray-700">
                        Default Class
                      </label>
                      <div className="flex h-11 items-center gap-2.5 rounded-xl border border-gray-200 px-3.5 focus-within:border-[#E87518]">
                        <BookOpen size={17} className="text-gray-400" />
                        <select
                          value={preferences.defaultClass}
                          onChange={(e) =>
                            setPreferences({
                              ...preferences,
                              defaultClass: e.target.value,
                            })
                          }
                          className="w-full bg-transparent text-sm outline-none"
                        >
                          <option>Class 10 - A</option>
                          <option>Class 10 - B</option>
                          <option>Class 9 - A</option>
                          <option>Class 9 - B</option>
                        </select>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* ---------- SAVE BUTTON ---------- */}
            <div className="mt-8 flex justify-end border-t border-gray-100 pt-5">
              <button
                onClick={handleSave}
                className="inline-flex h-11 items-center gap-2 rounded-xl bg-[#E87518] px-6 text-sm font-bold text-white transition-all hover:bg-[#C85A0A] active:scale-[0.98]"
              >
                <Save size={17} />
                Save Changes
              </button>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default SettingsPage;