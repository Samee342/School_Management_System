import React from "react";
import { createRoot } from "react-dom/client";

import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  useParams,
  useOutletContext,
} from "react-router-dom";
import "./styles.css";

import ResellerLayout from "./components/ResellerLayout";
import { ResellerPage } from "./ResellerPages";

function ResellerPageContent() {
  const { pageId } = useParams();

  const {
    schools,
    portfolio,
    period,
    revenue,
    initialQuery,
    available,
    onSave,
    onRenew,
  } = useOutletContext();

  return (
    <ResellerPage
      key={pageId === "subscriptions" ? `${pageId}-${initialQuery}` : pageId}
      id={pageId}
      schools={schools}
      portfolio={portfolio}
      revenue={revenue}
      period={period}
      initialQuery={initialQuery}
      available={available}
      onSave={onSave}
      onRenew={onRenew}
    />
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/reseller" element={<ResellerLayout />}>
          <Route index element={<Navigate to="overview" replace />} />

          <Route
            path="dashboard"
            element={<Navigate to="/reseller/overview" replace />}
          />

          <Route path=":pageId" element={<ResellerPageContent />} />
        </Route>

        <Route
          path="/"
          element={<Navigate to="/reseller/overview" replace />}
        />

        <Route
          path="*"
          element={<Navigate to="/reseller/overview" replace />}
        />
      </Routes>
    </BrowserRouter>
  );
}

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
