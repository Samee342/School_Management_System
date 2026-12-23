import React from "react";
import { ClipboardList } from "lucide-react";
import {
  AdminDirectory,
  AdminHeading,
  AdminMetrics,
  Status,
  column,
  date,
  money,
  number,
  statusColumn,
} from "./AdminUI";
import {
  byId,
  invoiceStatus,
  saveSchoolRecord,
  schoolGrades,
  snapshotDate,
} from "./school-model";
import { editorFields, schoolSections } from "./school-sections";

export const gradeFilter = {
  key: "grade",
  label: "grades",
  options: schoolGrades,
};

export const action = (label, onClick) => (
  <button
    className="secondary-button admin-small"
    type="button"
    onClick={onClick}
  >
    {label}
  </button>
);

export const metric = (label, value, icon = ClipboardList) => ({
  label,
  value: typeof value === "number" ? number(value) : value,
  icon,
});
export const countStatus = (rows, status) =>
  rows.filter((row) => row.status === status).length;

export function editSchoolRecord(key, db, showDialog, commit, row) {
  const spec = schoolSections[key];
  showDialog({
    title: row
      ? `Edit ${spec.action.replace(/^(Add|Create|New|Issue)\s+/i, "")}`
      : spec.action,
    fields: editorFields(key, db, row),
    note:
      key === "pages" || key === "documents" || key === "payroll"
        ? "This record is saved in the local demo workspace."
        : undefined,
    save: (values) =>
      commit((current) =>
        saveSchoolRecord(
          current,
          key,
          key === "students" && !row
            ? { ...values, attendance: "Unmarked" }
            : values,
          row?.id,
        ),
      ),
  });
}

export function columnsFor(key, db) {
  const { fields, hidden = [] } = schoolSections[key];

  const extraColumns =
    key === "staff"
      ? [column("Phone No.", "phone"), column("Address", "address")]
      : [];

  return [
    column("ID", "id"),
    ...fields
      .filter(({ name }) => !hidden.includes(name))
      .map(({ name, label, lookup, type, currency }) => {
        if (name === "status") return statusColumn();

        return column(
          label,
          lookup ? (row) => lookup(db, row[name]) : name,
          type === "date" ? date : currency ? money : undefined,
        );
      }),
    ...extraColumns,
  ];
}

export function schoolFilters(key, db = {}) {
  const { fields = [] } = schoolSections[key] ?? {};

  const filters = [];

  if (fields.some(({ name }) => name === "grade")) {
    filters.push(gradeFilter);
  }

  const status = fields.find(({ name }) => name === "status");

  if (status) {
    filters.push({
      key: "status",
      label: "statuses",
      options: status.options,
    });
  }

  return filters;
}

export function SchoolRecords({
  type,
  db,
  showDialog,
  commit,
  metrics,
  columns = columnsFor(type, db),
  rowActions,
  children,
  rows,
  onSelect,
  selectedId, // <-- ADD THIS
}) {
  const spec = schoolSections[type];

  const edit = (row) => editSchoolRecord(type, db, showDialog, commit, row);

  function actions(row) {
    const editButton = action("Edit", () => edit(row));
    return rowActions ? rowActions(row, editButton) : editButton;
  }

  return (
    <div className="admin-page">
      <AdminHeading
        title={spec.title}
        description={spec.description}
        action={spec.action}
        onAction={() => edit()}
      />

      {metrics?.length > 0 && <AdminMetrics items={metrics} />}

      {children}

      <AdminDirectory
        label={spec.title}
        rows={rows ?? db[type] ?? []}
        columns={columns}
        filters={type === "students" ? [] : schoolFilters(type, db)}
        filename={`school-${type}`}
        actions={actions}
        onRowClick={onSelect}
        selectedId={selectedId} // ADD THIS
        // <-- ADD THIS
      />
    </div>
  );
}

export function invoiceColumns(db) {
  const today = snapshotDate(db.year);
  return [
    column("Invoice", "id"),
    column(
      "Student",
      ({ student }) => byId(db.students, student)?.name ?? student,
    ),
    column("Fee head", "head"),
    column("Amount", "amount", money),
    column("Paid", "paid", money),
    column("Balance", ({ amount, paid }) => amount - paid, money),
    column("Due date", "due", date),
    column(
      "Status",
      (row) => invoiceStatus(row, today),
      (status) => <Status value={status} />,
    ),
  ];
}

export function SchoolTabs({ choices, current, onChange }) {
  return (
    <div className="admin-tabs" role="group" aria-label="Section">
      {choices.map((name) => (
        <button
          className="secondary-button"
          type="button"
          key={name}
          aria-pressed={current === name}
          onClick={() => onChange(name)}
        >
          {name}
        </button>
      ))}
    </div>
  );
}
