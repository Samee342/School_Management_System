import React, { useState } from "react";
import {
  Settings as SettingsIcon,
  Building2,
  Bell,
  ShieldCheck,
  LockKeyhole,
  Monitor,
  FileText,
  Save,
  CheckCircle2,
  AlertCircle,
  Globe,
  Mail,
  Phone,
  MapPin,
  CalendarDays,
  Users,
  X,
  ExternalLink,
} from "lucide-react";

import { useWorkspaceData } from "../WorkspaceControls";
import { licenseCapacity } from "../portfolio";
import { workspaceDefaults } from "../workspace-data";

const profileFields = [
  { name: "name", label: "Company name", required: true },
  { name: "registration", label: "Business registration number" },
  { name: "email", label: "Contact email", type: "email" },
  { name: "phone", label: "Contact phone", type: "tel" },
  { name: "address", label: "Registered address", type: "textarea" },
  {
    name: "timezone",
    label: "Timezone",
    options: ["Asia/Kathmandu", "UTC"],
  },
  {
    name: "language",
    label: "Default language",
    options: ["English", "Nepali"],
  },
];

const notificationFields = [
  {
    name: "renewals",
    label: "Subscription renewal alerts",
    description: "Upcoming school expiry reminders",
  },
  {
    name: "payments",
    label: "Payment reminders",
    description: "Unpaid invoices and payment updates",
  },
  {
    name: "support",
    label: "Support ticket updates",
    description: "New messages and status changes",
  },
];

const inputClass =
  "w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-orange-500 focus:ring-2 focus:ring-orange-100";

function FormField({ field, value, onChange }) {
  const { name, label, type, options, required } = field;

  return (
    <div className={name === "address" ? "sm:col-span-2" : ""}>
      <label
        htmlFor={name}
        className="mb-1.5 block text-sm font-semibold text-slate-700"
      >
        {label}
        {required && <span className="ml-1 text-red-500">*</span>}
      </label>

      {options ? (
        <select
          id={name}
          name={name}
          value={value ?? ""}
          onChange={onChange}
          required={required}
          className={inputClass}
        >
          {options.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      ) : type === "textarea" ? (
        <textarea
          id={name}
          name={name}
          value={value ?? ""}
          onChange={onChange}
          required={required}
          rows={3}
          placeholder={`Enter ${label.toLowerCase()}`}
          className={`${inputClass} resize-y`}
        />
      ) : (
        <input
          id={name}
          name={name}
          type={type || "text"}
          value={value ?? ""}
          onChange={onChange}
          required={required}
          placeholder={`Enter ${label.toLowerCase()}`}
          className={inputClass}
        />
      )}
    </div>
  );
}

function SectionCard({ title, description, icon: Icon, children }) {
  return (
    <section className="overflow-hidden rounded-xl border border-slate-200 bg-white">
      <div className="flex items-center gap-3 border-b border-slate-200 px-5 py-4">
        <div className="rounded-lg bg-orange-50 p-2.5 text-orange-600">
          <Icon size={19} />
        </div>

        <div>
          <h2 className="font-bold text-slate-900">{title}</h2>
          {description && (
            <p className="mt-0.5 text-xs text-slate-500">{description}</p>
          )}
        </div>
      </div>

      <div className="p-5">{children}</div>
    </section>
  );
}

function NotificationToggle({ name, label, description, checked, onChange }) {
  return (
    <label className="flex cursor-pointer items-center justify-between gap-4 py-4 first:pt-0 last:pb-0">
      <span className="min-w-0">
        <span className="block text-sm font-semibold text-slate-800">
          {label}
        </span>
        <span className="mt-1 block text-xs leading-5 text-slate-500">
          {description}
        </span>
      </span>

      <span className="flex shrink-0 items-center gap-3">
        <span className="hidden text-xs font-medium text-slate-500 sm:inline">
          {checked ? "Enabled" : "Disabled"}
        </span>

        <span className="relative inline-flex">
          <input
            type="checkbox"
            name={name}
            checked={checked}
            onChange={onChange}
            className="peer sr-only"
          />

          <span className="h-6 w-11 rounded-full bg-slate-300 transition peer-checked:bg-orange-500 peer-focus-visible:ring-4 peer-focus-visible:ring-orange-100" />

          <span className="absolute left-1 top-1 h-4 w-4 rounded-full bg-white shadow-sm transition peer-checked:translate-x-5" />
        </span>
      </span>
    </label>
  );
}

function InfoRow({ label, children }) {
  return (
    <div className="flex flex-col gap-1 border-b border-slate-100 py-3 last:border-b-0 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
      <dt className="text-sm text-slate-600">{label}</dt>
      <dd className="text-sm font-semibold text-slate-800">{children}</dd>
    </div>
  );
}

function InfoDialog({ title, onClose, children }) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-md overflow-hidden rounded-xl bg-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
          <h2 className="text-lg font-bold text-slate-900">{title}</h2>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="rounded-lg p-2 text-slate-500 transition hover:bg-slate-100 hover:text-slate-800"
          >
            <X size={19} />
          </button>
        </div>

        <div className="p-5">{children}</div>

        <div className="flex justify-end border-t border-slate-200 bg-slate-50 px-5 py-4">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg bg-orange-500 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-orange-600"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

export function Settings() {
  const [settings, saveSettings] = useWorkspaceData(
    "settings",
    workspaceDefaults,
  );

  const [dialog, setDialog] = useState("");
  const [notice, setNotice] = useState("");
  const [error, setError] = useState("");

  const [profile, setProfile] = useState(() =>
    Object.fromEntries(
      profileFields.map(({ name }) => [name, settings[name] ?? ""]),
    ),
  );

  const [notifications, setNotifications] = useState(() =>
    Object.fromEntries(
      notificationFields.map(({ name }) => [name, Boolean(settings[name])]),
    ),
  );

  function updateProfile(name, value) {
    setProfile((current) => ({
      ...current,
      [name]: value,
    }));

    setNotice("");
    setError("");
  }

  function updateNotification(name, checked) {
    setNotifications((current) => ({
      ...current,
      [name]: checked,
    }));

    setNotice("");
    setError("");
  }

  function save(event) {
    event.preventDefault();

    const normalizedProfile = Object.fromEntries(
      profileFields.map(({ name }) => [
        name,
        String(profile[name] ?? "").trim(),
      ]),
    );

    try {
      if (!normalizedProfile.name) {
        throw new Error("Enter a company name.");
      }

      if (
        normalizedProfile.email &&
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedProfile.email)
      ) {
        throw new Error("Enter a valid contact email address.");
      }

      saveSettings({
        ...normalizedProfile,
        ...notifications,
      });

      setError("");
      setNotice("Workspace settings saved in this browser.");
    } catch (failure) {
      setNotice("");
      setError(failure.message || "Unable to save workspace settings.");
    }
  }

  return (
    <div className="min-h-screen space-y-6 bg-slate-50 p-4 text-slate-900 sm:p-6 lg:p-8">
      {/* Page heading */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <div className="flex items-center gap-2">
            <div className="rounded-lg bg-orange-100 p-2 text-orange-600">
              <SettingsIcon size={21} />
            </div>

            <h1 className="text-2xl font-bold tracking-tight text-slate-900">
              Settings
            </h1>
          </div>

          <p className="mt-2 text-sm text-slate-600">
            Manage your partner profile, notification preferences, and account
            information.
          </p>
        </div>

        <button
          type="submit"
          form="settings-form"
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-orange-500 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-orange-600"
        >
          <Save size={17} />
          Save changes
        </button>
      </div>

      <div className="grid grid-cols-1 items-start gap-6 xl:grid-cols-[1.55fr_1fr]">
        {/* Left column */}
        <form id="settings-form" onSubmit={save} className="space-y-6">
          {/* Organization profile */}
          <SectionCard
            title="Organization profile"
            description="Your reseller business and contact information."
            icon={Building2}
          >
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              {profileFields.map((field) => (
                <FormField
                  key={field.name}
                  field={field}
                  value={profile[field.name]}
                  onChange={(event) =>
                    updateProfile(field.name, event.target.value)
                  }
                />
              ))}
            </div>
          </SectionCard>

          {/* Notifications */}
          <SectionCard
            title="Notifications"
            description="Choose which workspace updates you want to receive."
            icon={Bell}
          >
            <div className="divide-y divide-slate-100">
              {notificationFields.map((field) => (
                <NotificationToggle
                  key={field[0] || field.name}
                  {...field}
                  checked={Boolean(notifications[field.name])}
                  onChange={(event) =>
                    updateNotification(field.name, event.target.checked)
                  }
                />
              ))}
            </div>
          </SectionCard>

          {/* Feedback */}
          {notice && (
            <div
              role="status"
              className="flex items-start gap-2 rounded-lg border border-emerald-200 bg-emerald-50 p-3 text-sm text-emerald-700"
            >
              <CheckCircle2 size={18} className="mt-0.5 shrink-0" />
              {notice}
            </div>
          )}

          {error && (
            <div
              role="alert"
              className="flex items-start gap-2 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700"
            >
              <AlertCircle size={18} className="mt-0.5 shrink-0" />
              {error}
            </div>
          )}
        </form>

        {/* Right column */}
        <div className="space-y-6">
          {/* Account security */}
          <SectionCard
            title="Account security"
            description="Manage your account access and security."
            icon={ShieldCheck}
          >
            <div className="divide-y divide-slate-100">
              <div className="flex items-start gap-3 py-3 first:pt-0">
                <div className="rounded-lg bg-slate-100 p-2 text-slate-600">
                  <ShieldCheck size={17} />
                </div>

                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold text-slate-800">
                    Two-factor authentication
                  </p>
                  <p className="mt-1 text-xs leading-5 text-slate-500">
                    Managed by your identity provider.
                  </p>
                  <span className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-emerald-700">
                    <CheckCircle2 size={13} />
                    Provider managed
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-3 py-3">
                <div className="rounded-lg bg-slate-100 p-2 text-slate-600">
                  <LockKeyhole size={17} />
                </div>

                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold text-slate-800">
                    Password
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    Manage your account password.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setDialog("Password settings")}
                  className="shrink-0 text-xs font-semibold text-orange-600 transition hover:text-orange-700"
                >
                  View settings
                </button>
              </div>

              <div className="flex items-center gap-3 py-3 last:pb-0">
                <div className="rounded-lg bg-slate-100 p-2 text-slate-600">
                  <Monitor size={17} />
                </div>

                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold text-slate-800">
                    Active sessions
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    Review devices signed into your account.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setDialog("Account sessions")}
                  className="shrink-0 text-xs font-semibold text-orange-600 transition hover:text-orange-700"
                >
                  View sessions
                </button>
              </div>
            </div>
          </SectionCard>

          {/* Reseller contract */}
          <SectionCard
            title="Reseller contract"
            description="Your current partner subscription."
            icon={FileText}
          >
            <div className="rounded-lg border border-orange-200 bg-orange-50 p-4">
              <p className="text-xs font-semibold uppercase tracking-wide text-orange-700">
                Current partner plan
              </p>

              <h3 className="mt-1 text-xl font-bold text-slate-900">
                Business Partner
              </h3>

              <p className="mt-1 text-xs text-slate-600">
                Annual reseller subscription
              </p>
            </div>

            <dl className="mt-3 divide-y divide-slate-100">
              <InfoRow label="Subscription cycle">Annual</InfoRow>

              <InfoRow label="License capacity">
                <span className="inline-flex items-center gap-1.5">
                  <Users size={15} className="text-slate-400" />
                  {licenseCapacity} schools
                </span>
              </InfoRow>

              <InfoRow label="Renewal status">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700">
                  <CheckCircle2 size={13} />
                  Active
                </span>
              </InfoRow>
            </dl>

            <a
              href="#licenses"
              className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-lg border border-orange-300 bg-white px-4 py-2.5 text-sm font-semibold text-orange-700 transition hover:bg-orange-50"
            >
              Manage license plan
              <ExternalLink size={15} />
            </a>
          </SectionCard>
        </div>
      </div>

      {/* Account dialogs */}
      {dialog && (
        <InfoDialog title={dialog} onClose={() => setDialog("")}>
          <div className="flex items-start gap-3 rounded-lg border border-orange-200 bg-orange-50 p-4">
            {dialog === "Password settings" ? (
              <LockKeyhole
                size={20}
                className="mt-0.5 shrink-0 text-orange-600"
              />
            ) : (
              <Monitor size={20} className="mt-0.5 shrink-0 text-orange-600" />
            )}

            <p className="text-sm leading-6 text-slate-700">
              {dialog === "Password settings"
                ? "Open your identity provider account to manage your password. Password changes are not available in this demo workspace."
                : "Your identity provider lists the devices and sessions signed in to your account. Session management is not connected in this demo workspace."}
            </p>
          </div>
        </InfoDialog>
      )}
    </div>
  );
}
