import React, { useMemo, useState } from "react";
import {
  Users,
  UserPlus,
  ShieldCheck,
  Clock,
  Search,
  MoreHorizontal,
  X,
  Mail,
  CheckCircle2,
  CalendarDays,
  Pencil,
  Save,
  AlertCircle,
  LockKeyhole,
} from "lucide-react";

import { useWorkspaceData } from "../WorkspaceControls";
import { rolePermissions, teamSamples } from "../workspace-data";

const roles = Object.keys(rolePermissions);

const inputClass =
  "w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-orange-500 focus:ring-2 focus:ring-orange-100";

function MetricCard({ title, value, icon: Icon, description }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm font-medium text-slate-600">{title}</p>
          <p className="mt-2 text-2xl font-bold tracking-tight text-slate-900">
            {value}
          </p>
          {description && (
            <p className="mt-1 text-xs text-slate-500">{description}</p>
          )}
        </div>

        <div className="rounded-lg bg-orange-50 p-3 text-orange-600">
          <Icon size={20} />
        </div>
      </div>
    </div>
  );
}

function StatusBadge({ status }) {
  const styles = {
    Active: "bg-emerald-50 text-emerald-700 ring-emerald-200",
    Draft: "bg-amber-50 text-amber-700 ring-amber-200",
    Pending: "bg-amber-50 text-amber-700 ring-amber-200",
    Inactive: "bg-slate-100 text-slate-600 ring-slate-200",
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ring-inset ${
        styles[status] || styles.Inactive
      }`}
    >
      <span
        className={`h-1.5 w-1.5 rounded-full ${
          status === "Active"
            ? "bg-emerald-500"
            : status === "Draft" || status === "Pending"
              ? "bg-amber-500"
              : "bg-slate-400"
        }`}
      />
      {status}
    </span>
  );
}

function Dialog({ title, note, onClose, children, onSubmit, submitLabel }) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-md overflow-hidden rounded-xl bg-white shadow-2xl">
        <div className="flex items-start justify-between border-b border-slate-200 px-5 py-4">
          <div>
            <h2 className="text-lg font-bold text-slate-900">{title}</h2>
            {note && <p className="mt-1 text-sm text-slate-500">{note}</p>}
          </div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-2 text-slate-500 transition hover:bg-slate-100 hover:text-slate-800"
            aria-label="Close dialog"
          >
            <X size={19} />
          </button>
        </div>

        <form onSubmit={onSubmit}>
          <div className="space-y-4 px-5 py-5">{children}</div>

          <div className="flex justify-end gap-3 border-t border-slate-200 bg-slate-50 px-5 py-4">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-100"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-lg bg-orange-500 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-orange-600"
            >
              <Save size={16} />
              {submitLabel}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

function FormField({ label, children }) {
  return (
    <div>
      <label className="mb-1.5 block text-sm font-semibold text-slate-700">
        {label}
      </label>
      {children}
    </div>
  );
}

function PermissionValue({ value }) {
  const normalized = String(value).toLowerCase();

  if (value === true || normalized === "yes" || normalized === "allowed") {
    return (
      <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700">
        <CheckCircle2 size={14} />
        {typeof value === "boolean" ? "Allowed" : value}
      </span>
    );
  }

  if (value === false || normalized === "no" || normalized === "denied") {
    return (
      <span className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500">
        <LockKeyhole size={13} />
        {typeof value === "boolean" ? "Restricted" : value}
      </span>
    );
  }

  return (
    <span className="text-sm font-medium text-slate-700">
      {Array.isArray(value) ? value.join(", ") : String(value ?? "—")}
    </span>
  );
}

function TeamDialog({ mode, member, onClose, onSave }) {
  const [name, setName] = useState(member?.name || "");
  const [email, setEmail] = useState(member?.email || "");
  const [role, setRole] = useState(member?.role || roles[0] || "");
  const [error, setError] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    setError("");

    if (mode === "invite") {
      if (!name.trim() || !email.trim() || !role) {
        setError("Please complete all required fields.");
        return;
      }

      onSave(
        {
          name: name.trim(),
          email: email.trim(),
          role,
        },
        setError,
      );
      return;
    }

    onSave({ role }, setError);
  }

  return (
    <Dialog
      title={mode === "invite" ? "Invite team member" : `Manage ${member.name}`}
      note={
        mode === "invite"
          ? "Save an invitation draft for your reseller workspace."
          : member.email
      }
      onClose={onClose}
      onSubmit={handleSubmit}
      submitLabel={mode === "invite" ? "Save invitation draft" : "Save role"}
    >
      {mode === "invite" && (
        <>
          <FormField label="Full name">
            <input
              className={inputClass}
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder="Enter member name"
              required
            />
          </FormField>

          <FormField label="Work email">
            <input
              className={inputClass}
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="name@company.com"
              required
            />
          </FormField>
        </>
      )}

      <FormField label="Workspace role">
        <select
          className={inputClass}
          value={role}
          onChange={(event) => setRole(event.target.value)}
          required
        >
          {roles.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
      </FormField>

      {error && (
        <div className="flex items-start gap-2 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">
          <AlertCircle size={17} className="mt-0.5 shrink-0" />
          <span>{error}</span>
        </div>
      )}
    </Dialog>
  );
}

export function TeamMembers() {
  const [members, saveMembers] = useWorkspaceData("team", teamSamples);

  const [search, setSearch] = useState("");
  const [inviting, setInviting] = useState(false);
  const [selectedEmail, setSelectedEmail] = useState("");
  const [notice, setNotice] = useState("");

  const active = members.filter(({ status }) => status === "Active").length;

  const pending = members.filter(
    ({ status }) => status === "Draft" || status === "Pending",
  ).length;

  const selected = members.find(({ email }) => email === selectedEmail);

  const visible = useMemo(() => {
    const query = search.trim().toLowerCase();

    return members.filter(({ name, email, role }) =>
      `${name} ${email} ${role}`.toLowerCase().includes(query),
    );
  }, [members, search]);

  function invite({ name, email, role }, setError) {
    const normalizedEmail = email.trim().toLowerCase();

    if (
      members.some((member) => member.email.toLowerCase() === normalizedEmail)
    ) {
      setError("This email address is already on the team.");
      return;
    }

    saveMembers((current) => [
      {
        name,
        email: normalizedEmail,
        role,
        seen: "—",
        status: "Draft",
      },
      ...current,
    ]);

    setSearch("");
    setInviting(false);
    setNotice(`Invitation draft saved for ${name}.`);
  }

  function manage({ role }, setError) {
    if (!selected) return;

    saveMembers((current) =>
      current.map((member) =>
        member.email === selectedEmail ? { ...member, role } : member,
      ),
    );

    setNotice(`Role saved for ${selected.name}.`);
    setSelectedEmail("");
  }

  const permissionEntries = Object.entries(rolePermissions);

  return (
    <div className="min-h-screen space-y-6 bg-slate-50 p-4 text-slate-900 sm:p-6 lg:p-8">
      {/* Page heading */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <div className="flex items-center gap-2">
            <div className="rounded-lg bg-orange-100 p-2 text-orange-600">
              <Users size={21} />
            </div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900">
              Team Members
            </h1>
          </div>

          <p className="mt-2 text-sm text-slate-600">
            Invite staff and manage reseller workspace roles.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setInviting(true)}
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-orange-500 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-orange-600"
        >
          <UserPlus size={17} />
          Invite member
        </button>
      </div>

      {/* Metrics */}
      <div>
        <div className="mb-3 flex items-center gap-2">
          <h2 className="text-sm font-bold text-slate-800">Team overview</h2>
          <span className="text-xs text-slate-400">Current workspace</span>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
          <MetricCard
            title="Team members"
            value={members.length}
            icon={Users}
            description="Total registered members"
          />

          <MetricCard
            title="Active members"
            value={active}
            icon={ShieldCheck}
            description="Members with active status"
          />

          <MetricCard
            title="Pending invitations"
            value={pending}
            icon={Clock}
            description="Draft or pending invitations"
          />
        </div>
      </div>

      {/* Team members table */}
      <section className="overflow-hidden rounded-xl border border-slate-200 bg-white">
        <div className="flex flex-col gap-3 border-b border-slate-200 p-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-bold text-slate-900">All team members</h2>
            <p className="mt-1 text-xs text-slate-500">
              View and manage access to your reseller workspace.
            </p>
          </div>

          <div className="relative w-full sm:max-w-xs">
            <Search
              size={17}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            />
            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search team members..."
              className={`${inputClass} pl-9`}
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[850px] text-left text-sm">
            <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
              <tr>
                <th className="px-5 py-3.5 font-semibold">Member</th>
                <th className="px-5 py-3.5 font-semibold">Email</th>
                <th className="px-5 py-3.5 font-semibold">Role</th>
                <th className="px-5 py-3.5 font-semibold">Last active</th>
                <th className="px-5 py-3.5 font-semibold">Status</th>
                <th className="px-5 py-3.5 text-right font-semibold">Action</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {visible.length > 0 ? (
                visible.map((member) => (
                  <tr
                    key={member.email}
                    className="transition hover:bg-orange-50/40"
                  >
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-orange-100 text-sm font-bold text-orange-700">
                          {member.name?.charAt(0)?.toUpperCase() || "?"}
                        </div>
                        <span className="font-semibold text-slate-900">
                          {member.name}
                        </span>
                      </div>
                    </td>

                    <td className="px-5 py-4 text-slate-600">{member.email}</td>

                    <td className="px-5 py-4">
                      <span className="inline-flex rounded-md bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-700">
                        {member.role}
                      </span>
                    </td>

                    <td className="px-5 py-4 text-slate-600">
                      <span className="inline-flex items-center gap-1.5">
                        <CalendarDays size={14} className="text-slate-400" />
                        {member.seen || "—"}
                      </span>
                    </td>

                    <td className="px-5 py-4">
                      <StatusBadge status={member.status} />
                    </td>

                    <td className="px-5 py-4 text-right">
                      <button
                        type="button"
                        onClick={() => setSelectedEmail(member.email)}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 px-3 py-2 text-xs font-semibold text-slate-700 transition hover:border-orange-300 hover:bg-orange-50 hover:text-orange-700"
                      >
                        <Pencil size={13} />
                        Manage
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={6} className="px-5 py-12 text-center">
                    <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-full bg-slate-100 text-slate-400">
                      <Search size={20} />
                    </div>
                    <p className="mt-3 font-semibold text-slate-800">
                      No team members found
                    </p>
                    <p className="mt-1 text-sm text-slate-500">
                      Try another search or invite a new member.
                    </p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="border-t border-slate-200 bg-slate-50 px-5 py-3">
          <p className="text-xs text-slate-500">
            Showing{" "}
            <span className="font-semibold text-slate-700">
              {visible.length}
            </span>{" "}
            of{" "}
            <span className="font-semibold text-slate-700">
              {members.length}
            </span>{" "}
            team members
          </p>
        </div>
      </section>

      {/* Role permissions */}
      <section className="overflow-hidden rounded-xl border border-slate-200 bg-white">
        <div className="flex items-center gap-3 border-b border-slate-200 p-5">
          <div className="rounded-lg bg-orange-100 p-2.5 text-orange-600">
            <ShieldCheck size={20} />
          </div>
          <div>
            <h2 className="font-bold text-slate-900">Role permissions</h2>
            <p className="mt-1 text-xs text-slate-500">
              Overview of access assigned to each workspace role.
            </p>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[700px] text-left text-sm">
            <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
              <tr>
                <th className="px-5 py-3.5 font-semibold">Role</th>
                <th className="px-5 py-3.5 font-semibold">School onboarding</th>
                <th className="px-5 py-3.5 font-semibold">Billing</th>
                <th className="px-5 py-3.5 font-semibold">Branding</th>
                <th className="px-5 py-3.5 font-semibold">Team access</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {permissionEntries.map(([role, rights]) => (
                <tr key={role} className="transition hover:bg-slate-50">
                  <td className="px-5 py-4">
                    <span className="font-semibold text-slate-900">{role}</span>
                  </td>

                  {(Array.isArray(rights) ? rights : []).map((right, index) => (
                    <td key={`${role}-${index}`} className="px-5 py-4">
                      <PermissionValue value={right} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Screen reader notification */}
      <span className="sr-only" role="status" aria-live="polite">
        {notice}
      </span>

      {/* Invite dialog */}
      {inviting && (
        <TeamDialog
          mode="invite"
          onClose={() => setInviting(false)}
          onSave={invite}
        />
      )}

      {/* Manage member dialog */}
      {selected && (
        <TeamDialog
          mode="manage"
          member={selected}
          onClose={() => setSelectedEmail("")}
          onSave={manage}
        />
      )}
    </div>
  );
}
