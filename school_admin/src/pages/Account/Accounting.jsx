import React from "react";
import { Coins } from "lucide-react";
import { money } from "../../AdminUI";
import { SchoolRecords, metric } from "../../SchoolRecords";
import { sum } from "../../school-model";

export function Accounting({ db, ...props }) {
  const income = sum(db.payments, ({ amount }) => amount);
  const expenses = sum(
    db.expenses.filter(({ status }) => status === "Posted"),
    ({ amount }) => amount,
  );
  const metrics = [
    metric("Recorded fee income", money(income), Coins),
    metric("Posted expenses", money(expenses)),
    metric("Income less expenses", money(income - expenses), Coins),
  ];

  return <SchoolRecords {...props} type="expenses" db={db} metrics={metrics} />;
}
