import React from "react";
import { Link, useLocation } from "react-router-dom";
import {
  FaThLarge,
  FaHandshake,
  FaHeadset,
  FaSignOutAlt,
} from "react-icons/fa";
import { useAuth } from "../../context/AuthContext";
import BrandLogo from "../Common/BrandLogo";
import "../Company/CompanyLayout.css";

const SuperAdminSidebar = ({ isMobileOpen = false, onCloseMobile }) => {
  const { logout } = useAuth();
  const location = useLocation();

  const handleLogout = () => {
    logout("/system-access-gmv2026");
  };

  const isActive = (path) => location.pathname === path;

  return (
    <aside className={`company-sidebar ${isMobileOpen ? "mobile-open" : ""}`}>
      {/* BRAND */}
      <div className="sidebar-brand" style={{ flexDirection: "column", alignItems: "flex-start", justifyContent: "center", gap: 2 }}>
        <BrandLogo variant="compact" size={28} />
        <small style={{ fontSize: "0.66rem", color: "#F4510B", fontWeight: 700, letterSpacing: "0.5px", textTransform: "uppercase" }}>
          Super Admin
        </small>
      </div>

      {/* MENU */}
      <nav className="sidebar-menu">
        <div className="menu-group">
          <span className="menu-label">Administration</span>

          <Link
            to="/superadmin/dashboard"
            onClick={onCloseMobile}
            className={`menu-item ${isActive("/superadmin/dashboard") ? "active" : ""}`}
          >
            <FaThLarge /> <span>Overview & Companies</span>
          </Link>

          <Link
            to="/super-admin/inquiries"
            onClick={onCloseMobile}
            className={`menu-item ${isActive("/super-admin/inquiries") ? "active" : ""}`}
          >
            <FaHandshake /> <span>Partner Inquiries</span>
          </Link>

          <Link
            to="/super-admin/support"
            onClick={onCloseMobile}
            className={`menu-item ${isActive("/super-admin/support") ? "active" : ""}`}
          >
            <FaHeadset /> <span>Support Hub</span>
          </Link>
        </div>
      </nav>

      {/* FOOTER */}
      <div className="sidebar-footer">
        <div className="user-info">
          <div className="user-avatar" style={{ background: "#7c3aed" }}>
            S
          </div>
          <div className="user-details">
            <span className="user-name">Root Admin</span>
            <span className="user-role">Super Admin</span>
          </div>
        </div>
        <button onClick={handleLogout} className="sidebar-logout" title="Logout">
          <FaSignOutAlt />
        </button>
      </div>
    </aside>
  );
};

export default SuperAdminSidebar;
