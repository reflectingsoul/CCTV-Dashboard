import React from "react";

export default function FiltersPanel({ filters, setFilters }) {
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFilters((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <div className="flex flex-wrap gap-4 bg-white rounded-lg shadow p-4 mb-6">
      {["type", "severity", "zone"].map((filter) => (
        <div key={filter}>
          <label className="block mb-1 font-semibold capitalize">{filter}:</label>
          <select
            name={filter}
            value={filters[filter]}
            onChange={handleChange}
            className="border border-gray-300 rounded px-2 py-1"
          >
            <option value="">All</option>
            {filter === "type" &&
              ["Intrusion", "Smoke", "Loitering", "Tampering"].map((t) => (
                <option key={t} value={t}>{t}</option>
              ))}
            {filter === "severity" &&
              ["High", "Medium", "Low"].map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            {filter === "zone" &&
              ["Zone 1", "Zone 2", "Zone 3"].map((z) => (
                <option key={z} value={z}>{z}</option>
              ))}
          </select>
        </div>
      ))}
    </div>
  );
}
