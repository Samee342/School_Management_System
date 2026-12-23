import React from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { Layers, UsersRound } from "lucide-react";
import { SchoolRecords, metric } from "../SchoolRecords";
import { sum } from "../school-model";

export function Transport({ db, ...props }) {
  const navigate = useNavigate();
  const location = useLocation();

  const selectedRouteId = location.pathname.match(
    /^\/admin\/transport\/([^/]+)/,
  )?.[1];

  const metrics = [
    metric("Routes", db.transport.length),
    metric(
      "Assigned students",
      sum(db.transport, ({ assigned }) => assigned),
      UsersRound,
    ),
    metric(
      "Available seats",
      sum(db.transport, ({ capacity, assigned }) => capacity - assigned),
      Layers,
    ),
  ];

  const handleSelect = (route) => {
    navigate(`/admin/transport/${route.id}`);
  };

  return (
    <SchoolRecords
      {...props}
      type="transport"
      db={db}
      metrics={metrics}
      onSelect={handleSelect}
      selectedId={selectedRouteId}
    />
  );
}
