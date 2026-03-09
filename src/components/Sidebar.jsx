import React from "react";
import { Link, useLocation } from "react-router-dom";

export default function Sidebar() {
  const location = useLocation();

  const links = [
    { name: "Dashboard", path: "/dashboard" },
    { name: "Upload & Detect", path: "/upload" },
    { name: "Reports", path: "/reports" },
    { name: "Settings", path: "/settings" },
  ];

  return (
    <div className="w-64 min-h-screen bg-white/10 backdrop-blur-xl border-r border-white/20 flex flex-col justify-between p-6">
      <div>
        <h2 className="text-2xl font-bold mb-8 text-center">🔍 DefectVision AI</h2>
        <nav className="space-y-4">
          {links.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              className={`block px-4 py-2 rounded-lg text-lg ${
                location.pathname === link.path
                  ? "bg-gradient-to-r from-indigo-500 to-pink-500"
                  : "hover:bg-white/10"
              }`}
            >
              {link.name}
            </Link>
          ))}
        </nav>
      </div>
      <Link
        to="/"
        className="mt-6 text-center text-red-300 hover:underline font-semibold"
      >
        Logout
      </Link>
    </div>
  );
}
