import React from "react";

export default function AlertsSection({ alerts }) {
  return (
    <div className="bg-white p-4 rounded shadow">
      <h2 className="text-lg font-semibold mb-3">Alerts</h2>
      {alerts.length === 0 ? (
        <p className="text-gray-500">No active alerts</p>
      ) : (
        alerts.map((a, i) => (
          <div
            key={i}
            className="bg-red-100 border border-red-400 text-red-700 p-2 rounded mb-2"
          >
            {a.message} ({a.value})
          </div>
        ))
      )}
    </div>
  );
}
