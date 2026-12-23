import React from "react";
import { CalendarCheck, GraduationCap, UsersRound } from "lucide-react";
import { SchoolRecords, countStatus, metric } from "../SchoolRecords";

export function TeachersAndStaff({ db, ...props }) {
  const metrics = [
    metric("Staff members", db.staff.length, UsersRound),
    metric(
      "Teachers",
      db.staff.filter(({ role }) => role === "Teacher").length,
      GraduationCap,
    ),
    metric("Active staff", countStatus(db.staff, "Active"), CalendarCheck),
  ];

  return <SchoolRecords {...props} type="staff" db={db} metrics={metrics} />;
}
