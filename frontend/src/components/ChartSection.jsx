import React from "react";
import { Line } from "react-chartjs-2";
import "chart.js/auto";

export default function ChartSection({ data }) {
  const labels = data.map((d) => new Date(d.timestamp).toLocaleTimeString());
  const temp = data.map((d) => d.temperature);
  const hum = data.map((d) => d.humidity);

  const chartData = {
    labels,
    datasets: [
      {
        label: "Temperature (°C)",
        data: temp,
        borderColor: "rgba(255,99,132,1)",
        fill: false,
      },
      {
        label: "Humidity (%)",
        data: hum,
        borderColor: "rgba(54,162,235,1)",
        fill: false,
      },
    ],
  };

  return (
    <div className="bg-white p-4 rounded shadow h-[350px]">
      <h2 className="text-lg font-semibold mb-3">Sensor Trends</h2>
      <Line data={chartData} />
    </div>
  );
}
