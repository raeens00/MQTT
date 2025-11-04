import React from "react";

export default function Navbar() {
  return (
    <nav className="bg-gray-900 text-white shadow-lg px-6 py-4 flex items-center justify-between">
      <h1 className="text-xl font-bold tracking-wide"> IoT Dashboard</h1>

      <ul className="hidden md:flex gap-6 text-sm">
      
      </ul>

      <button className="md:hidden bg-blue-500 px-3 py-1 rounded text-white hover:bg-blue-600">
        ☰
      </button>
    </nav>
  );
}
