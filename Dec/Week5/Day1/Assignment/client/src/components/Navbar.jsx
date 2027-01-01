
import React from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import {
  Code2,
  LogIn,
  LayoutDashboard,
  LogOut,
} from "lucide-react";

import { useAuth } from "../context/AuthContext";

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const navLinkClass = ({ isActive }) =>
    `transition-colors duration-300 ${
      isActive
        ? "text-indigo-600 font-semibold"
        : "text-gray-600 hover:text-indigo-600"
    }`;

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav className="w-full bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 h-20 flex items-center justify-between">

        <Link to="/" className="flex items-center gap-2">
          <div className="bg-indigo-600 text-white p-2 rounded-lg">
            <Code2 size={24} />
          </div>

          <span className="text-2xl font-extrabold text-slate-900">
            Tech<span className="text-indigo-600">Blog</span>
          </span>
        </Link>

        <div className="hidden md:flex items-center gap-9 font-medium">
          <NavLink to="/" end className={navLinkClass}>
            Home
          </NavLink>

          <NavLink to="/about" className={navLinkClass}>
            About
          </NavLink>

          <NavLink to="/blog" className={navLinkClass}>
            Blog
          </NavLink>
        </div>
        <div className="flex items-center gap-3">

          {user ? (
            <>
              <Link
                to="/admin/dashboard"
                className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-3 rounded-lg font-semibold shadow-md hover:shadow-lg transition-all duration-300"
              >
                <LayoutDashboard size={18} />
                Dashboard
              </Link>
             
            </>
          ) : (

            <Link
              to="/login"
              className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-lg font-semibold shadow-md hover:shadow-lg transition-all duration-300"
            >
              <LogIn size={18} />
              Login
            </Link>
          )}

        </div>

      </div>
    </nav>
  );
};

export default Navbar;
