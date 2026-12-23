import React from "react";
import {
  AdminCard,
  AdminDetails,
  AdminField,
  AdminHeading,
  formValues,
  number,
} from "../AdminUI";
import { seedSchool } from "../school-model";
import { action } from "../SchoolRecords";

export function SchoolSettings({ db, commit, showDialog, notify }) {
  const fields = [
    { name: "name", label: "School display name" },
    { name: "principal", label: "Principal's name" },
    { name: "website", label: "School website", type: "url" },
    {name:"motto", label:"School's motto"},
    { name: "email", label: "School email", type: "email", required: false },
    { name: "phone", label: "Phone", type: "tel", required: false },
    { name: "address", label: "Address", required: false },
    {
      name: "locale",
      label: "Default language",
      options: ["English", "Nepali"],
    },
    { name: "timezone", label: "Timezone", options: ["Asia/Kathmandu", "UTC"] },
    { name: "theme", label: "Primary color", type: "color" },
    { name: "absenceAlerts", label: "Absence alerts", type: "checkbox" },
    { name: "feeReminders", label: "Fee reminders", type: "checkbox" },
  ].map((field) => ({ ...field, value: db.settings[field.name] }));
  function save(event) {
    event.preventDefault();
    try {
      const settings = formValues(event.currentTarget, fields);
      commit((current) => ({ ...current, settings }));
      notify("School settings saved.");
    } catch (error) {
      notify(error.message);
    }
  }

  return (
    <div className="admin-page">
      <AdminHeading
        title="School Settings"
        description="Manage school identity, defaults, and notification preferences."
      />
      <div className="admin-grid two">
        <div className="admin-stack">
          <AdminCard heading="School profile and branding">
            <form key={JSON.stringify(db.settings)} onSubmit={save}>
              <div className="admin-form-grid">
                {fields.map((field) => (
                  <AdminField field={field} key={field.name} />
                ))}
              </div>
              <div className="admin-form-actions">
                <button className="primary-button" type="submit">
                  Save settings
                </button>
              </div>
            </form>
          </AdminCard>
          <AdminCard heading="Demo data">
            <p className="admin-caption">
              Restore the sample records for {db.year}.
            </p>
            {action("Reset prototype", () =>
              showDialog({
                title: "Reset demo data",
                note: `Reset browser-local school records for ${db.year}?`,
                submit: "Reset demo data",
                save: () => {
                  commit(() => seedSchool(db.year, false));
                  notify("Sample school data restored.");
                },
              }),
            )}
          </AdminCard>
        </div>
        <div className="admin-stack">
          <AdminCard heading="School brand preview">
            <div
              className="admin-brand-preview"
              style={{ "--school-preview": db.settings.theme }}
            >
              <strong>{db.settings.name}</strong>
              <p>{db.settings.motto||'School workspace'}</p> 
              <p>{db.settings.principal ||"Principal's name"}</p>
              <p><a href={db.settings.website} target="_blank" rel="noopener noreferer">{db.settings.website || "School website"}</a></p>
              <p>{}</p>
              <span>Overview</span>
              <div>
                Students <strong>{number(db.students.length)}</strong>
              </div>
            </div>
          </AdminCard>
          <AdminCard heading="Academic preferences">
            <AdminDetails
              items={[
                ["Academic year", db.year],
                ["Currency", "NPR"],
                ["Date handling", "AD dates"],
              ]}
            />
          </AdminCard>
        </div>
      </div>
    </div>
  );
}
