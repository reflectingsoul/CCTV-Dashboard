import React from "react";
import { useNavigate } from "react-router-dom";
import FiltersPanel from "../Components/FilterPanel";
import TimeSlider from "../Components/TimeSlider";
import LiveCameraFeed from "../Components/LiveCameraFeed";
import AlertSummaryPanel from "../Components/AlertSummaryPanel";

export default function MainDashboard({ alerts, filters, setFilters, onSelectIncident }) {
  const navigate = useNavigate();

  const filteredAlerts = alerts.filter(
    (a) =>
      (filters.type === "" || a.type === filters.type) &&
      (filters.severity === "" || a.severity === filters.severity) &&
      (filters.zone === "" || a.zone === filters.zone)
  );

  return (
    <div className="max-w-[1400px] mx-auto px-4">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-800">Smart Building Dashboard</h1>
        <button
          onClick={() => navigate("/analytics")}
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 shadow-md"
        >
          View Threat Analytics
        </button>
      </div>

      
      <div className="bg-white rounded-lg shadow p-4 mb-6">
        <FiltersPanel filters={filters} setFilters={setFilters} />
        <TimeSlider
          time={filters.time}
          setTime={(t) => setFilters((prev) => ({ ...prev, time: t }))}
        />
      </div>

      
      <div className="bg-gray-900 p-4 rounded-lg shadow-lg">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredAlerts.map((alert) => (
            <LiveCameraFeed
              key={alert.id}
              alert={alert}
              onSelect={onSelectIncident}
            />
          ))}
        </div>
      </div>

      
      <div className="mt-6">
        <AlertSummaryPanel alerts={filteredAlerts} onSelect={onSelectIncident} />
      </div>
    </div>
  );
}




