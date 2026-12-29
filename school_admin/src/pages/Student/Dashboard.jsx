import {
  CalendarDays,
  Clock,
  BookOpen,
  ClipboardCheck,
  Wallet,
  GraduationCap,
  Bell,
  ArrowUpRight,
  FileText,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";
import { useOutletContext } from "react-router-dom";
const StudentDashboard = ({ db }) => {
  const { selectedChildId } = useOutletContext();

  const student = db?.students?.find(
    (item) => item.id === selectedChildId
  );

  if (!student) {
    return <p className="p-6">Student record not found.</p>;
  }

  const today = new Date().toISOString().slice(0, 10);

  const formatDate = (date) =>
    new Date(date + "T00:00:00").toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });

  // Student fees
  const invoices = (db.invoices || []).filter(
    (invoice) => invoice.student === student.id,
  );

  const totalFees = invoices.reduce(
    (total, invoice) => total + invoice.amount,
    0,
  );

  const paidFees = invoices.reduce((total, invoice) => total + invoice.paid, 0);

  const pendingFees = totalFees - paidFees;

  // Student homework
  const homework = (db.homework || [])
    .filter(
      (item) => item.grade === student.grade && item.status === "Published",
    )
    .sort((a, b) => a.due.localeCompare(b.due));

  const pendingHomework = homework.filter((item) => item.due >= today);

  // Today's timetable
  const todayName = new Intl.DateTimeFormat("en-US", {
    weekday: "long",
  }).format(new Date());

  const todayClasses = (db.timetable || [])
    .filter(
      (item) =>
        item.grade === student.grade &&
        item.section === student.section &&
        item.day === todayName,
    )
    .sort((a, b) => a.start.localeCompare(b.start));

  // Attendance summary
  const attendanceRecords = Object.values(db.attendance || {})
    .map((day) => day?.[student.id])
    .filter(Boolean);

  const presentCount = attendanceRecords.filter(
    (status) => status === "Present" || status === "Late",
  ).length;

  const attendancePercentage = attendanceRecords.length
    ? Math.round((presentCount / attendanceRecords.length) * 100)
    : (student.attendance ?? null);

  // Exam results
  const studentMarks = Object.entries(db.marks || {})
    .flatMap(([examId, marks]) =>
      (Array.isArray(marks) ? marks : []).map((mark) => ({
        ...mark,
        examId,
      })),
    )
    .filter((mark) => mark.student === student.id);
  const results = studentMarks
    .map((mark) => {
      const exam = (db.exams || []).find(
        (item) => item.id === mark.exam || item.id === mark.examId,
      );

      return exam ? { ...mark, exam } : null;
    })
    .filter((item) => item && item.exam.status === "Published");
      const performanceData = results.map((item) => ({
    subject: item.exam.subject,
    marks: Number(item.score),
    fullMarks: Number(item.exam.full),
  }));


  // Published school notices
  const notices = (db.notices || [])
    .filter((notice) => notice.status === "Published")
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 3);

  const StatCard = ({ title, value, subtitle, icon: Icon, color }) => (
    <div className="rounded-xl border border-slate-200 bg-white p-5">
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-slate-500">{title}</p>
        <div className={`rounded-lg p-2 ${color}`}>
          <Icon size={20} />
        </div>
      </div>
      <h2 className="mt-4 text-2xl font-bold text-slate-800">{value}</h2>
      <p className="mt-1 text-xs text-slate-500">{subtitle}</p>
    </div>
  );

  return (
    <div className="space-y-6">
      {/* Welcome section */}
      <section className="rounded-2xl  bg-amber-700 p-7 text-white">
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <div>
            <p className="text-sm text-slate-300">Student Portal / Dashboard</p>
            <h1 className="mt-2 text-3xl font-bold">
              Welcome, {student.name}!
            </h1>
            <p className="mt-2 text-sm text-slate-300">
              Here's your academic overview and school updates.
            </p>
          </div>

          <div className="rounded-xl border border-white/20 bg-white/10 px-5 py-4">
            <p className="text-xs text-slate-300">Current Class</p>
            <p className="mt-1 text-xl font-semibold">
              {student.grade} - {student.section}
            </p>
            <p className="mt-1 text-xs text-slate-300">
              Roll No. {student.roll}
            </p>
          </div>
        </div>
      </section>

      {/* Overview cards */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Attendance"
          value={
            attendancePercentage !== null ? `${attendancePercentage}%` : "N/A"
          }
          subtitle="Based on recorded attendance"
          icon={ClipboardCheck}
          color="bg-blue-50 text-blue-600"
        />

        <StatCard
          title="Pending Homework"
          value={pendingHomework.length}
          subtitle="Published assignments"
          icon={BookOpen}
          color="bg-amber-50 text-amber-600"
        />

        <StatCard
          title="Exam Results"
          value={results.length}
          subtitle="Published results"
          icon={GraduationCap}
          color="bg-emerald-50 text-emerald-600"
        />

        <StatCard
          title="Outstanding Fees"
          value={`Rs. ${pendingFees.toLocaleString()}`}
          subtitle="Remaining fee balance"
          icon={Wallet}
          color="bg-rose-50 text-rose-600"
        />
      </section>

      {/* Main content */}
      <section className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        {/* Timetable */}
        <div className="rounded-xl border border-slate-200 bg-white xl:col-span-2">
          <div className="flex items-center justify-between border-b border-slate-100 p-5">
            <div>
              <h2 className="font-semibold text-slate-800">
                Today's Timetable
              </h2>
              <p className="mt-1 text-xs text-slate-500">{todayName}</p>
            </div>
            <CalendarDays className="text-slate-400" size={21} />
          </div>

          <div className="divide-y divide-slate-100">
            {todayClasses.length ? (
              todayClasses.map((item, index) => (
                <div
                  key={`${item.subject}-${index}`}
                  className="flex items-center gap-4 p-5"
                >
                  <div className="rounded-lg bg-slate-100 p-3 text-slate-600">
                    <BookOpen size={20} />
                  </div>

                  <div className="min-w-0 flex-1">
                    <h3 className="font-medium text-slate-800">
                      {item.subject}
                    </h3>
                    <p className="mt-1 text-xs text-slate-500">
                      Room: {item.room}
                    </p>
                  </div>

                  <div className="text-right text-xs text-slate-500">
                    <p>{item.start}</p>
                    <p className="mt-1">{item.end}</p>
                  </div>
                </div>
              ))
            ) : (
              <p className="p-6 text-sm text-slate-500">
                No timetable entries found for today.
              </p>
            )}
          </div>
        </div>

        {/* Fee summary */}
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <div className="flex items-center justify-between">
            <h2 className="font-semibold text-slate-800">Fee Summary</h2>
            <Wallet className="text-slate-400" size={21} />
          </div>

          <div className="mt-6 space-y-5">
            <div>
              <p className="text-sm text-slate-500">Total Fees</p>
              <p className="mt-1 text-xl font-bold text-slate-800">
                Rs. {totalFees.toLocaleString()}
              </p>
            </div>

            <div>
              <div className="flex justify-between text-sm">
                <span className="text-slate-500">Paid</span>
                <span className="font-medium text-emerald-600">
                  Rs. {paidFees.toLocaleString()}
                </span>
              </div>

              <div className="mt-2 h-2 overflow-hidden rounded-full bg-slate-100">
                <div
                  className="h-full rounded-full bg-emerald-500"
                  style={{
                    width: `${totalFees ? Math.min((paidFees / totalFees) * 100, 100) : 0}%`,
                  }}
                />
              </div>
            </div>

            <div className="border-t border-slate-100 pt-4">
              <p className="text-sm text-slate-500">Remaining Balance</p>
              <p className="mt-1 text-xl font-bold text-rose-600">
                Rs. {pendingFees.toLocaleString()}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Homework and results */}
      <section className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Homework */}
        <div className="rounded-xl border border-slate-200 bg-white">
          <div className="flex items-center justify-between border-b border-slate-100 p-5">
            <h2 className="font-semibold text-slate-800">
              Homework & Assignments
            </h2>
            <FileText className="text-slate-400" size={20} />
          </div>

          <div className="divide-y divide-slate-100">
            {homework.length ? (
              homework.slice(0, 4).map((item) => (
                <div key={item.id} className="p-5">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="text-sm font-medium text-slate-800">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-xs text-slate-500">
                        {item.subject}
                      </p>
                    </div>

                    <span
                      className={`shrink-0 rounded-full px-3 py-1 text-xs ${
                        item.due < today
                          ? "bg-rose-50 text-rose-600"
                          : "bg-amber-50 text-amber-700"
                      }`}
                    >
                      {item.due < today ? "Overdue" : "Upcoming"}
                    </span>
                  </div>

                  <p className="mt-3 flex items-center gap-2 text-xs text-slate-500">
                    <Clock size={14} />
                    Due: {formatDate(item.due)}
                  </p>
                </div>
              ))
            ) : (
              <p className="p-6 text-sm text-slate-500">
                No published homework for your class.
              </p>
            )}
          </div>
        </div>

        {/* Results */}
        <div className="rounded-xl border border-slate-200 bg-white">
          <div className="flex items-center justify-between border-b border-slate-100 p-5">
            <h2 className="font-semibold text-slate-800">
              Recent Exam Results
            </h2>
            <GraduationCap className="text-slate-400" size={21} />
          </div>

          <div className="divide-y divide-slate-100">
            {results.length ? (
              results.slice(0, 4).map((item, index) => (
                <div
                  key={`${item.exam.id}-${index}`}
                  className="flex items-center justify-between gap-3 p-5"
                >
                  <div>
                    <h3 className="text-sm font-medium text-slate-800">
                      {item.exam.name}
                    </h3>
                    <p className="mt-1 text-xs text-slate-500">
                      {item.exam.subject}
                    </p>
                  </div>

                  <div className="text-right">
                    <p className="font-semibold text-slate-800">
                      {item.score} / {item.exam.full}
                    </p>
                    <p className="mt-1 text-xs text-emerald-600">Published</p>
                  </div>
                </div>
              ))
            ) : (
              <p className="p-6 text-sm text-slate-500">
                No published results available yet.
              </p>
            )}
          </div>
        </div>
      </section>
      {/* Academic Performance */}
      <section className="rounded-xl border border-slate-200 bg-white p-5">
        <div className="mb-6">
          <h2 className="font-semibold text-slate-800">Academic Performance</h2>
          <p className="mt-1 text-xs text-slate-500">
            Your published examination marks
          </p>
        </div>

        {performanceData.length > 0 ? (
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={performanceData}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="subject" />
              <YAxis domain={[0, 100]} />
              <Tooltip />
              <Bar
                dataKey="marks"
                fill="#334155"
                radius={[5, 5, 0, 0]}
                name="Marks"
              />
            </BarChart>
          </ResponsiveContainer>
        ) : (
          <div className="flex min-h-56 flex-col items-center justify-center text-center">
            <GraduationCap size={36} className="text-slate-300" />
            <p className="mt-3 font-medium text-slate-700">
              No published results yet
            </p>
            <p className="mt-1 text-sm text-slate-500">
              Your academic performance will appear here once results are
              published.
            </p>
          </div>
        )}
      </section>

      {/* Notices */}
      <section className="rounded-xl border border-slate-200 bg-white">
        <div className="flex items-center justify-between border-b border-slate-100 p-5">
          <div>
            <h2 className="font-semibold text-slate-800">
              School Announcements
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              Latest updates from your school
            </p>
          </div>
          <Bell className="text-slate-400" size={21} />
        </div>

        <div className="divide-y divide-slate-100">
          {notices.length ? (
            notices.map((notice) => (
              <div key={notice.id} className="flex gap-4 p-5">
                <div className="mt-1 text-blue-600">
                  <AlertCircle size={19} />
                </div>
                <div>
                  <h3 className="text-sm font-medium text-slate-800">
                    {notice.title}
                  </h3>
                  <p className="mt-1 text-sm text-slate-500">{notice.body}</p>
                  <p className="mt-2 text-xs text-slate-400">
                    {formatDate(notice.date)}
                  </p>
                </div>
              </div>
            ))
          ) : (
            <p className="p-6 text-sm text-slate-500">
              No announcements available.
            </p>
          )}
        </div>
      </section>
    </div>
  );
};

export default StudentDashboard;
