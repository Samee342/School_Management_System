import React, { useEffect, useRef, useState } from "react";
import {
  School,
  Building2,
  UserRound,
  Mail,
  Phone,
  MapPin,
  Hash,
  Layers,
  CalendarDays,
  Palette,
  Globe,
  Check,
  ChevronRight,
  ChevronLeft,
  X,
  Users,
  CreditCard,
  AlertCircle,
  ShieldCheck,
} from "lucide-react";

import {
  formatDate,
  formatNpr,
  formatNumber,
  getLicenseAllocation,
  licenseCapacity,
  normalizeSchoolDomain,
  plans,
  portfolioDate,
  shiftMonths,
  studentLimits,
} from "../portfolio";

const steps = [
  "School details",
  "Plan & licenses",
  "Domain & branding",
  "Review",
];

const schoolFields = [
  {
    name: "legalName",
    label: "School legal name",
    placeholder: "Sunrise Public Secondary School",
    span: 3,
  },
  {
    name: "displayName",
    label: "Display name",
    placeholder: "Sunrise Public School",
    span: 3,
  },
  {
    name: "code",
    label: "School code",
    placeholder: "SPS001",
    span: 2,
  },
  {
    name: "email",
    label: "Email",
    type: "email",
    placeholder: "info@school.edu.np",
    span: 2,
  },
  {
    name: "phone",
    label: "Phone",
    type: "tel",
    placeholder: "+977-1-4567890",
    span: 2,
  },
  {
    name: "province",
    label: "Province",
    suggestions: [
      "Bagmati Province",
      "Gandaki Province",
      "Koshi Province",
      "Lumbini Province",
      "Madhesh Province",
      "Karnali Province",
      "Sudurpashchim Province",
    ],
    placeholder: "Bagmati Province",
    span: 2,
  },
  {
    name: "district",
    label: "District",
    placeholder: "Kathmandu",
    span: 2,
  },
  {
    name: "municipality",
    label: "Municipality",
    placeholder: "Kathmandu Metropolitan City",
    span: 2,
  },
  {
    name: "address",
    label: "Address",
    placeholder: "Street address",
    span: 6,
  },
];

const contactFields = [
  {
    name: "adminName",
    label: "Admin contact name",
    placeholder: "Full name",
    span: 3,
  },
  {
    name: "adminEmail",
    label: "Admin contact email",
    type: "email",
    placeholder: "admin@school.edu.np",
    span: 3,
  },
];

const initialDraft = {
  billingCycle: "Annual",
  start: portfolioDate,
  accent: "#ea6100",
};

const inputClass =
  "mt-1.5 h-11 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 hover:border-slate-300 focus:border-orange-400 focus:ring-2 focus:ring-orange-100";

const labelClass = "block text-sm font-semibold text-slate-700";

function SchoolFields({ fields, draft, update }) {
  return (
    <div className="grid grid-cols-1 gap-x-5 gap-y-5 md:grid-cols-6">
      {fields.map(
        ({ name, label, type = "text", placeholder, suggestions, span }) => (
          <label
            className={`${labelClass} md:col-span-${span}`}
            style={{ gridColumn: `span ${span} / span ${span}` }}
            key={name}
          >
            {label} <span className="text-red-500">*</span>
            <input
              className={inputClass}
              name={name}
              type={type}
              placeholder={placeholder}
              value={draft[name] ?? ""}
              onChange={(event) => update(name, event.target.value)}
              list={suggestions ? `${name}-options` : undefined}
              maxLength={name === "address" ? 200 : 120}
              required
            />
            {suggestions && (
              <datalist id={`${name}-options`}>
                {suggestions.map((suggestion) => (
                  <option key={suggestion} value={suggestion} />
                ))}
              </datalist>
            )}
          </label>
        ),
      )}
    </div>
  );
}

function PlanFields({ allocations, draft, update }) {
  return (
    <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
      <label className={labelClass}>
        School plan <span className="text-red-500">*</span>
        <select
          className={inputClass}
          name="plan"
          value={draft.plan ?? ""}
          onChange={(event) => update("plan", event.target.value)}
          required
        >
          <option value="" disabled>
            Select a plan
          </option>

          {allocations.map(({ plan, available }) => (
            <option key={plan} value={plan} disabled={!available}>
              {plan} · {formatNpr(plans[plan])} per year
              {available ? "" : " (full)"}
            </option>
          ))}
        </select>
      </label>

      <label className={labelClass}>
        Billing cycle <span className="text-red-500">*</span>
        <select
          className={inputClass}
          name="billingCycle"
          value={draft.billingCycle}
          onChange={(event) => update("billingCycle", event.target.value)}
          required
        >
          <option>Annual</option>
          <option>Monthly</option>
        </select>
      </label>

      <label className={labelClass}>
        Student licenses <span className="text-red-500">*</span>
        <input
          className={inputClass}
          name="seats"
          type="number"
          min="1"
          max={studentLimits[draft.plan]}
          step="1"
          value={draft.seats ?? ""}
          onChange={(event) => update("seats", event.target.value)}
          required
        />
        {draft.plan && (
          <span className="mt-1.5 block text-xs font-normal text-slate-500">
            {draft.plan} supports up to{" "}
            {formatNumber(studentLimits[draft.plan])} students.
          </span>
        )}
      </label>

      <label className={labelClass}>
        Subscription start date <span className="text-red-500">*</span>
        <input
          className={inputClass}
          name="start"
          type="date"
          value={draft.start}
          onChange={(event) => update("start", event.target.value)}
          required
        />
      </label>

      <label className={labelClass}>
        Annual retail price (NPR)
        <input
          className={inputClass}
          name="retailPrice"
          type="number"
          min="0.01"
          step="0.01"
          placeholder="Optional"
          value={draft.retailPrice ?? ""}
          onChange={(event) => update("retailPrice", event.target.value)}
        />
        <span className="mt-1.5 block text-xs font-normal text-slate-500">
          Leave empty to use the default plan price.
        </span>
      </label>
    </div>
  );
}

function DomainFields({ draft, update }) {
  return (
    <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
      <label className={labelClass}>
        Custom school domain
        <div className="relative">
          <Globe
            size={17}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
          />

          <input
            className={`${inputClass} pl-10`}
            name="domain"
            placeholder="school.edu.np"
            value={draft.domain ?? ""}
            onChange={(event) => update("domain", event.target.value)}
            maxLength={253}
          />
        </div>
        <span className="mt-1.5 block text-xs font-normal text-slate-500">
          Optional. New domains are saved as unverified.
        </span>
      </label>

      <label className={labelClass}>
        School brand name
        <div className="relative">
          <Building2
            size={17}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
          />

          <input
            className={`${inputClass} pl-10`}
            name="brandName"
            value={draft.brandName ?? ""}
            placeholder={draft.displayName || "School brand name"}
            maxLength={120}
            onChange={(event) => update("brandName", event.target.value)}
          />
        </div>
      </label>

      <label className={labelClass}>
        Brand color
        <div className="mt-1.5 flex h-11 items-center gap-3 rounded-lg border border-slate-200 px-3">
          <input
            className="h-7 w-10 cursor-pointer rounded border-0 bg-transparent p-0"
            name="accent"
            type="color"
            value={draft.accent}
            onChange={(event) => update("accent", event.target.value)}
          />

          <span className="text-sm font-medium uppercase text-slate-700">
            {draft.accent}
          </span>
        </div>
      </label>
    </div>
  );
}

function Review({ draft }) {
  const groups = [
    {
      title: "School information",
      icon: School,
      fields: [
        ["Legal name", draft.legalName],
        ["Display name", draft.displayName],
        ["School code", draft.code],
        [
          "Address",
          [draft.address, draft.municipality, draft.district, draft.province]
            .filter(Boolean)
            .join(", "),
        ],
        ["School contact", `${draft.email} · ${draft.phone}`],
        ["Admin contact", `${draft.adminName} · ${draft.adminEmail}`],
      ],
    },
    {
      title: "Subscription details",
      icon: CreditCard,
      fields: [
        ["Plan", draft.plan],
        ["Billing cycle", draft.billingCycle],
        ["Student licenses", formatNumber(Number(draft.seats))],
        ["Start date", formatDate(draft.start)],
        [
          "Renewal date",
          formatDate(
            shiftMonths(draft.start, draft.billingCycle === "Monthly" ? 1 : 12),
          ),
        ],
        [
          "Annual amount",
          formatNpr(
            draft.retailPrice ? Number(draft.retailPrice) : plans[draft.plan],
          ),
        ],
      ],
    },
    {
      title: "Domain & branding",
      icon: Palette,
      fields: [
        ["School domain", draft.domain || "—"],
        ["Brand name", draft.brandName || draft.displayName],
        ["Brand color", draft.accent],
      ],
    },
  ];

  return (
    <div className="space-y-6">
      {groups.map(({ title, icon: Icon, fields }) => (
        <section
          key={title}
          className="overflow-hidden rounded-xl border border-slate-200"
        >
          <div className="flex items-center gap-2 border-b border-slate-200 bg-slate-50 px-4 py-3">
            <Icon size={17} className="text-orange-500" />
            <h3 className="text-sm font-bold text-slate-800">{title}</h3>
          </div>

          <dl className="grid grid-cols-1 gap-x-6 gap-y-4 p-4 sm:grid-cols-2">
            {fields.map(([label, value]) => (
              <div key={label} className="min-w-0">
                <dt className="text-xs font-medium text-slate-500">{label}</dt>
                <dd className="mt-1 break-words text-sm font-semibold text-slate-800">
                  {value || "—"}
                </dd>
              </div>
            ))}
          </dl>
        </section>
      ))}
    </div>
  );
}

function OnboardingSummary({ total, available, draft }) {
  const used = Math.min(total, licenseCapacity);
  const percentage = Math.min(100, (used / licenseCapacity) * 100);

  return (
    <aside className="h-fit rounded-xl border border-slate-200 bg-white">
      <div className="border-b border-slate-200 px-5 py-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-orange-50 text-orange-600">
            <School size={21} />
          </div>

          <div>
            <h2 className="text-sm font-bold text-slate-900">
              Onboarding summary
            </h2>
            <p className="mt-0.5 text-xs text-slate-500">
              Current portfolio capacity
            </p>
          </div>
        </div>
      </div>

      <div className="space-y-5 p-5">
        <div>
          <div className="mb-2 flex items-center justify-between">
            <p className="text-xs font-semibold text-slate-600">
              License capacity
            </p>
            <span className="text-sm font-bold text-slate-900">
              {used} / {licenseCapacity}
            </span>
          </div>

          <div
            className="h-2 overflow-hidden rounded-full bg-slate-100"
            role="progressbar"
            aria-valuenow={used}
            aria-valuemin={0}
            aria-valuemax={licenseCapacity}
            aria-label="License capacity in use"
          >
            <div
              className="h-full rounded-full bg-orange-500 transition-all"
              style={{ width: `${percentage}%` }}
            />
          </div>

          <p className="mt-2 text-xs text-slate-500">
            {available} licenses remaining
          </p>
        </div>

        <div className="space-y-3 border-t border-slate-100 pt-4">
          <div className="flex items-center justify-between gap-3">
            <span className="text-xs text-slate-500">Available licenses</span>
            <span className="text-sm font-bold text-slate-800">
              {available}
            </span>
          </div>

          {draft.plan && (
            <div className="flex items-center justify-between gap-3">
              <span className="text-xs text-slate-500">Selected plan</span>
              <span className="text-sm font-semibold text-slate-800">
                {draft.plan}
              </span>
            </div>
          )}

          <div className="flex items-center justify-between gap-3">
            <span className="text-xs text-slate-500">Initial status</span>
            <span className="rounded-full bg-amber-50 px-2.5 py-1 text-xs font-semibold text-amber-700">
              Pending
            </span>
          </div>
        </div>

        {draft.plan && (
          <div className="rounded-lg bg-orange-50 p-3">
            <p className="text-xs font-semibold text-orange-800">
              Selected license allocation
            </p>
            <p className="mt-1 text-lg font-bold text-orange-700">
              {formatNumber(Number(draft.seats) || 0)}
            </p>
            <p className="text-xs text-orange-700">Student licenses</p>
          </div>
        )}

        <div className="flex items-start gap-2 rounded-lg bg-slate-50 p-3">
          <ShieldCheck size={16} className="mt-0.5 shrink-0 text-slate-500" />
          <p className="text-xs leading-5 text-slate-500">
            School access will be pending until the onboarding process is
            completed.
          </p>
        </div>
      </div>
    </aside>
  );
}

export function OnboardSchool({ schools = [], available, onSave }) {
  const [step, setStep] = useState(0);
  const [draft, setDraft] = useState(initialDraft);
  const [error, setError] = useState("");
  const heading = useRef(null);

  const allocations = getLicenseAllocation(schools);

  useEffect(() => {
    if (step > 0) {
      heading.current?.focus();
    }
  }, [step]);

  function update(name, value) {
    setDraft((current) => ({
      ...current,
      [name]: value,
      ...(name === "plan" ? { seats: studentLimits[value] } : {}),
    }));

    setError("");
  }

  function move(nextStep) {
    setError("");
    setStep(nextStep);
    window.scrollTo(0, 0);
  }

  function submit(event) {
    event.preventDefault();

    try {
      if (step === 0) {
        const details = Object.fromEntries(
          [...schoolFields, ...contactFields].map(({ name }) => [
            name,
            (draft[name] ?? "").trim(),
          ]),
        );

        if (Object.values(details).some((value) => !value)) {
          throw new Error("Complete all required school and contact fields.");
        }

        if (
          schools.some(
            ({ name }) =>
              name.toLowerCase() === details.displayName.toLowerCase(),
          )
        ) {
          throw new Error("A school with that display name already exists.");
        }

        if (
          schools.some(
            ({ code }) => code?.toLowerCase() === details.code.toLowerCase(),
          )
        ) {
          throw new Error("A school with that code already exists.");
        }

        setDraft((current) => ({
          ...current,
          ...details,
        }));
      }

      if (step === 1) {
        const selectedPlan = allocations.find(
          ({ plan }) => plan === draft.plan,
        );

        if (!selectedPlan?.available) {
          throw new Error("Choose a plan with an available license.");
        }

        const seats = Number(draft.seats);

        if (
          !Number.isInteger(seats) ||
          seats < 1 ||
          seats > studentLimits[draft.plan]
        ) {
          throw new Error(
            "Enter a valid number of student licenses for this plan.",
          );
        }
      }

      if (step === 2) {
        const domain = normalizeSchoolDomain(draft.domain ?? "");

        if (domain && schools.some((school) => school.domain === domain)) {
          throw new Error("That domain is already in use by another school.");
        }

        setDraft((current) => ({
          ...current,
          domain,
        }));
      }

      if (step === 3) {
        onSave({
          ...draft,
          id: crypto.randomUUID(),
          name: draft.displayName,
          location: `${draft.municipality}, ${draft.district}, Nepal`,
          renewal: shiftMonths(
            draft.start,
            draft.billingCycle === "Monthly" ? 1 : 12,
          ),
          seats: Number(draft.seats),
          retailPrice: draft.retailPrice
            ? Number(draft.retailPrice)
            : undefined,
          students: 0,
          status: "Pending",
        });
      } else {
        move(step + 1);
      }
    } catch (failure) {
      setError(failure.message);
    }
  }

  return (
    <div className="min-h-screen space-y-6 bg-slate-50 p-4 sm:p-6 lg:p-8">
      {/* Page heading */}
      <header>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">
          Onboard School
        </h1>
        <p className="mt-1 max-w-2xl text-sm leading-6 text-slate-500">
          Add a school to your portfolio, assign its plan and licenses, and
          configure its domain and branding.
        </p>
      </header>

      {/* Step indicator */}
      <section className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5">
        <ol className="grid grid-cols-4 gap-2" aria-label="Onboarding steps">
          {steps.map((label, index) => {
            const completed = index < step;
            const active = index === step;

            return (
              <li key={label} aria-current={active ? "step" : undefined}>
                <button
                  type="button"
                  disabled={index > step}
                  onClick={() => {
                    if (index < step) move(index);
                  }}
                  className={`flex w-full flex-col items-center gap-2 text-center sm:flex-row sm:text-left ${
                    index > step
                      ? "cursor-not-allowed opacity-50"
                      : "cursor-pointer"
                  }`}
                >
                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-sm font-bold transition ${
                      completed
                        ? "bg-emerald-500 text-white"
                        : active
                          ? "bg-orange-500 text-white"
                          : "bg-slate-100 text-slate-500"
                    }`}
                  >
                    {completed ? <Check size={17} /> : index + 1}
                  </span>

                  <span
                    className={`text-[11px] font-semibold sm:text-sm ${
                      active
                        ? "text-orange-600"
                        : completed
                          ? "text-slate-800"
                          : "text-slate-400"
                    }`}
                  >
                    {label}
                  </span>
                </button>
              </li>
            );
          })}
        </ol>

        <div className="mt-5 h-1.5 overflow-hidden rounded-full bg-slate-100">
          <div
            className="h-full rounded-full bg-orange-500 transition-all duration-300"
            style={{ width: `${((step + 1) / steps.length) * 100}%` }}
          />
        </div>
      </section>

      {/* Main form */}
      <form onSubmit={submit}>
        <div className="grid grid-cols-1 items-start gap-5 xl:grid-cols-[minmax(0,1fr)_310px]">
          {/* Form panel */}
          <section className="min-w-0 overflow-hidden rounded-xl border border-slate-200 bg-white">
            <div className="border-b border-slate-200 px-5 py-5 sm:px-6">
              <p className="text-xs font-semibold uppercase tracking-wider text-orange-600">
                Step {step + 1} of {steps.length}
              </p>

              <h2
                ref={heading}
                tabIndex={-1}
                className="mt-1 text-lg font-bold text-slate-900 outline-none"
              >
                {steps[step]}
              </h2>

              <p className="mt-1 text-sm text-slate-500">
                {step === 0 &&
                  "Enter the school's basic information and administrator details."}
                {step === 1 &&
                  "Choose a subscription plan and allocate student licenses."}
                {step === 2 &&
                  "Configure the school's custom domain and visual identity."}
                {step === 3 &&
                  "Review all information before adding the school to your portfolio."}
              </p>
            </div>

            <div className="p-5 sm:p-6">
              {available === 0 ? (
                <div className="flex flex-col items-center py-12 text-center">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-amber-50 text-amber-600">
                    <AlertCircle size={26} />
                  </div>

                  <h3 className="mt-4 text-base font-bold text-slate-800">
                    All licenses are in use
                  </h3>

                  <p className="mt-1 max-w-sm text-sm text-slate-500">
                    You need additional license capacity before onboarding
                    another school.
                  </p>

                  <a
                    href="#licenses"
                    className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-orange-600 hover:text-orange-700"
                  >
                    View plans and licenses
                    <ChevronRight size={16} />
                  </a>
                </div>
              ) : (
                <>
                  {step === 0 && (
                    <div className="space-y-7">
                      <div>
                        <div className="mb-5 flex items-center gap-2">
                          <Building2 size={18} className="text-orange-500" />
                          <h3 className="text-sm font-bold text-slate-800">
                            School information
                          </h3>
                        </div>

                        <SchoolFields
                          fields={schoolFields}
                          draft={draft}
                          update={update}
                        />
                      </div>

                      <div className="border-t border-slate-100 pt-6">
                        <div className="mb-5 flex items-center gap-2">
                          <UserRound size={18} className="text-orange-500" />
                          <div>
                            <h3 className="text-sm font-bold text-slate-800">
                              Admin contact
                            </h3>
                            <p className="mt-0.5 text-xs text-slate-500">
                              Primary administrator for this school.
                            </p>
                          </div>
                        </div>

                        <SchoolFields
                          fields={contactFields}
                          draft={draft}
                          update={update}
                        />
                      </div>
                    </div>
                  )}

                  {step === 1 && (
                    <PlanFields
                      allocations={allocations}
                      draft={draft}
                      update={update}
                    />
                  )}

                  {step === 2 && <DomainFields draft={draft} update={update} />}

                  {step === 3 && <Review draft={draft} />}

                  {error && (
                    <div
                      role="alert"
                      className="mt-6 flex items-start gap-2 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700"
                    >
                      <AlertCircle size={18} className="mt-0.5 shrink-0" />
                      <p>{error}</p>
                    </div>
                  )}
                </>
              )}
            </div>
          </section>

          {/* Summary */}
          <OnboardingSummary
            total={schools.length}
            available={available}
            draft={draft}
          />
        </div>

        {/* Footer actions */}
        <footer className="mt-5 flex flex-col-reverse justify-between gap-3 rounded-xl border border-slate-200 bg-white p-4 sm:flex-row sm:items-center sm:px-5">
          <div className="flex flex-wrap items-center gap-2">
            <a
              href="#schools"
              className="inline-flex h-10 items-center justify-center rounded-lg border border-slate-200 px-4 text-sm font-semibold text-slate-600 transition hover:bg-slate-50"
            >
              <X size={16} className="mr-2" />
              Cancel
            </a>

            {step > 0 && (
              <button
                type="button"
                onClick={() => move(step - 1)}
                className="inline-flex h-10 items-center justify-center gap-2 rounded-lg border border-slate-200 px-4 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
              >
                <ChevronLeft size={16} />
                Back
              </button>
            )}
          </div>

          <button
            className="inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-orange-500 px-5 text-sm font-semibold text-white shadow-sm transition hover:bg-orange-600 disabled:cursor-not-allowed disabled:opacity-50"
            type="submit"
            disabled={!available}
          >
            {step === 3 ? (
              <>
                <Check size={17} />
                Onboard school
              </>
            ) : (
              <>
                Next: {steps[step + 1]}
                <ChevronRight size={17} />
              </>
            )}
          </button>
        </footer>
      </form>
    </div>
  );
}
