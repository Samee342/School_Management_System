import React, { useEffect, useRef, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  Download,
  Menu,
  PanelLeftClose,
  UsersRound,
  Plus,
  Search,
  X,
  BookOpen,
  Bus,
  CalendarCheck,
} from "lucide-react";
import "./admin-pages.css";

export const number = (value) => Number(value).toLocaleString("en-US");
export const money = (value) => `NPR ${number(value)}`;

const dateFormat = new Intl.DateTimeFormat("en-GB", {
  day: "2-digit",
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

export const date = (value) =>
  value ? dateFormat.format(new Date(value)) : "—";

export const column = (label, key, render) => ({
  label,
  value: typeof key === "function" ? key : (row) => row[key],
  render,
});

export const statusColumn = (label = "Status", key = "status") =>
  column(label, key, (value) => <Status value={value} />);

const positive = [
  "Active",
  "Accepted",
  "Enrolled",
  "Present",
  "Paid",
  "Verified",
  "Returned",
  "Completed",
  "Published",
  "Delivered",
  "Healthy",
  "Success",
  "Resolved",
  "Ready",
  "Available",
  "Posted",
];

const warning = [
  "Pending",
  "Partial",
  "Grace period",
  "Under review",
  "On leave",
  "Warning",
  "Draft",
  "Issued",
  "Planned",
  "Scheduled",
  "Processing",
  "In progress",
  "Open",
  "Due",
  "Invited",
];

const negative = [
  "Suspended",
  "Rejected",
  "Overdue",
  "Absent",
  "Failed",
  "Disabled",
  "High",
  "Inactive",
  "Unverified",
];

export function Status({ value }) {
  const tone = positive.includes(value)
    ? "positive"
    : warning.includes(value)
      ? "warning"
      : negative.includes(value)
        ? "negative"
        : "neutral";

  return (
    <span className="admin-status" data-tone={tone}>
      {value}
    </span>
  );
}

export function AdminHeading({ title, description, action, onAction }) {
  return (
    <header className="page-heading admin-heading">
      <div>
        <h1>{title}</h1>
        {description && <p>{description}</p>}
      </div>

      {action && (
        <button className="primary-button" type="button" onClick={onAction}>
          <Plus size={17} aria-hidden="true" />
          {action}
        </button>
      )}
    </header>
  );
}

export function AdminMetrics({ items = [] }) {
  return (
    <div
      className="admin-metrics"
      style={{ "--metric-count": items.length }}
      aria-label="Summary"
    >
      {items.map(({ label, value, icon: Icon, note }) => (
        <section className="card metric admin-metric" key={label}>
          {Icon && (
            <div className="metric-icon">
              <Icon size={24} aria-hidden="true" />
            </div>
          )}

          <div className="metric-body">
            <h2>{label}</h2>
            <strong>{value}</strong>
            {note && <p>{note}</p>}
          </div>
        </section>
      ))}
    </div>
  );
}

export function AdminCard({ heading, action, children, className = "" }) {
  return (
    <section className={`card admin-card ${className}`}>
      <div className="panel-heading">
        <h2>{heading}</h2>
        {action}
      </div>
      {children}
    </section>
  );
}
export function AdminTable({
  label,
  rows,
  columns,
  actions,
  onRowClick,
  selectedId,
}) {
  return (
    <div
      className="card table-scroll admin-table-wrap"
      tabIndex={0}
      role="region"
      aria-label={`${label} table`}
    >
      <table className="admin-table" aria-label={label}>
        <thead>
          <tr>
            {columns.map(({ label }) => (
              <th scope="col" key={label}>
                {label}
              </th>
            ))}
            {actions && <th scope="col">Actions</th>}
          </tr>
        </thead>

        <tbody>
          {rows.map((row) => (
            <tr
              key={row.id}
              onClick={onRowClick ? () => onRowClick(row) : undefined}
              className={onRowClick ? "admin-clickable-row" : undefined}
              data-selected={
                String(row.id) === String(selectedId) ? "true" : undefined
              }
            >
              {columns.map(({ label, value, render }, index) => {
                const raw = value(row);

                const text = render
                  ? render(raw, row)
                  : raw === "" || raw == null
                    ? "—"
                    : raw;

                return index === 0 ? (
                  <th scope="row" key={label}>
                    {text}
                  </th>
                ) : (
                  <td key={label}>{text}</td>
                );
              })}

              {actions && (
                <td onClick={(e) => e.stopPropagation()}>
                  <div className="admin-row-actions">{actions(row)}</div>
                </td>
              )}
            </tr>
          ))}

          {!rows.length && (
            <tr>
              <td
                className="admin-empty"
                colSpan={columns.length + Number(Boolean(actions))}
              >
                No matching records.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export function exportRecords(filename, columns, rows) {
  const values = [
    columns.map(({ label }) => label),
    ...rows.map((row) => columns.map(({ value }) => value(row))),
  ];

  const csv = values
    .map((row) =>
      row
        .map((value) => {
          const text = String(value ?? "");
          const safe = /^\s*[=+@\-\t\r\n]/.test(text) ? `'${text}` : text;
          return `"${safe.replaceAll('"', '""')}"`;
        })
        .join(","),
    )
    .join("\r\n");

  const url = URL.createObjectURL(
    new Blob(["\uFEFF", csv], { type: "text/csv;charset=utf-8" }),
  );

  const link = document.createElement("a");
  link.href = url;
  link.download = `${filename}.csv`;
  link.click();

  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function AdminDirectory({
  label,
  rows,
  columns,
  filters = [],
  actions,
  placeholder = "Search records",
  filename,
  pageSize = 8,
  onRowClick, // <-- ADD
  selectedId, // ADD THIS
}) {
  const [search, setSearch] = useState("");
  const [activeFilters, setFilters] = useState({});
  const [page, setPage] = useState(1);

  const query = search.trim().toLowerCase();

  const matched = rows.filter((row) => {
    const matchesSearch =
      !query ||
      columns.some(({ value }) =>
        String(value(row) ?? "")
          .toLowerCase()
          .includes(query),
      );

    const matchesFilters = filters.every(({ key, value }) => {
      if (!activeFilters[key]) return true;

      return String(value ? value(row) : row[key]) === activeFilters[key];
    });

    return matchesSearch && matchesFilters;
  });

  const pages = Math.max(1, Math.ceil(matched.length / pageSize));
  const current = Math.min(page, pages);
  const offset = (current - 1) * pageSize;
  const visible = matched.slice(offset, offset + pageSize);

  return (
    <div className="admin-directory">
      <div className="admin-toolbar">
        <label className="admin-search">
          <Search size={16} aria-hidden="true" />

          <input
            className="admin-control"
            aria-label={placeholder}
            placeholder={placeholder}
            type="search"
            value={search}
            onChange={(event) => {
              setSearch(event.target.value);
              setPage(1);
            }}
          />
        </label>

        {filters.map(({ key, label, options }) => (
          <select
            key={key}
            className="admin-control"
            aria-label={label}
            value={activeFilters[key] ?? ""}
            onChange={(event) => {
              const nextValue = event.target.value;

              setFilters((prev) => ({
                ...prev,
                [key]: nextValue,
                ...(key === "grade" ? { section: "" } : {}),
              }));

              setPage(1);
            }}
          >
            <option value="">All {label.toLowerCase()}</option>

            {options.map((option) => {
              const [optionKey, optionText] = Array.isArray(option)
                ? option
                : [option, option];

              return (
                <option key={optionKey} value={optionKey}>
                  {optionText}
                </option>
              );
            })}
          </select>
        ))}

        <button
          className="secondary-button"
          type="button"
          onClick={() => {
            setSearch("");
            setFilters({});
            setPage(1);
          }}
        >
          Reset
        </button>

        {filename && (
          <button
            className="secondary-button admin-export"
            type="button"
            disabled={!matched.length}
            onClick={() => exportRecords(filename, columns, matched)}
          >
            <Download size={15} aria-hidden="true" />
            Export CSV
          </button>
        )}
      </div>

      <AdminTable
        label={label}
        columns={columns}
        rows={visible}
        actions={actions}
        onRowClick={onRowClick}
        selectedId={selectedId}
        // <-- ADD
      />

      <div className="admin-pagination">
        <p aria-live="polite">
          Showing {matched.length ? offset + 1 : 0}–{offset + visible.length} of{" "}
          {matched.length} records
        </p>

        <div>
          <button
            className="secondary-button"
            type="button"
            disabled={current === 1}
            onClick={() => setPage(current - 1)}
            aria-label="Previous page"
          >
            <ChevronLeft size={16} />
          </button>

          <span>
            {current} / {pages}
          </span>

          <button
            className="secondary-button"
            type="button"
            disabled={current === pages}
            onClick={() => setPage(current + 1)}
            aria-label="Next page"
          >
            <ChevronRight size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}

/* --------------------------------------------------
   SEARCHABLE STUDENT FIELD
-------------------------------------------------- */

function StudentSearchField({ field }) {
  const { name, label, options = [], value, required = true } = field;

  const [selectedId, setSelectedId] = useState(value ?? "");
  const [query, setQuery] = useState("");
  const [isOpen, setIsOpen] = useState(false);

  const selectedStudent = options.find((student) => student.id === selectedId);

  const filteredStudents = options
    .filter((student) => {
      const search = query.trim().toLowerCase();

      if (!search) return true;

      return [student.name, student.id, student.grade, student.section].some(
        (item) =>
          String(item ?? "")
            .toLowerCase()
            .includes(search),
      );
    })
    .slice(0, 8);

  return (
    <div className="admin-field admin-field-wide student-search-field">
      <span>{label}</span>

      <div className="student-search-control">
        <div className="student-search-input-wrap">
          <Search size={17} aria-hidden="true" />

          <input
            className="admin-control"
            type="search"
            placeholder="Search by student name or ID..."
            value={isOpen ? query : (selectedStudent?.name ?? "")}
            onFocus={() => {
              setQuery("");
              setIsOpen(true);
            }}
            onChange={(event) => {
              setQuery(event.target.value);
              setIsOpen(true);
              setSelectedId("");
            }}
            aria-label={label}
            aria-expanded={isOpen}
            autoComplete="off"
          />

          {(selectedId || query) && (
            <button
              type="button"
              className="student-search-clear"
              aria-label="Clear student selection"
              onClick={() => {
                setSelectedId("");
                setQuery("");
                setIsOpen(true);
              }}
            >
              <X size={16} />
            </button>
          )}
        </div>

        {isOpen && (
          <div className="student-search-results">
            {filteredStudents.length > 0 ? (
              filteredStudents.map((student) => (
                <button
                  type="button"
                  key={student.id}
                  className="student-search-option"
                  onClick={() => {
                    setSelectedId(student.id);
                    setQuery("");
                    setIsOpen(false);
                  }}
                >
                  <span className="student-search-avatar">
                    {student.name?.charAt(0)?.toUpperCase() || "S"}
                  </span>

                  <span className="student-search-info">
                    <strong>{student.name}</strong>
                    <small>
                      {student.id} · {student.grade} · Section {student.section}
                    </small>
                  </span>
                </button>
              ))
            ) : (
              <p className="student-search-empty">No students found.</p>
            )}
          </div>
        )}

        <input
          type="hidden"
          name={name}
          value={selectedId}
          required={required}
        />

        {selectedStudent && !isOpen && (
          <p className="student-search-selected">
            Selected: {selectedStudent.id} · {selectedStudent.grade} · Section{" "}
            {selectedStudent.section}
          </p>
        )}
      </div>
    </div>
  );
}

/* --------------------------------------------------
   ADMIN FIELD
-------------------------------------------------- */

export function AdminField({ field }) {
  const {
    name,
    label,
    type = "text",
    options,
    value,
    required = true,
    min,
    max,
    step,
    wide,
    readOnly,
  } = field;

  if (type === "student-search") {
    return <StudentSearchField field={field} />;
  }

  if (type === "checkbox") {
    return (
      <label className="admin-check">
        <input type="checkbox" name={name} defaultChecked={value} />
        <span>{label}</span>
      </label>
    );
  }

  return (
    <label
      className={`admin-field${wide || type === "textarea" ? " admin-field-wide" : ""}`}
    >
      <span>{label}</span>

      {options ? (
        <select
          className="admin-control"
          name={name}
          defaultValue={value ?? ""}
          required={required}
        >
          {value == null && (
            <option value="">Select {label.toLowerCase()}</option>
          )}

          {options.map((option) => {
            const [id, text] = Array.isArray(option)
              ? option
              : [option, option];

            return (
              <option key={id} value={id}>
                {text}
              </option>
            );
          })}
        </select>
      ) : type === "textarea" ? (
        <textarea
          className="admin-control"
          name={name}
          rows="3"
          defaultValue={value}
          required={required}
          maxLength={1600}
        />
      ) : (
        <input
          className="admin-control"
          name={name}
          type={type}
          min={min}
          max={max}
          step={step}
          defaultValue={value}
          required={required}
          readOnly={readOnly}
          maxLength={240}
        />
      )}
    </label>
  );
}

/* --------------------------------------------------
   FORM VALUES
-------------------------------------------------- */

export function formValues(form, fields) {
  const formData = new FormData(form);

  return Object.fromEntries(
    fields.map(({ name, type, required = true }) => {
      if (type === "checkbox") {
        return [name, formData.has(name)];
      }

      const value = String(formData.get(name) ?? "").trim();

      if (required && !value) {
        throw new Error("Complete the required fields.");
      }

      return [name, type === "number" && value ? Number(value) : value];
    }),
  );
}

/* --------------------------------------------------
   ADMIN DIALOG
-------------------------------------------------- */

export function AdminDialog({ dialog, onClose }) {
  const ref = useRef(null);
  const [error, setError] = useState("");

  const { title, note, content, fields = [], save, submit = "Save" } = dialog;

  useEffect(() => {
    ref.current.showModal();
  }, []);

  function confirm(event) {
    event.preventDefault();

    try {
      save(formValues(event.currentTarget, fields));
      ref.current.close();
    } catch (failure) {
      setError(failure.message);
    }
  }

  return (
    <dialog
      className="admin-dialog"
      ref={ref}
      onClose={onClose}
      aria-labelledby="admin-dialog-title"
    >
      <header>
        <h2 id="admin-dialog-title">{title}</h2>

        <button
          type="button"
          className="icon-button"
          aria-label="Close dialog"
          onClick={() => ref.current.close()}
        >
          <X size={19} />
        </button>
      </header>

      {content}

      {note && <p className="admin-note">{note}</p>}

      {save ? (
        <form onSubmit={confirm} onChange={() => setError("")}>
          <div className="admin-form-grid">
            {fields.map((field) => (
              <AdminField key={field.name} field={field} />
            ))}
          </div>

          {error && (
            <p className="form-error" role="alert">
              {error}
            </p>
          )}

          <div className="admin-form-actions">
            <button
              className="secondary-button"
              type="button"
              onClick={() => ref.current.close()}
            >
              Cancel
            </button>

            <button className="primary-button" type="submit">
              {submit}
            </button>
          </div>
        </form>
      ) : (
        <div className="admin-form-actions">
          <button
            className="secondary-button"
            type="button"
            onClick={() => ref.current.close()}
          >
            Close
          </button>
        </div>
      )}
    </dialog>
  );
}

export function AdminDetails({ items }) {
  return (
    <dl className="admin-details">
      {items.map(([label, value]) => (
        <div key={label}>
          <dt>{label}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  );
}

/* --------------------------------------------------
   ADMIN STORE
-------------------------------------------------- */

export function useAdminStore(key, seed) {
  const seedRef = useRef(seed);

  function read() {
    try {
      const stored = JSON.parse(localStorage.getItem(key));

      if (stored?.version === 1) return stored;
    } catch {
      // The workspace can still render its sample records without storage.
    }

    return seedRef.current();
  }

  const [data, setData] = useState(read);

  useEffect(() => {
    function refresh(event) {
      if (event.key === key || event.key === null) {
        setData(read());
      }
    }

    window.addEventListener("storage", refresh);

    return () => window.removeEventListener("storage", refresh);
  }, [key]);

  function commit(update) {
    const next = update(read());

    try {
      localStorage.setItem(key, JSON.stringify(next));
    } catch {
      throw new Error("The changes could not be saved in this browser.");
    }

    setData(next);
  }

  return [data, commit];
}

export const readHash = () =>
  typeof location === "undefined" ? "" : location.hash.slice(1);

/* --------------------------------------------------
   SIDEBAR DROPDOWN CONFIG
-------------------------------------------------- */

const NAV_DROPDOWNS = [
  {
    key: "members",
    title: "School Members",
    icon: UsersRound,
    ids: ["students", "guardians", "staff"],
  },
  {
    key: "academic",
    title: "Academic Operations",
    icon: BookOpen,
    ids: ["academic", "attendance", "timetable", "exams"],
  },
  {
    key: "services",
    title: "School Services",
    icon: Bus,
    ids: ["library", "transport", "hostel"],
  },
];

export function AdminShell({
  groups,
  brand,
  subtitle,
  logo,
  breadcrumb,
  aliases,
  toolbar,
  children,
}) {
  const [route, setRoute] = useState(readHash);

  const [mobile, setMobile] = useState(
    () =>
      typeof window !== "undefined" &&
      window.matchMedia("(max-width: 720px)").matches,
  );

  const [desktopOpen, setDesktopOpen] = useState(true);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [openMenus, setOpenMenus] = useState({});

  const toggle = useRef(null);
  const close = useRef(null);
  const wasOpen = useRef(false);
  const userToggled = useRef(false);

  const activeId = aliases?.[route] ?? route;
  const navigation = groups.flatMap(({ links }) => links);
  const section = navigation.find(({ id }) => id === activeId) ?? navigation[0];
  const expanded = mobile ? drawerOpen : desktopOpen;

  const allLinks = navigation;

  const toggleMenu = (key) => {
    userToggled.current = true;
    setOpenMenus((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  useEffect(() => {
    if (userToggled.current) return;

    const next = {};

    for (const drop of NAV_DROPDOWNS) {
      next[drop.key] = drop.ids.includes(activeId);
    }

    setOpenMenus(next);
  }, [activeId]);

  useEffect(() => {
    const media = window.matchMedia("(max-width: 720px)");

    const onResize = (event) => {
      setMobile(event.matches);
      setDrawerOpen(false);
    };

    const onNavigate = () => {
      setRoute(readHash());
      setDrawerOpen(false);
      window.scrollTo(0, 0);
    };

    media.addEventListener("change", onResize);
    window.addEventListener("hashchange", onNavigate);

    return () => {
      media.removeEventListener("change", onResize);
      window.removeEventListener("hashchange", onNavigate);
    };
  }, []);

  useEffect(() => {
    if (!drawerOpen) {
      if (wasOpen.current) toggle.current?.focus();
      wasOpen.current = false;
      return;
    }

    wasOpen.current = true;
    close.current?.focus();

    const escape = (event) => {
      if (event.key === "Escape") setDrawerOpen(false);
    };

    window.addEventListener("keydown", escape);

    return () => window.removeEventListener("keydown", escape);
  }, [drawerOpen]);

  const renderDropdown = (drop) => {
    const subLinks = allLinks.filter(({ id }) => drop.ids.includes(id));

    if (!subLinks.length) return null;

    const isOpen = Boolean(openMenus[drop.key]);
    const hasActiveChild = drop.ids.includes(activeId);
    const DropdownIcon = drop.icon;

    return (
      <div className="admin-nav-dropdown" key={drop.key}>
        <button
          type="button"
          className="admin-nav-group-toggle"
          data-active={hasActiveChild || undefined}
          onClick={() => toggleMenu(drop.key)}
          aria-expanded={isOpen}
        >
          <DropdownIcon size={17} aria-hidden="true" />

          <span>{drop.title}</span>

          {isOpen ? <ChevronDown size={15} /> : <ChevronRight size={15} />}
        </button>

        {isOpen && (
          <div className="admin-nav-submenu">
            {subLinks.map(({ id, label, icon: SubIcon }) => {
              const Icon = SubIcon ?? CalendarCheck;

              return (
                <a
                  key={id}
                  href={`#${id}`}
                  aria-current={id === section.id ? "page" : undefined}
                  onClick={() => setDrawerOpen(false)}
                >
                  <Icon size={17} aria-hidden="true" />
                  {label}
                </a>
              );
            })}
          </div>
        )}
      </div>
    );
  };

  const dropdownForId = (id) => NAV_DROPDOWNS.find((d) => d.ids.includes(id));

  const renderedDropdowns = new Set();

  return (
    <div
      className={`app-shell${desktopOpen ? "" : " admin-sidebar-collapsed"}`}
    >
      {drawerOpen && (
        <button
          className="drawer-backdrop"
          type="button"
          tabIndex={-1}
          aria-label="Close sidebar"
          onClick={() => setDrawerOpen(false)}
        />
      )}

      <aside
        className={`sidebar${drawerOpen ? " sidebar-open" : ""}`}
        id="admin-sidebar"
        role={drawerOpen ? "dialog" : undefined}
        aria-modal={drawerOpen || undefined}
        aria-label="Workspace sidebar"
      >
        <button
          ref={close}
          className="icon-button admin-sidebar-close"
          type="button"
          aria-label="Close sidebar"
          onClick={() => setDrawerOpen(false)}
        >
          <X size={19} />
        </button>

        <a
          className="brand"
          href="#overview"
          onClick={() => setDrawerOpen(false)}
        >
          {logo}
          <strong>{brand}</strong>
          <span>{subtitle}</span>
        </a>

        <nav className="main-nav admin-nav" aria-label={subtitle}>
          {groups.map(({ label, links }, index) => (
            <div className="admin-nav-group" key={label ?? index}>
              {label && <p>{label}</p>}

              {links.map(({ id, label, icon: Icon }) => {
                const drop = dropdownForId(id);

                if (!drop) {
                  return (
                    <a
                      key={id}
                      href={`#${id}`}
                      aria-current={id === section.id ? "page" : undefined}
                      onClick={() => setDrawerOpen(false)}
                    >
                      <Icon size={17} aria-hidden="true" />
                      {label}
                    </a>
                  );
                }

                if (renderedDropdowns.has(drop.key)) return null;

                renderedDropdowns.add(drop.key);

                return renderDropdown(drop);
              })}
            </div>
          ))}
        </nav>
      </aside>

      <div className="workspace" inert={drawerOpen || undefined}>
        <header className="topbar">
          <div className="admin-topbar-start">
            <button
              ref={toggle}
              className="icon-button admin-sidebar-toggle"
              type="button"
              aria-controls="admin-sidebar"
              aria-expanded={expanded}
              aria-label={expanded ? "Close sidebar" : "Open sidebar"}
              onClick={() =>
                mobile
                  ? setDrawerOpen(!drawerOpen)
                  : setDesktopOpen(!desktopOpen)
              }
            >
              {expanded ? <PanelLeftClose size={21} /> : <Menu size={21} />}
            </button>

            <nav className="breadcrumbs" aria-label="Breadcrumb">
              <a href="#overview">{breadcrumb}</a>
              <span aria-hidden="true">/</span>
              <span aria-current="page">{section.label}</span>
            </nav>
          </div>

          {toolbar(section.id)}
        </header>

        <main className="main-content">{children(section.id)}</main>
      </div>
    </div>
  );
}

export function AdminTrend({ title, points, first, second, max, step }) {
  const axis = Array.from(
    { length: Math.floor(max / step) + 1 },
    (_, index) => max - index * step,
  );

  return (
    <section className="card panel revenue-panel" aria-label={title}>
      <div className="panel-heading">
        <h2>{title}</h2>

        <div className="revenue-legend">
          <span>
            <i className="swatch billed" />
            {first}
          </span>

          <span>
            <i className="swatch collected" />
            {second}
          </span>
        </div>
      </div>

      <div className="chart">
        <div className="chart-scale" aria-hidden="true">
          {axis.map((value) => (
            <span key={value}>{money(value)}</span>
          ))}
        </div>

        <div className="chart-plot" style={{ "--month-count": points.length }}>
          <div className="chart-grid" aria-hidden="true">
            {axis.map((value) => (
              <i key={value} />
            ))}
          </div>

          {points.map(({ label, a, b }) => (
            <div
              className="chart-month"
              key={label}
              tabIndex={0}
              aria-label={`${label}. ${first} ${money(a)}. ${second} ${money(b)}.`}
            >
              <div className="month-bars" aria-hidden="true">
                <i
                  className="bar billed"
                  style={{ height: `${(a / max) * 100}%` }}
                />

                <i
                  className="bar collected"
                  style={{ height: `${(b / max) * 100}%` }}
                />
              </div>

              <span className="month-label" aria-hidden="true">
                {label}
              </span>

              <span className="chart-tooltip" aria-hidden="true">
                <strong>{label}</strong>
                {first} {money(a)}
                <br />
                {second} {money(b)}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function AdminRing({ title, total, statuses, label, count }) {
  let share = 0;

  const stops = statuses.map(({ value, color }) => {
    const start = share;
    share += total ? (value / total) * 100 : 0;

    return `${color} ${start}% ${share}%`;
  });

  return (
    <AdminCard heading={title}>
      <div className="status-content">
        <div
          className="donut"
          style={{
            "--ring": total ? `conic-gradient(${stops.join(", ")})` : "#ebe7e5",
          }}
          aria-hidden="true"
        >
          <div>
            <strong>{count}</strong>
            <span>{label}</span>
          </div>
        </div>

        <dl className="status-legend">
          {statuses.map(({ label, value, color }) => (
            <div key={label}>
              <dt>
                <i className="swatch" style={{ backgroundColor: color }} />
                {label}
              </dt>

              <dd>
                {number(value)} (
                {(total ? (value / total) * 100 : 0).toFixed(1)}%)
              </dd>
            </div>
          ))}

          <div className="status-total">
            <dt>Total</dt>
            <dd>{number(total)}</dd>
          </div>
        </dl>
      </div>
    </AdminCard>
  );
}
