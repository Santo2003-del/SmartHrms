import React from "react";
import { Link, useLocation } from "react-router-dom";
import {
  FaThLarge,
  FaClock,
  FaCalendarAlt,
  FaTasks,
  FaUserCheck,
  FaSignOutAlt,
} from "react-icons/fa";
import { useAuth } from "../../context/AuthContext";
import BrandLogo from "../Common/BrandLogo";
import "../Company/CompanyLayout.css";

const EmployeeSidebar = ({ isMobileOpen = false, onCloseMobile }) => {
  const { logout, user } = useAuth();
  const location = useLocation();

  const handleLogout = () => {
    logout("/");
  };

  const isActive = (path) => location.pathname === path;

  return (
    <aside className={`company-sidebar ${isMobileOpen ? "mobile-open" : ""}`}>
      {/* BRAND */}
      <div className="sidebar-brand" style={{ flexDirection: "column", alignItems: "flex-start", justifyContent: "center", gap: 2 }}>
        <BrandLogo variant="compact" size={28} />
        <small style={{ fontSize: "0.66rem", color: "#F4510B", fontWeight: 700, letterSpacing: "0.5px", textTransform: "uppercase" }}>
          Employee Portal
        </small>
      </div>

      {/* MENU */}
      <nav className="sidebar-menu">
        <div className="menu-group">
          <span className="menu-label">Workspace</span>

          <Link
            to="/employee/dashboard"
            onClick={onCloseMobile}
            className={`menu-item ${isActive("/employee/dashboard") ? "active" : ""}`}
          >
            <FaThLarge /> <span>Dashboard</span>
          </Link>

          <Link
            to="/employee/attendance"
            onClick={onCloseMobile}
            className={`menu-item ${isActive("/employee/attendance") ? "active" : ""}`}
          >
            <FaClock /> <span>My Attendance</span>
          </Link>

          <Link
            to="/employee/leaves"
            onClick={onCloseMobile}
            className={`menu-item ${isActive("/employee/leaves") ? "active" : ""}`}
          >
            <FaCalendarAlt /> <span>Leave Requests</span>
          </Link>
        </div>

        <div className="menu-group">
          <span className="menu-label">My Activities</span>

          <Link
            to="/employee/tasks"
            onClick={onCloseMobile}
            className={`menu-item ${isActive("/employee/tasks") ? "active" : ""}`}
          >
            <FaTasks /> <span>My Tasks</span>
          </Link>

          <Link
            to="/employee/onboarding"
            onClick={onCloseMobile}
            className={`menu-item ${isActive("/employee/onboarding") ? "active" : ""}`}
          >
            <FaUserCheck /> <span>My Onboarding</span>
          </Link>
        </div>
      </nav>

      {/* FOOTER */}
      <div className="sidebar-footer">
        <div className="user-info">
          <div className="user-avatar" style={{ background: "#059669" }}>
            {user?.name?.[0]?.toUpperCase() || "E"}
          </div>
          <div className="user-details">
            <span className="user-name">{user?.name || "Employee"}</span>
            <span className="user-role">{user?.designation || "Staff Member"}</span>
          </div>
        </div>
        <button onClick={handleLogout} className="sidebar-logout" title="Logout">
          <FaSignOutAlt />
        </button>
      </div>
    </aside>
  );
};

export default EmployeeSidebar;
