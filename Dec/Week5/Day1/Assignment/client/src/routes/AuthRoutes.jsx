import React from "react";
import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const AuthRoutes = () => {
  const { token, loading } = useAuth();

  if (loading) {
    return <div className="text-center p-10">Loading...</div>;
  }

  return token ? (
    <Navigate to="/admin/dashboard" replace />
  ) : (
    <Outlet />
  );
};

export default AuthRoutes;