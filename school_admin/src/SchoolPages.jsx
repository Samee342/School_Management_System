import React from "react";
import { Overview } from "./pages/Overview";
import { Admissions } from "./pages/Admissions";
import { Students } from "./pages/Students";
import { ParentsAndGuardians } from "./pages/ParentsAndGuardians";
import { TeachersAndStaff } from "./pages/TeachersAndStaff";
import { AcademicSetup } from "./pages/AcademicSetup";
import { Attendance } from "./pages/Attendance";
import { Timetable } from "./pages/Timetable";
import { Examinations } from "./pages/Examinations";
import { HomeworkAndLearning } from "./pages/HomeworkAndLearning";
import { FeesAndFinance } from "./pages/Account/FeesAndFinance";
import { Accounting } from "./pages/Account/Accounting";
import { HrAndPayroll } from "./pages/Account/HrAndPayroll";
import { Library } from "./pages/Library";
import { Transport } from "./pages/Transport";
import { Hostel } from "./pages/Hostel";
import { InventoryAndAssets } from "./pages/Account/InventoryAndAssets";
import { NoticesAndEvents } from "./pages/NoticesAndEvents";
import { DocumentsAndIdCards } from "./pages/DocumentsAndIdCards";
import { WebsiteCms } from "./pages/WebsiteCms";
import { SchoolSettings } from "./pages/SchoolSettings";

const pages = {
  overview: Overview,
  admissions: Admissions,
  students: Students,
  guardians: ParentsAndGuardians,
  staff: TeachersAndStaff,
  academic: AcademicSetup,
  attendance: Attendance,
  timetable: Timetable,
  exams: Examinations,
  homework: HomeworkAndLearning,
  fees: FeesAndFinance,
  accounts: Accounting,
  payroll: HrAndPayroll,
  library: Library,
  transport: Transport,
  hostel: Hostel,
  inventory: InventoryAndAssets,
  notices: NoticesAndEvents,
  documents: DocumentsAndIdCards,
  website: WebsiteCms,
  settings: SchoolSettings,
};

export function SchoolPage({ id, ...props }) {
  const Page = pages[id];

  if (!Page) {
    return <div className="p-6">Page not found.</div>;
  }

  return <Page {...props} />;
}
