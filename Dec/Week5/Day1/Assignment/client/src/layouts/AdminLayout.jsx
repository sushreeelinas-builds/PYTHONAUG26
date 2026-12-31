import React from "react";
import { Outlet } from "react-router-dom";

import Sidebar from "../components/Sidebar";
import { useAuth } from "../context/AuthContext";

const AdminLayout = () => {
  const { logout, user } = useAuth();

  const handleLogout = async () => {
    await logout();
    window.location.href = "/login";
  };

  return (
    <div className="min-h-screen flex bg-slate-100">

      <Sidebar />

      <div className="flex-1">

        <header className="bg-white shadow-sm px-6 py-4 flex justify-between items-center">

          <div>
            <h1 className="text-xl font-bold text-slate-800">
              Admin Panel
            </h1>

            <p className="text-sm text-slate-500">
              Welcome, {user?.username || "Admin"}
            </p>
          </div>

          <button
            onClick={handleLogout}
            className="bg-red-500 hover:bg-red-600 text-white px-5 py-2 rounded-lg"
          >
            Logout
          </button>

        </header>

        <main className="p-6">
          <Outlet />
        </main>

      </div>
    </div>
  );
};

export default AdminLayout;