import React from "react";

export default function LiveReadings({ latest }) {
  if (!latest) return <div className="bg-white p-4 rounded shadow">Waiting for data...</div>;

  return (
    <div className="bg-white p-4 rounded shadow mb-6">
      <h2 className="text-lg font-semibold mb-3">Live Readings</h2>
      <p>Temperature: <span className="font-bold">{latest.temperature}°C</span></p>
      <p>Humidity: <span className="font-bold">{latest.humidity}%</span></p>
      <p>Air Quality: <span className="font-bold">{latest.air_quality}</span></p>
      <p className="text-sm text-gray-500 mt-2">
        Time: {new Date(latest.timestamp).toLocaleTimeString()}
      </p>
    </div>
  );
}
