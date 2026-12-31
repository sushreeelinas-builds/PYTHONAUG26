import React from "react";
import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Users,
  Home,
} from "lucide-react";

const Sidebar = () => {
  const linkStyle = ({ isActive }) =>
    `flex items-center gap-3 px-4 py-3 rounded-lg transition ${
      isActive
        ? "bg-indigo-600 text-white"
        : "text-slate-300 hover:bg-slate-700"
    }`;

  return (
    <aside className="w-64 bg-slate-900 min-h-screen p-5">

      <h2 className="text-2xl font-bold text-white mb-10">
        Admin Panel
      </h2>

      <div className="space-y-3">

        <NavLink to="/admin/dashboard" className={linkStyle}>
          <LayoutDashboard size={20} />
          Dashboard
        </NavLink>

        <NavLink to="/admin/users" className={linkStyle}>
          <Users size={20} />
          Users
        </NavLink>

        <NavLink to="/" className={linkStyle}>
          <Home size={20} />
          Website
        </NavLink>

      </div>
    </aside>
  );
};

export default Sidebar;