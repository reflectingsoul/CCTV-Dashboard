import React, { useState } from "react";

// Sample alert data
const alerts = [
  { id: 1, type: "Intrusion", severity: "High", zone: "Zone 1", time: "10:00" },
  { id: 2, type: "Smoke", severity: "Medium", zone: "Zone 2", time: "10:05" },
  { id: 3, type: "Loitering", severity: "Low", zone: "Zone 1", time: "11:00" },
  { id: 4, type: "Tampering", severity: "High", zone: "Zone 3", time: "11:15" },
];

// Risk scoring function
function calculateRiskScore(alert) {
  let score = 0;

  // Severity weighting
  const severityWeight = {
    High: 100,
    Medium: 50,
    Low: 20,
  };
  score += severityWeight[alert.severity] || 0;

  // Alert type weighting (intrusion > tampering > others)
  const typeWeight = {
    Intrusion: 50,
    Tampering: 40,
    Smoke: 30,
    Loitering: 10,
  };
  score += typeWeight[alert.type] || 0;

  // Zone weighting (example: Zone 1 most sensitive)
  const zoneWeight = {
    "Zone 1": 30,
    "Zone 2": 20,
    "Zone 3": 10,
  };
  score += zoneWeight[alert.zone] || 0;

  return score;
}

export default function AnalyticsPanel() {
  // Calculate risk score for each alert and sort by score descending
  const scoredAlerts = alerts
    .map((alert) => ({ ...alert, riskScore: calculateRiskScore(alert) }))
    .sort((a, b) => b.riskScore - a.riskScore);

  return (
    <div className="max-w-3xl mx-auto p-6 bg-white rounded shadow">
      <h2 className="text-2xl font-bold mb-4 text-center">Advanced Analytics: Threat Prioritization</h2>
      <table className="w-full text-left border-collapse">
        <thead>
          <tr>
            <th className="border-b p-2">Alert Type</th>
            <th className="border-b p-2">Severity</th>
            <th className="border-b p-2">Zone</th>
            <th className="border-b p-2">Time</th>
            <th className="border-b p-2">Risk Score</th>
          </tr>
        </thead>
        <tbody>
          {scoredAlerts.map((alert) => (
            <tr key={alert.id} className="hover:bg-gray-100 cursor-pointer">
              <td className="border-b p-2">{alert.type}</td>
              <td className="border-b p-2">{alert.severity}</td>
              <td className="border-b p-2">{alert.zone}</td>
              <td className="border-b p-2">{alert.time}</td>
              <td className="border-b p-2 font-semibold">{alert.riskScore}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
