import React from "react";
import { Link, useLocation } from "react-router-dom";

export default function Sidebar() {
  const location = useLocation();

  const linkClass = (path) =>
    `block px-3 py-2 rounded transition ${
      location.pathname === path ? "bg-gray-800" : "hover:bg-gray-800"
    }`;

  return (
    <aside className="w-64 bg-gray-900 text-white flex flex-col">
      
      <div className="p-4 text-xl font-bold border-b border-gray-700">
        🏢 Smart Building
      </div>

      {/* Nav */}
      <nav className="flex-1 p-4">
        <ul className="space-y-1">
          <li>
            <Link to="/" className={linkClass("/")}>
              📊 Dashboard
            </Link>
          </li>
          <li>
            <Link to="/analytics" className={linkClass("/analytics")}>
              📈 Threat Analytics
            </Link>
          </li>
        </ul>
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-gray-700 text-sm">
        &copy; 2025 Control Center
      </div>
    </aside>
  );
}
