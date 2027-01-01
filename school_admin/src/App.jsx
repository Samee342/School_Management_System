import React, { createContext, useContext, useEffect, useState } from "react";
import {
  BrowserRouter,
  Navigate,
  Route,
  Routes,
  useParams,
} from "react-router-dom";

import { Bell } from "lucide-react";

import AdminLayout from "./components/AdminLayout";
import TeacherLayout from "./components/TeacherLayout";
import { AdminDialog, date, useAdminStore } from "./AdminUI";
import { SchoolPage } from "./SchoolPages";
import { seedSchool } from "./school-model";
import { currentYear, previousYear } from "./school-data";

import { Transport } from "./pages/Transport";
import TransportDetails from "./pages/RouteDetailsPage";
import RoomDetails from "./pages/RoomDetails";
import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";

import StudentReport from "./pages/Reports/StudentReport";
import TeacherReport from "./pages/Reports/TeacherReport";
import FinanceReport from "./pages/Reports/FinanceReport";

// --------------------------------------------------
// TEACHER PAGES
// --------------------------------------------------

import Dashboard from "./pages/Teacher/Dashboard";
import TeacherClasses from "./pages/Teacher/TeacherClasses";
import Examination from "./pages/Teacher/ExaminationAndMarks";
import NoticeAnnouncement from "./pages/Teacher/NoticeAnnouncement";
import Documents from "./pages/Teacher/Documents";
import TeacherAttendance from "./pages/Teacher/TeacherAttendance";
import TeacherTimetable from "./pages/Teacher/TeacherTimetable";
import TeacherHomework from "./pages/Teacher/TeacherHomework";
import SettingsPage from "./pages/Teacher/SettingsPage";
import ParentNotices from "./pages/Parent/ParentNotices";
//-----------------------------------------------------------
//Student Pages
import StudentLayout from "./components/StudentLayout";
import StudentDashboard from "./pages/Student/Dashboard";
import StudentAttendance from "./pages/Student/Attendance";
import StudentTimetable from "./pages/Student/Timetable";
import StudentHomework from "./pages/Student/Homework";
import StudentResults from "./pages/Student/Results";
import StudentFees from "./pages/Student/Fees";
import StudentProfile from "./pages/Student/Profile";
import ParentLayout from "./components/ParentLayout";
import ParentDashboard from "./pages/Parent/Dashboard";
import TeacherAccounts from "./pages/Teacher/TeacherAccounts";
import ProtectedRoute from "./components/ProtectedRoute";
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
// ADMIN PAGE ROUTE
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
// TRANSPORT DETAILS ROUTE
// --------------------------------------------------

function TransportDetailsRoute() {
  return <TransportDetails />;
}

// --------------------------------------------------
// HOSTEL ROOM DETAILS ROUTE
// --------------------------------------------------

function HostelRoomDetailsRoute() {
  const { roomId } = useParams();

  return <RoomDetails roomId={roomId} />;
}

// --------------------------------------------------
// TEACHER ROUTE WRAPPER
// --------------------------------------------------

function TeacherPageRoute({ element }) {
  const { db, commit, showDialog, notify } = useSchoolWorkspace();

  return React.cloneElement(element, {
    db,
    commit,
    showDialog,
    notify,
  });
}

//Student Wrapper
function StudentPageRoute({ element }) {
  const { db, commit, showDialog, notify } = useSchoolWorkspace();

  return React.cloneElement(element, {
    db,
    commit,
    showDialog,
    notify,
  });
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
        {/* LOGIN */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* ============ ADMIN ROUTES ============ */}

        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<Navigate to="dashboard" replace />} />
          <Route path="transport" element={<Transport />} />

          {/* Transport details */}
          <Route
            path="transport/:routeId"
            element={<TransportDetailsRoute />}
          />

          {/* Hostel room details */}
          <Route path="hostel/:roomId" element={<HostelRoomDetailsRoute />} />

          {/* REPORT ROUTES */}
          <Route path="reports/students" element={<StudentReport />} />

          <Route path="reports/teachers" element={<TeacherReport />} />
          <Route path="reports/finance" element={<FinanceReport />} />

          {/* Other admin pages */}
          <Route path=":pageId" element={<SchoolPageRoute />} />
        </Route>

        {/* ============ TEACHER ROUTES ============ */}

        <Route path="/teacher" element={<TeacherLayout />}>
          <Route index element={<Navigate to="dashboard" replace />} />

          <Route
            path="dashboard"
            element={<TeacherPageRoute element={<Dashboard />} />}
          />

          <Route
            path="classes"
            element={<TeacherPageRoute element={<TeacherClasses />} />}
          />

          <Route
            path="attendance"
            element={<TeacherPageRoute element={<TeacherAttendance />} />}
          />

          <Route
            path="timetable"
            element={<TeacherPageRoute element={<TeacherTimetable />} />}
          />

          <Route
            path="homework"
            element={<TeacherPageRoute element={<TeacherHomework />} />}
          />

          <Route
            path="examination"
            element={<TeacherPageRoute element={<Examination />} />}
          />

          <Route
            path="notices"
            element={<TeacherPageRoute element={<NoticeAnnouncement />} />}
          />
          <Route
            path="accounts"
            element={<TeacherPageRoute element={<TeacherAccounts />} />}
          />

          <Route
            path="documents"
            element={<TeacherPageRoute element={<Documents />} />}
          />

          <Route
            path="settings"
            element={<TeacherPageRoute element={<SettingsPage />} />}
          />
        </Route>
        {/*Student Routes */}
        {/* ============ STUDENT ROUTES ============ */}
        <Route element={<ProtectedRoute allowedRole="parent" />}>
          <Route
            path="/parent"
            element={<StudentPageRoute element={<ParentLayout />} />}
          >
            <Route index element={<Navigate to="dashboard" replace />} />

            <Route
              path="dashboard"
              element={<StudentPageRoute element={<ParentDashboard />} />}
            />
            <Route
              path="children"
              element={<StudentPageRoute element={<StudentDashboard />} />}
            />
            <Route
              path="attendance"
              element={<StudentPageRoute element={<StudentAttendance />} />}
            />
            <Route
              path="timetable"
              element={<StudentPageRoute element={<StudentTimetable />} />}
            />
            <Route
              path="homework"
              element={<StudentPageRoute element={<StudentHomework />} />}
            />
            <Route
              path="results"
              element={<StudentPageRoute element={<StudentResults />} />}
            />
            <Route
              path="fees"
              element={<StudentPageRoute element={<StudentFees />} />}
            />
            <Route
              path="profile"
              element={<StudentPageRoute element={<StudentProfile />} />}
            />
            <Route
              path="notices"
              element={<StudentPageRoute element={<ParentNotices />} />}
            />
          </Route>
        </Route>
        {/* ============ FALLBACK ============ */}

        <Route path="*" element={<Navigate to="/admin/dashboard" replace />} />
      </Routes>

      {/* GLOBAL DIALOG */}
      {dialog && (
        <AdminDialog dialog={dialog} onClose={() => showDialog(null)} />
      )}

      {/* GLOBAL NOTIFICATION */}
      {notice && (
        <p className="admin-toast" role="status">
          {notice}
        </p>
      )}
    </SchoolContext.Provider>
  );
}

// --------------------------------------------------
// APP
// --------------------------------------------------

export default function App() {
  return (
    <BrowserRouter>
      <SchoolWorkspace />
    </BrowserRouter>
  );
}
