import { useOutletContext } from "react-router-dom";
import { useMemo, useState } from "react";
import {
  Wallet,
  CreditCard,
  Receipt,
  Clock,
  CheckCircle2,
  AlertCircle,
  CalendarDays,
  IndianRupee,
} from "lucide-react";
import { invoiceStatus } from "../../school-model";

export default function StudentFees({ db }) {
  const { selectedChildId } = useOutletContext();
  const [selectedInvoice, setSelectedInvoice] = useState(null);

  // Temporary student selection until login is connected
  const student = db?.students?.find((item) => item.id === selectedChildId);

  // Get this student's invoices
  const invoices = useMemo(() => {
    if (!student || !db?.invoices) return [];

    return db.invoices.filter((item) => item.student === student.id);
  }, [db, student]);

  // Get this student's payments
  const payments = useMemo(() => {
    if (!student || !db?.payments) return [];

    return db.payments.filter((item) => item.student === student.id);
  }, [db, student]);

  // Calculate fee summary
  const totalFees = invoices.reduce(
    (total, item) => total + Number(item.amount || 0),
    0,
  );

  const totalPaid = invoices.reduce(
    (total, item) => total + Number(item.paid || 0),
    0,
  );

  const outstanding = Math.max(totalFees - totalPaid, 0);

  const paymentPercentage = totalFees > 0 ? (totalPaid / totalFees) * 100 : 0;

  // Current date in local time
  const now = new Date();
  const today = [
    now.getFullYear(),
    String(now.getMonth() + 1).padStart(2, "0"),
    String(now.getDate()).padStart(2, "0"),
  ].join("-");

  const getStatus = (invoice) => invoiceStatus(invoice, today);

  const formatDate = (date) => {
    if (!date) return "Not specified";

    return new Date(`${date}T00:00:00`).toLocaleDateString("en-US", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  const formatAmount = (amount) =>
    `Rs. ${Number(amount || 0).toLocaleString("en-IN")}`;

  const statusStyle = {
    Paid: "bg-emerald-50 text-emerald-700",
    Partial: "bg-amber-50 text-amber-700",
    Pending: "bg-blue-50 text-blue-700",
    Overdue: "bg-red-50 text-red-700",
  };

  const statusIcon = {
    Paid: CheckCircle2,
    Partial: Clock,
    Pending: Clock,
    Overdue: AlertCircle,
  };

  if (!student) {
    return (
      <div className="rounded-xl border border-slate-200 bg-white p-8 text-center">
        <AlertCircle className="mx-auto mb-3 text-slate-400" size={32} />
        <h2 className="font-semibold text-slate-800">Student not found</h2>
        <p className="mt-1 text-sm text-slate-500">
          Unable to load student information.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Page heading */}
      <div>
        <p className="text-sm text-slate-500">Student Portal / Account</p>

        <h1 className="mt-1 text-2xl font-bold text-slate-800">My Fees</h1>

        <p className="mt-1 text-sm text-slate-500">
          View your fee details, outstanding balance and payment history.
        </p>

        <p className="mt-2 text-sm font-medium text-slate-600">
          {student.grade} - Section {student.section} | Roll No. {student.roll}
        </p>
      </div>

      {/* Fee summary */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[
          {
            label: "Total Fees",
            value: formatAmount(totalFees),
            icon: Wallet,
            color: "bg-blue-50 text-blue-600",
          },
          {
            label: "Amount Paid",
            value: formatAmount(totalPaid),
            icon: CheckCircle2,
            color: "bg-emerald-50 text-emerald-600",
          },
          {
            label: "Outstanding",
            value: formatAmount(outstanding),
            icon: IndianRupee,
            color: "bg-red-50 text-red-600",
          },
          {
            label: "Invoices",
            value: invoices.length,
            icon: Receipt,
            color: "bg-violet-50 text-violet-600",
          },
        ].map((card) => {
          const Icon = card.icon;

          return (
            <div
              key={card.label}
              className="rounded-xl border border-slate-200 bg-white p-5"
            >
              <div className="flex items-center justify-between">
                <p className="text-sm text-slate-500">{card.label}</p>

                <div className={`rounded-lg p-2 ${card.color}`}>
                  <Icon size={19} />
                </div>
              </div>

              <p className="mt-3 text-2xl font-bold text-slate-800">
                {card.value}
              </p>
            </div>
          );
        })}
      </div>

      {/* Payment progress */}
      <div className="rounded-xl border border-slate-200 bg-white p-5">
        <div className="flex items-center justify-between gap-3">
          <div>
            <h2 className="font-semibold text-slate-800">
              Fee Payment Progress
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Total payment completed against your invoices.
            </p>
          </div>

          <span className="text-xl font-bold text-blue-600">
            {paymentPercentage.toFixed(1)}%
          </span>
        </div>

        <div className="mt-5 h-3 overflow-hidden rounded-full bg-slate-100">
          <div
            className="h-full rounded-full bg-blue-600"
            style={{
              width: `${Math.min(paymentPercentage, 100)}%`,
            }}
          />
        </div>

        <div className="mt-3 flex justify-between text-sm text-slate-500">
          <span>Paid: {formatAmount(totalPaid)}</span>
          <span>Remaining: {formatAmount(outstanding)}</span>
        </div>
      </div>

      {/* Invoice list */}
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
        <div className="border-b border-slate-200 p-5">
          <h2 className="font-semibold text-slate-800">Fee Invoices</h2>
          <p className="mt-1 text-sm text-slate-500">
            Details of fees assigned to your account.
          </p>
        </div>

        {invoices.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-50 text-slate-500">
                <tr>
                  <th className="px-5 py-3 font-medium">Invoice</th>
                  <th className="px-5 py-3 font-medium">Fee Head</th>
                  <th className="px-5 py-3 font-medium">Amount</th>
                  <th className="px-5 py-3 font-medium">Paid</th>
                  <th className="px-5 py-3 font-medium">Due Date</th>
                  <th className="px-5 py-3 font-medium">Status</th>
                  <th className="px-5 py-3 font-medium">Action</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100">
                {invoices.map((invoice) => {
                  const status = getStatus(invoice);
                  const Icon = statusIcon[status] || Clock;

                  return (
                    <tr key={invoice.id}>
                      <td className="px-5 py-4 font-medium text-slate-700">
                        {invoice.id}
                      </td>

                      <td className="px-5 py-4 text-slate-600">
                        {invoice.head}
                      </td>

                      <td className="px-5 py-4 font-medium text-slate-700">
                        {formatAmount(invoice.amount)}
                      </td>

                      <td className="px-5 py-4 text-slate-600">
                        {formatAmount(invoice.paid)}
                      </td>

                      <td className="px-5 py-4 text-slate-600">
                        {formatDate(invoice.due)}
                      </td>

                      <td className="px-5 py-4">
                        <span
                          className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-medium ${statusStyle[status] || "bg-slate-100 text-slate-600"}`}
                        >
                          <Icon size={13} />
                          {status}
                        </span>
                      </td>
                      <td className="px-5 py-4">
                        {Number(invoice.amount) > Number(invoice.paid || 0) ? (
                          <button
                            onClick={() => setSelectedInvoice(invoice)}
                            className="rounded-lg bg-amber-500 px-3 py-2 text-xs font-semibold text-slate-950 hover:bg-amber-600"
                          >
                            Pay Now
                          </button>
                        ) : (
                          <span className="text-xs font-medium text-emerald-600">
                            Fully Paid
                          </span>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="px-5 py-14 text-center">
            <Receipt size={38} className="mx-auto mb-3 text-slate-300" />

            <h3 className="font-semibold text-slate-700">No fee invoices</h3>

            <p className="mt-1 text-sm text-slate-500">
              No fee invoices have been assigned to your account yet.
            </p>
          </div>
        )}
      </div>

      {/* Payment history */}
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
        <div className="border-b border-slate-200 p-5">
          <h2 className="font-semibold text-slate-800">Payment History</h2>
          <p className="mt-1 text-sm text-slate-500">
            Records of payments made to the school.
          </p>
        </div>

        {payments.length > 0 ? (
          <div className="divide-y divide-slate-100">
            {payments.map((payment) => (
              <div
                key={payment.id}
                className="flex flex-col justify-between gap-3 p-5 sm:flex-row sm:items-center"
              >
                <div className="flex items-start gap-3">
                  <div className="rounded-lg bg-emerald-50 p-3 text-emerald-600">
                    <CreditCard size={20} />
                  </div>

                  <div>
                    <p className="font-medium text-slate-800">
                      {payment.head || "Fee Payment"}
                    </p>

                    <p className="mt-1 text-xs text-slate-500">
                      Receipt: {payment.id}
                    </p>

                    <p className="mt-1 flex items-center gap-1 text-xs text-slate-500">
                      <CalendarDays size={13} />
                      {formatDate(payment.date)}
                    </p>
                  </div>
                </div>

                <p className="font-semibold text-emerald-700">
                  {formatAmount(payment.amount)}
                </p>
              </div>
            ))}
          </div>
        ) : (
          <div className="px-5 py-12 text-center">
            <CreditCard size={36} className="mx-auto mb-3 text-slate-300" />

            <h3 className="font-semibold text-slate-700">No payment records</h3>

            <p className="mt-1 text-sm text-slate-500">
              Your payment history will appear here.
            </p>
          </div>
        )}
      </div>
      {selectedInvoice && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">
            <div className="mb-5 flex items-center justify-between">
              <h2 className="text-lg font-bold text-slate-800">
                Pay Fee Invoice
              </h2>

              <button
                onClick={() => setSelectedInvoice(null)}
                className="text-xl text-slate-400 hover:text-slate-700"
              >
                &times;
              </button>
            </div>

            <div className="space-y-4 rounded-xl bg-slate-50 p-4">
              <div>
                <p className="text-xs text-slate-500">Student</p>
                <p className="font-semibold text-slate-800">{student.name}</p>
              </div>

              <div>
                <p className="text-xs text-slate-500">Invoice</p>
                <p className="font-semibold text-slate-800">
                  {selectedInvoice.id}
                </p>
              </div>

              <div>
                <p className="text-xs text-slate-500">Fee Head</p>
                <p className="font-semibold text-slate-800">
                  {selectedInvoice.head}
                </p>
              </div>

              <div className="border-t border-slate-200 pt-3">
                <p className="text-xs text-slate-500">Outstanding Amount</p>
                <p className="text-2xl font-bold text-amber-600">
                  {formatAmount(
                    Number(selectedInvoice.amount) -
                      Number(selectedInvoice.paid || 0),
                  )}
                </p>
              </div>
            </div>

            <div className="mt-5">
              <p className="mb-3 text-sm font-medium text-slate-700">
                Payment Method
              </p>

              <div className="flex items-center gap-3 rounded-xl border-2 border-green-500 bg-green-50 p-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-white">
                  <span className="font-bold text-green-600">eS</span>
                </div>

                <div>
                  <p className="font-semibold text-slate-800">eSewa</p>
                  <p className="text-xs text-slate-500">
                    Online digital payment
                  </p>
                </div>

                <span className="ml-auto text-sm font-semibold text-green-600">
                  Selected
                </span>
              </div>
            </div>

            <div className="mt-6 flex gap-3">
              <button
                onClick={() => setSelectedInvoice(null)}
                className="flex-1 rounded-lg border border-slate-200 px-4 py-3 text-sm font-medium text-slate-600 hover:bg-slate-50"
              >
                Cancel
              </button>

              <button
                disabled
                title="Waiting for Django eSewa integration"
                className="flex-1 cursor-not-allowed rounded-lg bg-slate-300 px-4 py-3 text-sm font-semibold text-slate-600"
              >
                Continue to eSewa
              </button>
            </div>

            <p className="mt-3 text-center text-xs text-slate-400">
              Secure payment will be enabled after backend integration.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
