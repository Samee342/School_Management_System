import React, { useState } from "react";
import {
  School,
  Palette,
  Upload,
  Image as ImageIcon,
  CheckCircle2,
  AlertCircle,
  Eye,
  Mail,
  Phone,
  X,
  Save,
} from "lucide-react";

import { useWorkspaceData } from "../WorkspaceControls";
import { brandDefaults } from "../workspace-data";

function BrandPreview({ brand }) {
  return (
    <div
      className="overflow-hidden rounded-xl border border-slate-300 bg-white"
      style={{
        "--preview-primary": brand.primary,
        "--preview-sidebar": brand.sidebar,
      }}
    >
      {/* Preview header */}
      <header
        className="flex min-h-[65px] items-center gap-3 border-b border-slate-200 px-4"
        style={{ backgroundColor: brand.primary }}
      >
        <div className="flex h-9 w-9 items-center justify-center overflow-hidden rounded-lg bg-white/20">
          {brand.logo ? (
            <img
              src={brand.logo}
              alt="Company logo"
              className="h-full w-full object-contain"
            />
          ) : (
            <School size={22} className="text-white" />
          )}
        </div>

        <strong className="truncate text-sm font-bold text-white">
          {brand.name || "School portal"}
        </strong>
      </header>

      {/* Preview body */}
      <div className="flex min-h-[320px]">
        {/* Preview sidebar */}
        <aside
          className="w-[125px] shrink-0 space-y-2 p-3 sm:w-[155px]"
          style={{ backgroundColor: brand.sidebar }}
        >
          <p className="mb-4 px-2 text-[9px] font-bold uppercase tracking-wider text-white/70">
            Workspace
          </p>

          {["Overview", "Schools", "Subscriptions", "Settings"].map(
            (item, index) => (
              <div
                key={item}
                className={`rounded-md px-2 py-2 text-[10px] font-semibold ${
                  index === 0 ? "text-white" : "text-white/80"
                }`}
                style={index === 0 ? { backgroundColor: brand.primary } : {}}
              >
                {item}
              </div>
            ),
          )}
        </aside>

        {/* Preview content */}
        <main className="min-w-0 flex-1 bg-slate-50 p-3 sm:p-5">
          <div className="mb-4">
            <p className="text-[9px] font-semibold uppercase tracking-wider text-slate-500">
              Dashboard
            </p>
            <h3 className="mt-1 text-sm font-bold text-slate-900">
              School overview
            </h3>
            <p className="mt-1 text-[10px] leading-4 text-slate-700">
              {brand.welcome || "Welcome to your school portal."}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div className="rounded-lg border border-slate-200 bg-white p-3">
              <p className="text-[10px] font-medium text-slate-600">Students</p>
              <strong className="mt-2 block text-lg font-bold text-slate-900">
                1,284
              </strong>
            </div>

            <div className="rounded-lg border border-slate-200 bg-white p-3">
              <p className="text-[10px] font-medium text-slate-600">
                Attendance
              </p>
              <strong className="mt-2 block text-lg font-bold text-slate-900">
                96.4%
              </strong>
            </div>
          </div>

          <div className="mt-3 rounded-lg border border-slate-200 bg-white p-3">
            <p className="text-[10px] font-semibold text-slate-800">
              Monthly collection
            </p>
            <div className="mt-3 h-2 overflow-hidden rounded-full bg-slate-200">
              <div
                className="h-full rounded-full"
                style={{
                  width: "72%",
                  backgroundColor: brand.primary,
                }}
              />
            </div>
            <p className="mt-2 text-right text-[9px] font-medium text-slate-600">
              72% collected
            </p>
          </div>
        </main>
      </div>
    </div>
  );
}

function ColorField({ label, name, value, onChange }) {
  return (
    <div>
      <label className="mb-2 block text-sm font-semibold text-slate-800">
        {label}
      </label>

      <div className="flex items-center gap-3 rounded-lg border border-slate-300 bg-white p-2.5">
        <input
          type="color"
          name={name}
          value={value}
          onChange={onChange}
          className="h-9 w-11 cursor-pointer rounded border-0 bg-transparent p-0"
        />

        <span className="text-sm font-bold uppercase text-slate-900">
          {value}
        </span>
      </div>
    </div>
  );
}

function FormField({ label, children, wide = false }) {
  return (
    <label className={wide ? "sm:col-span-2" : ""}>
      <span className="mb-2 block text-sm font-semibold text-slate-800">
        {label}
      </span>
      {children}
    </label>
  );
}

const inputClass =
  "w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 outline-none transition placeholder:text-slate-500 focus:border-orange-500 focus:ring-2 focus:ring-orange-100";

export function Branding() {
  const [saved, saveBrand] = useWorkspaceData("branding", brandDefaults);
  const [draft, setDraft] = useState(saved);
  const [notice, setNotice] = useState("");
  const [error, setError] = useState("");
  const [reading, setReading] = useState(false);

  function update(event) {
    const { name, value } = event.currentTarget;

    setDraft((current) => ({
      ...current,
      [name]: value,
    }));

    setNotice("");
    setError("");
  }

  function loadLogo(event) {
    const file = event.currentTarget.files?.[0];

    if (!file) return;

    setNotice("");
    setError("");

    if (
      !["image/png", "image/jpeg", "image/webp"].includes(file.type) ||
      file.size > 2 * 1024 * 1024
    ) {
      setError("Choose a PNG, JPEG, or WebP image up to 2 MB.");
      event.currentTarget.value = "";
      return;
    }

    setReading(true);

    const reader = new FileReader();

    reader.onload = () => {
      setDraft((current) => ({
        ...current,
        logo: reader.result,
        logoName: file.name,
      }));
    };

    reader.onerror = () => {
      setError("The logo could not be read.");
    };

    reader.onloadend = () => {
      setReading(false);
    };

    reader.readAsDataURL(file);
  }

  function removeLogo() {
    setDraft((current) => ({
      ...current,
      logo: "",
      logoName: "",
    }));
    setNotice("");
    setError("");
  }

  function save(event) {
    event.preventDefault();

    try {
      if (!draft.name.trim()) {
        throw new Error("Enter a company display name.");
      }

      saveBrand({
        ...draft,
        name: draft.name.trim(),
      });

      setNotice("Branding saved in this browser.");
      setError("");
    } catch (failure) {
      setError(failure.message);
    }
  }

  return (
    <div className="min-h-screen space-y-6 bg-slate-50 p-4 sm:p-6 lg:p-8">
      {/* Page heading */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            White-label Branding
          </h1>
          <p className="mt-1 text-sm text-slate-700">
            Customize the brand shown to your partner schools.
          </p>
        </div>

        <button
          type="submit"
          form="branding-form"
          disabled={reading}
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-orange-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-orange-700 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <Save size={17} />
          Save branding
        </button>
      </div>

      <div className="grid grid-cols-1 items-start gap-5 xl:grid-cols-5">
        {/* Brand identity form */}
        <section className="overflow-hidden rounded-xl border border-slate-200 bg-white xl:col-span-3">
          <div className="border-b border-slate-200 px-5 py-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-orange-50 text-orange-700">
                <Palette size={21} />
              </div>

              <div>
                <h2 className="font-bold text-slate-900">Brand identity</h2>
                <p className="mt-0.5 text-xs text-slate-600">
                  Set your company identity and portal appearance.
                </p>
              </div>
            </div>
          </div>

          <form id="branding-form" onSubmit={save} className="space-y-6 p-5">
            {/* Company name */}
            <FormField label="Company display name" wide>
              <input
                className={inputClass}
                name="name"
                value={draft.name}
                onChange={update}
                maxLength={100}
                required
                placeholder="Enter company name"
              />
            </FormField>

            {/* Logo upload */}
            <div>
              <label className="mb-3 block text-sm font-semibold text-slate-800">
                Company logo
              </label>

              <div className="flex flex-col gap-4 rounded-lg border border-dashed border-slate-300 bg-slate-50 p-4 sm:flex-row sm:items-center">
                <div className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-slate-200 bg-white">
                  {draft.logo ? (
                    <img
                      src={draft.logo}
                      alt="Company logo"
                      className="h-full w-full object-contain"
                    />
                  ) : (
                    <ImageIcon size={25} className="text-slate-600" />
                  )}
                </div>

                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold text-slate-900">
                    {draft.logoName || "No logo selected"}
                  </p>
                  <p className="mt-1 text-xs text-slate-600">
                    PNG, JPEG, or WebP · Maximum size 2 MB
                  </p>

                  <div className="mt-3 flex flex-wrap items-center gap-2">
                    <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-800 transition hover:bg-slate-100">
                      <Upload size={15} />
                      {reading ? "Reading..." : "Upload logo"}
                      <input
                        type="file"
                        accept="image/png,image/jpeg,image/webp"
                        onChange={loadLogo}
                        disabled={reading}
                        className="hidden"
                      />
                    </label>

                    {draft.logo && (
                      <button
                        type="button"
                        onClick={removeLogo}
                        className="inline-flex items-center gap-1 rounded-lg px-3 py-2 text-xs font-semibold text-red-700 transition hover:bg-red-50"
                      >
                        <X size={14} />
                        Remove
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Colors */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <ColorField
                label="Primary color"
                name="primary"
                value={draft.primary}
                onChange={update}
              />

              <ColorField
                label="Sidebar color"
                name="sidebar"
                value={draft.sidebar}
                onChange={update}
              />
            </div>

            {/* Support details */}
            <div className="border-t border-slate-200 pt-5">
              <h3 className="mb-4 text-sm font-bold text-slate-900">
                Support information
              </h3>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <FormField label="Support email">
                  <div className="relative">
                    <Mail
                      size={16}
                      className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500"
                    />
                    <input
                      className={`${inputClass} pl-9`}
                      name="email"
                      type="email"
                      value={draft.email}
                      onChange={update}
                      placeholder="support@example.com"
                    />
                  </div>
                </FormField>

                <FormField label="Support phone">
                  <div className="relative">
                    <Phone
                      size={16}
                      className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500"
                    />
                    <input
                      className={`${inputClass} pl-9`}
                      name="phone"
                      type="tel"
                      value={draft.phone}
                      onChange={update}
                      placeholder="Enter phone number"
                    />
                  </div>
                </FormField>
              </div>
            </div>

            {/* Welcome message */}
            <FormField label="Login welcome message" wide>
              <textarea
                className={`${inputClass} resize-y`}
                name="welcome"
                rows={3}
                maxLength={240}
                value={draft.welcome}
                onChange={update}
                placeholder="Enter a welcome message for your schools..."
              />
              <p className="mt-1.5 text-right text-xs text-slate-600">
                {draft.welcome.length}/240 characters
              </p>
            </FormField>

            {/* Feedback */}
            {notice && (
              <div
                className="flex items-start gap-2 rounded-lg border border-emerald-200 bg-emerald-50 p-3 text-sm font-medium text-emerald-800"
                role="status"
              >
                <CheckCircle2 size={17} className="mt-0.5 shrink-0" />
                {notice}
              </div>
            )}

            {error && (
              <div
                className="flex items-start gap-2 rounded-lg border border-red-200 bg-red-50 p-3 text-sm font-medium text-red-800"
                role="alert"
              >
                <AlertCircle size={17} className="mt-0.5 shrink-0" />
                {error}
              </div>
            )}
          </form>
        </section>

        {/* Live preview */}
        <section className="overflow-hidden rounded-xl border border-slate-200 bg-white xl:col-span-2">
          <div className="flex items-center gap-3 border-b border-slate-200 px-5 py-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-orange-50 text-orange-700">
              <Eye size={21} />
            </div>

            <div>
              <h2 className="font-bold text-slate-900">Live brand preview</h2>
              <p className="mt-0.5 text-xs text-slate-600">
                Preview your school portal appearance.
              </p>
            </div>
          </div>

          <div className="space-y-4 p-4 sm:p-5">
            <BrandPreview brand={draft} />

            <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
              <p className="text-xs font-semibold text-slate-800">
                Preview information
              </p>
              <p className="mt-1 text-xs leading-5 text-slate-700">
                Changes appear here immediately. Save branding to store your
                settings in this browser.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-lg border border-slate-200 p-3">
                <p className="text-xs font-medium text-slate-700">
                  Primary color
                </p>
                <div className="mt-2 flex items-center gap-2">
                  <span
                    className="h-6 w-6 rounded-md border border-slate-300"
                    style={{ backgroundColor: draft.primary }}
                  />
                  <span className="text-xs font-bold text-slate-900">
                    {draft.primary.toUpperCase()}
                  </span>
                </div>
              </div>

              <div className="rounded-lg border border-slate-200 p-3">
                <p className="text-xs font-medium text-slate-700">
                  Sidebar color
                </p>
                <div className="mt-2 flex items-center gap-2">
                  <span
                    className="h-6 w-6 rounded-md border border-slate-300"
                    style={{ backgroundColor: draft.sidebar }}
                  />
                  <span className="text-xs font-bold text-slate-900">
                    {draft.sidebar.toUpperCase()}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
