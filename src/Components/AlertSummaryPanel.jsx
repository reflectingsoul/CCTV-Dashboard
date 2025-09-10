import React from "react";

export default function AlertSummaryPanel({ alerts, onSelect }) {
  return (
    <div className="bg-white p-4 rounded-lg shadow mt-6">
      <h3 className="text-lg font-bold mb-3">Alert Summary</h3>
      <div className="divide-y">
        {alerts.map((alert) => (
          <div
            key={alert.id}
            className="py-2 cursor-pointer hover:bg-gray-50 px-2 rounded"
            onClick={() => onSelect(alert)}
          >
            {alert.type} - {alert.severity} - {alert.zone}
          </div>
        ))}
      </div>
    </div>
  );
}
