import React, { useState } from "react";

export default function IncidentDetail({ incident, sensors, onBack, setResolution }) {
  const [notes, setNotes] = useState("");

  return (
    <div className="bg-white p-6 rounded-lg shadow max-w-4xl mx-auto">
      <button
        onClick={onBack}
        className="mb-4 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
      >
        ← Back to Dashboard
      </button>
      <h2 className="text-2xl font-bold mb-4">Incident Detail</h2>
      <p><strong>Type:</strong> {incident.type}</p>
      <p><strong>Severity:</strong> {incident.severity}</p>
      <p><strong>Zone:</strong> {incident.zone}</p>
      <p><strong>Time:</strong> {incident.time}</p>
      <img
        src={incident.snapshotUrl}
        alt="Incident"
        className="w-full max-w-md my-4"
      />
      <h3 className="text-lg font-bold mb-2">Linked Sensors</h3>
      <ul className="list-disc pl-5">
        {sensors.filter((s) => s.incidentId === incident.id).map((s) => (
          <li key={s.id}>{s.type} — {s.timestamp}</li>
        ))}
      </ul>
      <h3 className="text-lg font-bold mt-4">Resolution Notes</h3>
      <textarea
        value={notes}
        onChange={(e) => {
          setNotes(e.target.value);
          setResolution(e.target.value);
        }}
        className="w-full border rounded p-2 mt-2"
      />
    </div>
  );
}
