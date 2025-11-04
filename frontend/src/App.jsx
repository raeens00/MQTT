import React, { useState } from "react";
import useSocket from "./hooks/useSocket";
import LiveReadings from "./components/LiveReadings";
import ChartSection from "./components/ChartSection";
import AlertsSection from "./components/AlertsSection";
import Navbar from "./components/Navbar"; // ✅ Added Navbar
import { checkThreshold } from "./utils/thresholds";

export default function App() {
  const [sensorData, setSensorData] = useState([]);
  const [alerts, setAlerts] = useState([]);

  // ✅ Socket listener
  useSocket((data) => {
    setSensorData((prev) => [...prev.slice(-19), data]); // keep last 20 readings

    const alert = checkThreshold(data);
    if (alert) setAlerts((prev) => [alert, ...prev].slice(0, 5));
  });

  const latest = sensorData[sensorData.length - 1];

  return (
    <div className="min-h-screen bg-gray-100">
      {/* ✅ Navbar */}
      <Navbar />

      {/* ✅ Dashboard Body */}
      <div className="p-6">
        <h1 className="text-2xl font-bold mb-6 text-center text-gray-800">
          🌡️ Real-Time IoT Dashboard
        </h1>

        <div className="grid md:grid-cols-3 gap-6">
          {/* Left - Charts */}
          <div className="md:col-span-2 bg-white p-4 rounded-2xl shadow">
            <h2 className="text-lg font-semibold mb-3 text-gray-700">
              Temperature & Humidity Trends
            </h2>
            <ChartSection data={sensorData} />
          </div>

          {/* Right - Live readings + Alerts */}
          <div className="space-y-6">
            <div className="bg-white p-4 rounded-2xl shadow">
              <h2 className="text-lg font-semibold mb-2 text-gray-700">
                Live Readings
              </h2>
              <LiveReadings latest={latest} />
            </div>

            <div className="bg-white p-4 rounded-2xl shadow">
              <h2 className="text-lg font-semibold mb-2 text-gray-700">
                Alerts
              </h2>
              <AlertsSection alerts={alerts} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
