import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// Components
import Sidebar from "./Components/SideBar";
import MainDashboard from "./Pages/MainDashBoard";
import ThreatRiskAnalytics from "./Pages/ThreatRiskAnalytics";
import IncidentDetail from "./Components/IncidentDetail";

// Sample Alerts Data (with working video URLs)
const sampleAlerts = [
  {
    id: 1,
    type: "Fire",
    severity: "High",
    zone: "Zone 1",
    time: "10:00 AM",
    videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4"
  },
  {
    id: 2,
    type: "Intrusion",
    severity: "Medium",
    zone: "Zone 2",
    time: "10:05 AM",
    videoUrl: "https://www.w3schools.com/html/movie.mp4"
  },
  {
    id: 3,
    type: "Gas Leak",
    severity: "Low",
    zone: "Zone 3",
    time: "10:10 AM",
    videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4"
  }
];

// Sample Sensors Data
const sampleSensors = [
  { id: 1, name: "Smoke Detector", location: "Zone 1" },
  { id: 2, name: "Motion Sensor", location: "Zone 2" },
  { id: 3, name: "Gas Sensor", location: "Zone 3" }
];

export default function App() {
  const [alerts] = useState(sampleAlerts);
  const [filters, setFilters] = useState({
    type: "",
    severity: "",
    zone: "",
    time: 10
  });
  const [selectedIncident, setSelectedIncident] = useState(null);
  const [resolution, setResolution] = useState("");

  // Handle selecting an incident
  const handleSelectIncident = (incident) => {
    setSelectedIncident(incident);
  };

  // Handle going back from incident details
  const handleBack = () => {
    setSelectedIncident(null);
    setResolution("");
  };

  return (
    <Router>
      <div className="flex min-h-screen">
        {/* Sidebar */}
        <Sidebar />

        {/* Main Content Area */}
        <main className="flex-1 bg-gray-100 p-6 overflow-y-auto">
          <Routes>
            <Route
              path="/"
              element={
                selectedIncident ? (
                  <IncidentDetail
                    incident={selectedIncident}
                    sensors={sampleSensors}
                    onBack={handleBack}
                    setResolution={setResolution}
                  />
                ) : (
                  <MainDashboard
                    alerts={alerts}
                    filters={filters}
                    setFilters={setFilters}
                    onSelectIncident={handleSelectIncident}
                  />
                )
              }
            />
            <Route path="/analytics" element={<ThreatRiskAnalytics />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}
