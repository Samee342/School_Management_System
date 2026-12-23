import React, { createContext, useContext, useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  BrowserRouter,
  Navigate,
  Route,
  Routes,
  useParams,
} from "react-router-dom";

import { Bell } from "lucide-react";

import AdminLayout from "./componenets/AdminLayout";
import { AdminDialog, date, useAdminStore } from "./AdminUI";
import { SchoolPage } from "./SchoolPages";
import { seedSchool } from "./school-model";
import { currentYear, previousYear } from "./school-data";
import TransportDetails from "./pages/RouteDetailsPage"; // <-- ADD (adjust path to match where you put the details page)

import "./styles.css";
import "./school-workspace.css";

// --------------------------------------------------
// SCHOOL CONTEXT
// --------------------------------------------------

const SchoolContext = createContext(null);

function useSchoolWorkspace() {
  return useContext(SchoolContext);
}

// --------------------------------------------------
// TOOLBAR
// --------------------------------------------------

function Toolbar() {
  const { year, setYear, db } = useSchoolWorkspace();

  const notices = db.notices
    .filter(({ status }) => status === "Published")
    .slice(0, 3);

  const close = (event) => {
    event.currentTarget.closest("details").open = false;
  };

  return (
    <div className="topbar-actions">
      <label className="year-control">
        <span className="year-caption">Academic year</span>

        <select
          className="year-select"
          aria-label="Academic year"
          value={year}
          onChange={(event) => setYear(event.target.value)}
        >
          <option value={currentYear}>{currentYear}</option>
          <option value={previousYear}>{previousYear}</option>
        </select>
      </label>

      <details className="popover notifications" name="school-menus">
        <summary className="icon-button" aria-label="Notifications">
          <Bell size={20} />
          {notices.length > 0 && <span className="notification-dot" />}
        </summary>

        <div className="popover-panel notification-panel">
          <strong>Recent notices</strong>

          <ul>
            {notices.map(({ id, title, date: day }) => (
              <li key={id}>
                {title}
                <time dateTime={day}>{date(day)}</time>
              </li>
            ))}
          </ul>

          <a href="/admin/notices" onClick={close}>
            View notices
          </a>
        </div>
      </details>

      <span className="topbar-divider" />

      <details className="popover account" name="school-menus">
        <summary className="account-button">
          <span className="avatar" aria-hidden="true">
            SA
          </span>
          <span className="account-name">School Admin</span>
        </summary>

        <div className="popover-panel">
          <a href="/admin/settings" onClick={close}>
            School Settings
          </a>
        </div>
      </details>
    </div>
  );
}

// --------------------------------------------------
// PAGE ROUTE
// --------------------------------------------------

const pageAliases = {
  dashboard: "overview",
  parents: "guardians",
  examinations: "exams",
  teachers: "staff",
  academics: "academic",
  finance: "fees",
  calendar: "notices",
};

function SchoolPageRoute() {
  const { pageId } = useParams();

  const { db, commit, showDialog, notify } = useSchoolWorkspace();

  const id = pageAliases[pageId] || pageId;

  return (
    <SchoolPage
      key={id}
      id={id}
      db={db}
      commit={commit}
      showDialog={showDialog}
      notify={notify}
    />
  );
}

// --------------------------------------------------
// TRANSPORT DETAILS ROUTE  (NEW)
// --------------------------------------------------

function TransportDetailsRoute() {
  const { routeId } = useParams();
  const { db } = useSchoolWorkspace();

  const route = db.transport.find((r) => r.id === routeId);

  if (!route) {
    return <Navigate to="/admin/transport" replace />;
  }

  return <TransportDetails db={db} route={route} />;
}

// --------------------------------------------------
// SCHOOL WORKSPACE
// --------------------------------------------------

function SchoolWorkspace() {
  const [year, setYear] = useState(currentYear);

  const [db, commit] = useAdminStore(`school-admin.workspace.${year}`, () =>
    seedSchool(year),
  );

  const [dialog, showDialog] = useState(null);
  const [notice, notify] = useState("");

  useEffect(() => {
    if (!notice) return;

    const timer = window.setTimeout(() => {
      notify("");
    }, 3600);

    return () => window.clearTimeout(timer);
  }, [notice]);

  const contextValue = {
    year,
    setYear,
    db,
    commit,
    showDialog,
    notify,
  };

  return (
    <SchoolContext.Provider value={contextValue}>
      <Routes>
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<Navigate to="dashboard" replace />} />

          <Route
            path="transport/:routeId"
            element={<TransportDetailsRoute />}
          />

          <Route path=":pageId" element={<SchoolPageRoute />} />
        </Route>

        <Route path="*" element={<Navigate to="/admin/dashboard" replace />} />
      </Routes>

      {dialog && (
        <AdminDialog dialog={dialog} onClose={() => showDialog(null)} />
      )}

      {notice && (
        <p className="admin-toast" role="status">
          {notice}
        </p>
      )}
    </SchoolContext.Provider>
  );
}

// --------------------------------------------------
// ROOT
// --------------------------------------------------

function Main() {
  return (
    <BrowserRouter>
      <SchoolWorkspace />
    </BrowserRouter>
  );
}

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <Main />
  </React.StrictMode>,
);
