import { useNavigate, useOutletContext } from "react-router-dom";
import {
  Users,
  GraduationCap,
  ArrowRight,
  UserRound,
  BookOpen,
} from "lucide-react";

export default function ParentDashboard({ db }) {
  const navigate = useNavigate();

  const { linkedChildren, setSelectedChildId } = useOutletContext();

  const handleSelectChild = (child) => {
    setSelectedChildId(child.id);
    navigate("/parent/children");
  };
  const feeOverview = linkedChildren.map((child) => {
    const childInvoices = (db?.invoices || []).filter(
      (invoice) => invoice.student === child.id,
    );

    const totalFees = childInvoices.reduce(
      (sum, invoice) => sum + Number(invoice.amount || 0),
      0,
    );

    const totalPaid = childInvoices.reduce(
      (sum, invoice) => sum + Number(invoice.paid || 0),
      0,
    );

    return {
      ...child,
      totalFees,
      totalPaid,
      balance: totalFees - totalPaid,
    };
  });

  const formatNPR = (amount) => `Rs. ${amount.toLocaleString("en-IN")}`;

  const combinedFees = feeOverview.reduce(
    (sum, child) => sum + child.totalFees,
    0,
  );

  const combinedPaid = feeOverview.reduce(
    (sum, child) => sum + child.totalPaid,
    0,
  );
  return (
    <div className="space-y-8">
      <section>
        <p className="text-sm font-medium text-amber-600">PARENT PORTAL</p>
        <h1 className="mt-2 text-2xl font-bold text-slate-800">
          Welcome back, Parent!
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          Manage your children's academic information in one place.
        </p>
      </section>

      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="flex items-center gap-4 rounded-xl border border-slate-200 bg-white p-5">
          <div className="rounded-lg bg-amber-100 p-3 text-amber-600">
            <Users size={24} />
          </div>
          <div>
            <p className="text-sm text-slate-500">Linked Children</p>
            <h2 className="text-2xl font-bold text-slate-800">
              {linkedChildren.length}
            </h2>
          </div>
        </div>

        <div className="flex items-center gap-4 rounded-xl border border-slate-200 bg-white p-5">
          <div className="rounded-lg bg-blue-100 p-3 text-blue-600">
            <GraduationCap size={24} />
          </div>
          <div>
            <p className="text-sm text-slate-500">Academic Session</p>
            <h2 className="text-lg font-bold text-slate-800">2083</h2>
          </div>
        </div>
      </section>

      <section>
        <div className="mb-4">
          <h2 className="text-lg font-bold text-slate-800">My Children</h2>
          <section>
            <div className="mb-4">
              <h2 className="text-lg font-bold text-slate-800">
                Family Fee Overview
              </h2>
              <p className="text-sm text-slate-500">
                Fee summary for all your children.
              </p>
            </div>

            <div className="mb-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div className="rounded-xl border bg-white p-5">
                <p className="text-sm text-slate-500">Total Fees</p>
                <h3 className="mt-2 text-xl font-bold text-slate-800">
                  {formatNPR(combinedFees)}
                </h3>
              </div>

              <div className="rounded-xl border bg-white p-5">
                <p className="text-sm text-slate-500">Total Paid</p>
                <h3 className="mt-2 text-xl font-bold text-green-600">
                  {formatNPR(combinedPaid)}
                </h3>
              </div>

              <div className="rounded-xl border bg-white p-5">
                <p className="text-sm text-slate-500">Outstanding Balance</p>
                <h3 className="mt-2 text-xl font-bold text-red-600">
                  {formatNPR(combinedFees - combinedPaid)}
                </h3>
              </div>
            </div>

            <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
              <table className="w-full text-sm">
                <thead className="bg-slate-50 text-left text-slate-500">
                  <tr>
                    <th className="p-4">Child</th>
                    <th className="p-4">Total Fees</th>
                    <th className="p-4">Paid</th>
                    <th className="p-4">Remaining</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-slate-100">
                  {feeOverview.map((child) => (
                    <tr key={child.id}>
                      <td className="p-4 font-medium text-slate-800">
                        {child.name}
                        <p className="text-xs text-slate-400">
                          {child.grade} - {child.section}
                        </p>
                      </td>
                      <td className="p-4">{formatNPR(child.totalFees)}</td>
                      <td className="p-4 font-medium text-green-600">
                        {formatNPR(child.totalPaid)}
                      </td>
                      <td className="p-4 font-medium text-red-600">
                        {formatNPR(child.balance)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
          <p className="text-sm text-slate-500">
            Select a child to view their academic information.
          </p>
        </div>

        {linkedChildren.length === 0 ? (
          <p className="rounded-xl border border-slate-200 bg-white p-6 text-sm text-slate-500">
            No linked children found.
          </p>
        ) : (
          <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
            {linkedChildren.map((child) => (
              <div
                key={child.id}
                className="rounded-xl border border-slate-200 bg-white p-5"
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-amber-100 text-amber-700">
                      <UserRound size={24} />
                    </div>

                    <div>
                      <button
                        onClick={() => handleSelectChild(child)}
                        className="text-left font-semibold text-slate-800 hover:text-amber-600"
                      >
                        {child.name}
                      </button>
                      <p className="text-xs text-slate-500">
                        Student ID: {child.id}
                      </p>
                    </div>
                  </div>

                  <span className="rounded-full bg-green-50 px-3 py-1 text-xs font-medium text-green-700">
                    {child.status || "Active"}
                  </span>
                </div>

                <div className="my-5 grid grid-cols-3 gap-3 border-y border-slate-100 py-4">
                  <div>
                    <p className="text-xs text-slate-400">Class</p>
                    <p className="mt-1 text-sm font-semibold text-slate-700">
                      {child.grade}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs text-slate-400">Section</p>
                    <p className="mt-1 text-sm font-semibold text-slate-700">
                      {child.section}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs text-slate-400">Roll No.</p>
                    <p className="mt-1 text-sm font-semibold text-slate-700">
                      {child.roll}
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => handleSelectChild(child)}
                  className="flex w-full items-center justify-between rounded-lg bg-amber-700 px-4 py-3 text-sm font-medium text-white transition "
                >
                  <span className="flex items-center gap-2">
                    <BookOpen size={17} />
                    View Academic Information
                  </span>
                  <ArrowRight size={17} />
                </button>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
