import React, { useMemo, useState } from "react";
import {
  Plus,
  Search,
  Globe,
  CheckCircle2,
  Clock,
  RefreshCw,
  X,
  Copy,
  Server,
  ShieldCheck,
  AlertCircle,
  ExternalLink,
} from "lucide-react";

import { useWorkspaceData } from "../WorkspaceControls";
import { normalizeSchoolDomain } from "../portfolio";

const defaultDomains = [];

const resellerDomain = {
  hostname: "portal.reseller.example",
  owner: "Reseller workspace",
  type: "Reseller",
  verified: true,
};

function StatusBadge({ status }) {
  const verified = ["Verified", "Active"].includes(status);

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-semibold ring-1 ring-inset ${
        verified
          ? "bg-emerald-50 text-emerald-800 ring-emerald-200"
          : "bg-amber-50 text-amber-800 ring-amber-200"
      }`}
    >
      {verified ? <CheckCircle2 size={13} /> : <Clock size={13} />}
      {status}
    </span>
  );
}

function MetricCard({ title, value, icon: IconComponent, description }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm font-medium text-slate-700">{title}</p>
          <h3 className="mt-3 text-2xl font-bold text-slate-900">{value}</h3>
          <p className="mt-1 text-xs text-slate-600">{description}</p>
        </div>

        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-orange-50 text-orange-700">
          <IconComponent size={21} />
        </div>
      </div>
    </div>
  );
}

function DomainRecords({ domain }) {
  const verificationRecord = domain
    ? `_erp-verify.${domain}`
    : "_erp-verify.example.edu.np";

  const records = [
    {
      number: "01",
      title: "Verify ownership",
      description:
        "Add the TXT record provided by your platform to confirm domain ownership.",
      value: verificationRecord,
      type: "TXT record",
    },
    {
      number: "02",
      title: "Point the hostname",
      description:
        "After verification, configure the CNAME target provided by your platform.",
      value: "tenant.erp.example",
      type: "CNAME target",
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
      {records.map((record) => (
        <div
          key={record.number}
          className="rounded-lg border border-slate-200 bg-white p-4"
        >
          <div className="flex items-center gap-2">
            <span className="flex h-7 w-7 items-center justify-center rounded-md bg-orange-50 text-xs font-bold text-orange-800">
              {record.number}
            </span>
            <h3 className="text-sm font-bold text-slate-900">{record.title}</h3>
          </div>

          <p className="mt-3 min-h-[40px] text-xs leading-5 text-slate-700">
            {record.description}
          </p>

          <p className="mt-3 text-[10px] font-bold uppercase tracking-wider text-slate-600">
            {record.type}
          </p>

          <div className="mt-2 flex items-center gap-2 rounded-lg bg-slate-100 p-3">
            <code className="min-w-0 flex-1 break-all text-xs font-semibold text-slate-900">
              {record.value}
            </code>

            <button
              type="button"
              title="Copy DNS value"
              onClick={() => navigator.clipboard?.writeText(record.value)}
              className="shrink-0 rounded-md p-1.5 text-slate-700 transition hover:bg-slate-200 hover:text-slate-900"
            >
              <Copy size={15} />
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

function DomainDialog({ onClose, onSave, schools }) {
  const [hostname, setHostname] = useState("");
  const [owner, setOwner] = useState("Reseller workspace");
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  async function submit(event) {
    event.preventDefault();
    setError("");
    setSaving(true);

    try {
      await onSave({ hostname, owner });
      onClose();
    } catch (failure) {
      setError(failure.message || "Unable to save domain.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-lg overflow-hidden rounded-xl bg-white shadow-2xl">
        <div className="flex items-start justify-between border-b border-slate-200 px-6 py-5">
          <div>
            <h2 className="text-lg font-bold text-slate-900">
              Add custom domain
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Register a domain for your reseller or school.
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-2 text-slate-600 transition hover:bg-slate-100 hover:text-slate-900"
            aria-label="Close dialog"
          >
            <X size={19} />
          </button>
        </div>

        <form onSubmit={submit} className="space-y-5 p-6">
          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-800">
              Hostname
            </label>
            <input
              type="text"
              value={hostname}
              onChange={(event) => setHostname(event.target.value)}
              placeholder="portal.example.edu.np"
              maxLength={253}
              required
              className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm text-slate-900 outline-none placeholder:text-slate-500 focus:border-orange-500 focus:ring-2 focus:ring-orange-100"
            />
            <p className="mt-1.5 text-xs text-slate-600">
              Enter your domain without https:// or a trailing slash.
            </p>
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-800">
              Assigned to
            </label>
            <select
              value={owner}
              onChange={(event) => setOwner(event.target.value)}
              required
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-100"
            >
              <option value="Reseller workspace">Reseller workspace</option>
              {schools.map(({ name }) => (
                <option key={name} value={name}>
                  {name}
                </option>
              ))}
            </select>
          </div>

          <div className="rounded-lg border border-amber-200 bg-amber-50 p-3">
            <p className="flex items-start gap-2 text-xs leading-5 text-amber-900">
              <AlertCircle size={16} className="mt-0.5 shrink-0" />
              The domain will be saved with pending verification. DNS
              configuration must be completed separately.
            </p>
          </div>

          {error && (
            <p className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm font-medium text-red-800">
              {error}
            </p>
          )}

          <div className="flex justify-end gap-3 border-t border-slate-200 pt-5">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-slate-300 px-4 py-2.5 text-sm font-semibold text-slate-800 hover:bg-slate-100"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center gap-2 rounded-lg bg-orange-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-orange-700 disabled:opacity-50"
            >
              <Plus size={16} />
              {saving ? "Saving..." : "Save domain"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

function DomainDetailsDialog({ domain, onClose }) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-xl bg-white shadow-2xl">
        <div className="flex items-start justify-between border-b border-slate-200 px-6 py-5">
          <div className="flex min-w-0 items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-orange-50 text-orange-700">
              <Globe size={21} />
            </div>

            <div className="min-w-0">
              <h2 className="break-all text-lg font-bold text-slate-900">
                {domain.hostname}
              </h2>
              <p className="mt-1 text-sm text-slate-600">
                {domain.owner} · {domain.type} domain
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 hover:text-slate-900"
            aria-label="Close dialog"
          >
            <X size={19} />
          </button>
        </div>

        <div className="space-y-5 p-6">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-slate-200 p-4">
            <div>
              <p className="text-sm font-bold text-slate-900">
                Domain verification
              </p>
              <p className="mt-1 text-xs text-slate-600">
                Current DNS ownership status
              </p>
            </div>

            <StatusBadge status={domain.verified ? "Verified" : "Pending"} />
          </div>

          {!domain.verified ? (
            <>
              <div>
                <h3 className="mb-3 text-sm font-bold text-slate-900">
                  DNS configuration instructions
                </h3>
                <DomainRecords domain={domain.hostname} />
              </div>

              <div className="rounded-lg border border-amber-200 bg-amber-50 p-4">
                <p className="flex items-start gap-2 text-sm font-semibold text-amber-900">
                  <AlertCircle size={17} className="mt-0.5 shrink-0" />
                  Verification is pending
                </p>
                <p className="mt-2 text-xs leading-5 text-amber-900">
                  Ask your platform provider for the exact DNS records required
                  to verify this domain. The example values above are not
                  production DNS records.
                </p>
              </div>
            </>
          ) : (
            <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-4">
              <p className="flex items-center gap-2 text-sm font-semibold text-emerald-900">
                <ShieldCheck size={18} />
                Domain ownership verified
              </p>
              <p className="mt-2 text-xs leading-5 text-emerald-800">
                This domain is marked as verified in the local workspace
                records.
              </p>
            </div>
          )}

          <button
            type="button"
            onClick={onClose}
            className="w-full rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-800"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

export function Domains({ schools = [] }) {
  const [customDomains, saveDomains, refreshDomains] = useWorkspaceData(
    "domains",
    defaultDomains,
  );

  const [search, setSearch] = useState("");
  const [adding, setAdding] = useState(false);
  const [selected, select] = useState(null);
  const [notice, setNotice] = useState("");

  const schoolDomains = schools
    .filter(({ domain }) => domain)
    .map(({ domain, name, domainVerified }) => ({
      hostname: domain,
      owner: name,
      type: "School",
      verified: domainVerified,
    }));

  const assignedDomains = [resellerDomain, ...schoolDomains];

  const allDomains = [
    ...assignedDomains,
    ...customDomains.filter(
      ({ hostname }) =>
        !assignedDomains.some((domain) => domain.hostname === hostname),
    ),
  ];

  const visible = useMemo(() => {
    const query = search.trim().toLowerCase();

    return allDomains.filter(({ hostname, owner }) =>
      `${hostname} ${owner}`.toLowerCase().includes(query),
    );
  }, [allDomains, search]);

  const verified = allDomains.filter((domain) => domain.verified).length;

  const metrics = [
    {
      title: "Connected domains",
      value: allDomains.length,
      icon: Globe,
      description: "All registered domains",
    },
    {
      title: "Verified",
      value: verified,
      icon: CheckCircle2,
      description: "Ownership confirmed",
    },
    {
      title: "Pending verification",
      value: allDomains.length - verified,
      icon: Clock,
      description: "Awaiting DNS verification",
    },
  ];

  function addDomain({ hostname, owner }) {
    const domain = normalizeSchoolDomain(hostname);

    if (!domain) {
      throw new Error("Enter a valid domain hostname.");
    }

    saveDomains((current) => {
      if (
        [...assignedDomains, ...current].some(
          (item) => item.hostname === domain,
        )
      ) {
        throw new Error("That hostname is already registered.");
      }

      return [
        {
          hostname: domain,
          owner,
          type: owner === "Reseller workspace" ? "Reseller" : "School",
          verified: false,
        },
        ...current,
      ];
    });

    setSearch("");
    setNotice(`${domain} saved for verification.`);
  }

  function handleRefresh() {
    refreshDomains();
    setNotice("Local domain records refreshed.");
  }

  return (
    <div className="min-h-screen space-y-6 bg-slate-50 p-4 sm:p-6 lg:p-8">
      {/* Heading */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            Custom Domains
          </h1>
          <p className="mt-1 text-sm text-slate-700">
            Connect reseller and school domains with ownership verification.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setAdding(true)}
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-orange-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-orange-700"
        >
          <Plus size={18} />
          Add domain
        </button>
      </div>

      {/* Metrics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {metrics.map((metric) => (
          <MetricCard key={metric.title} {...metric} />
        ))}
      </div>

      {/* Search and actions */}
      <div className="flex flex-col gap-3 rounded-xl border border-slate-200 bg-white p-4 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search
            size={18}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-600"
          />
          <input
            type="text"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search domains..."
            className="w-full rounded-lg border border-slate-300 py-2.5 pl-10 pr-4 text-sm text-slate-900 outline-none placeholder:text-slate-500 focus:border-orange-500 focus:ring-2 focus:ring-orange-100"
          />
        </div>

        <button
          type="button"
          onClick={handleRefresh}
          className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-300 px-4 py-2.5 text-sm font-semibold text-slate-800 transition hover:bg-slate-100"
        >
          <RefreshCw size={16} />
          Refresh status
        </button>
      </div>

      {/* Domain table */}
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
        <div className="flex flex-col gap-1 border-b border-slate-200 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
          <h2 className="font-bold text-slate-900">Domain records</h2>
          <p className="text-xs font-medium text-slate-600">
            Showing {visible.length} of {allDomains.length} domains
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[850px] text-left">
            <thead className="bg-slate-100">
              <tr>
                {[
                  "Hostname",
                  "Assigned to",
                  "Type",
                  "DNS status",
                  "SSL status",
                  "Action",
                ].map((heading) => (
                  <th
                    key={heading}
                    className="px-5 py-3.5 text-xs font-bold uppercase tracking-wide text-slate-700"
                  >
                    {heading}
                  </th>
                ))}
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-200">
              {visible.length ? (
                visible.map((domain) => (
                  <tr
                    key={domain.hostname}
                    className="transition hover:bg-orange-50/50"
                  >
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-2">
                        <Globe size={16} className="shrink-0 text-slate-500" />
                        <span className="font-semibold text-slate-900">
                          {domain.hostname}
                        </span>
                      </div>
                    </td>

                    <td className="px-5 py-4 text-sm font-medium text-slate-800">
                      {domain.owner}
                    </td>

                    <td className="px-5 py-4">
                      <span className="rounded-md bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-800">
                        {domain.type}
                      </span>
                    </td>

                    <td className="px-5 py-4">
                      <StatusBadge
                        status={domain.verified ? "Verified" : "Pending"}
                      />
                    </td>

                    <td className="px-5 py-4">
                      <StatusBadge
                        status={domain.verified ? "Active" : "Pending"}
                      />
                    </td>

                    <td className="px-5 py-4">
                      <button
                        type="button"
                        onClick={() => select(domain)}
                        className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg border border-orange-200 bg-orange-50 px-3 py-2 text-xs font-bold text-orange-800 transition hover:border-orange-400 hover:bg-orange-100"
                      >
                        {domain.verified ? "Manage" : "Review DNS"}
                        <ExternalLink size={13} />
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan={6}
                    className="px-5 py-12 text-center text-sm font-medium text-slate-700"
                  >
                    No domains found matching your search.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* DNS instructions */}
      <section className="overflow-hidden rounded-xl border border-slate-200 bg-white">
        <div className="border-b border-slate-200 px-5 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-orange-50 text-orange-700">
              <Server size={21} />
            </div>

            <div>
              <h2 className="font-bold text-slate-900">Connect a domain</h2>
              <p className="mt-1 text-sm text-slate-600">
                DNS configuration overview.
              </p>
            </div>
          </div>
        </div>

        <div className="space-y-4 p-5">
          <DomainRecords />

          <div className="rounded-lg border border-amber-200 bg-amber-50 p-4">
            <p className="flex items-start gap-2 text-sm font-semibold text-amber-900">
              <AlertCircle size={17} className="mt-0.5 shrink-0" />
              Important configuration note
            </p>
            <p className="mt-2 text-xs leading-5 text-amber-900">
              These DNS records are examples. Your platform must provide the
              actual production values during domain provisioning. Refresh
              status currently reloads local records only; it does not perform a
              live DNS or SSL check.
            </p>
          </div>
        </div>
      </section>

      <p role="status" className="sr-only">
        {notice}
      </p>

      {/* Add domain */}
      {adding && (
        <DomainDialog
          schools={schools}
          onClose={() => setAdding(false)}
          onSave={addDomain}
        />
      )}

      {/* Domain details */}
      {selected && (
        <DomainDetailsDialog domain={selected} onClose={() => select(null)} />
      )}
    </div>
  );
}
