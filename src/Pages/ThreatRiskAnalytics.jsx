import React from "react";
import { useNavigate } from "react-router-dom";

const alerts = [
  { id: 1, type: "Intrusion", severity: "High", zone: "Zone 1", time: "10:00" },
  { id: 2, type: "Smoke", severity: "Medium", zone: "Zone 2", time: "10:05" },
  { id: 3, type: "Loitering", severity: "Low", zone: "Zone 1", time: "11:00" },
  { id: 4, type: "Tampering", severity: "High", zone: "Zone 3", time: "11:15" },
];

function riskScore(a) {
  const sev = { High: 100, Medium: 50, Low: 20 };
  const type = { Intrusion: 50, Tampering: 40, Smoke: 30, Loitering: 10 };
  const zone = { "Zone 1": 30, "Zone 2": 20, "Zone 3": 10 };
  return (sev[a.severity] || 0) + (type[a.type] || 0) + (zone[a.zone] || 0);
}

export default function ThreatRiskAnalytics() {
  const navigate = useNavigate();
  const scored = alerts.map((a) => ({ ...a, score: riskScore(a) }))
    .sort((a, b) => b.score - a.score);

  return (
    <div className="bg-white p-6 rounded shadow max-w-4xl mx-auto">
      <button
        onClick={() => navigate("/")}
        className="mb-4 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
      >
        ← Back to Dashboard
      </button>
      <h2 className="text-2xl font-bold mb-4 text-center">📊 Threat Risk Analytics</h2>
      <table className="w-full border-collapse">
        <thead className="bg-gray-100">
          <tr>
            <th className="p-2 border">Type</th>
            <th className="p-2 border">Severity</th>
            <th className="p-2 border">Zone</th>
            <th className="p-2 border">Time</th>
            <th className="p-2 border">Risk Score</th>
          </tr>
        </thead>
        <tbody>
          {scored.map((a) => (
            <tr key={a.id} className="hover:bg-gray-50">
              <td className="p-2 border">{a.type}</td>
              <td className="p-2 border">{a.severity}</td>
              <td className="p-2 border">{a.zone}</td>
              <td className="p-2 border">{a.time}</td>
              <td className="p-2 border font-bold">{a.score}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
