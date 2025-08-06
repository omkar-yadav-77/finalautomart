import React from "react";
import AdminSidebar from "../../components/AdminSidebar";
import "./adminDashBoard.css";

function AdminDashboard() {
  return (
    <div className="admin-dashboard">
      <AdminSidebar />
      <div className="admin-dashboard-content">
        <h1>Admin Dashboard</h1>
        <div className="admin-stats">
          <div className="admin-box">
            <h3>Total Cars</h3>
            <p>120</p>
          </div>
          <div className="admin-box">
            <h3>Registered Users</h3>
            <p>85</p>
          </div>
          <div className="admin-box">
            <h3>Sales</h3>
            <p>₹ 12,40,000</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;
