
import React from "react";
import { Navigate } from "react-router-dom";

const AdminDashboard = () => {
  // Redirect to secure admin dashboard
  return <Navigate to="/admin/secure-dashboard" replace />;
};

export default AdminDashboard;
