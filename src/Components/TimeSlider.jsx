import React from "react";

export default function TimeSlider({ time, setTime }) {
  return (
    <div className="mb-6">
      <label className="block font-semibold mb-2">
        Time: <span className="font-normal">{time}:00</span>
      </label>
      <input
        type="range"
        min="0"
        max="23"
        value={time}
        onChange={(e) => setTime(Number(e.target.value))}
        className="w-full accent-blue-500"
      />
    </div>
  );
}
