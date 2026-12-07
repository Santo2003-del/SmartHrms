import React from "react";
import { Link, useLocation } from "react-router-dom";
import {
  FaUsers,
  FaTasks,
  FaBriefcase,
  FaUserCheck,
  FaCalendarAlt,
  FaUmbrellaBeach,
  FaSignOutAlt,
} from "react-icons/fa";
import { useAuth } from "../../context/AuthContext";
import BrandLogo from "../Common/BrandLogo";
import "../Company/CompanyLayout.css";

const HrSidebar = ({ isMobileOpen = false, onCloseMobile }) => {
  const { logout, user } = useAuth();
  const location = useLocation();

  const handleLogout = () => {
    logout("/");
  };

  const searchParams = new URLSearchParams(location.search);
  const currentTab = searchParams.get("tab") || "employees";

  const isHrTabActive = (tab) => {
    return location.pathname === "/hr/dashboard" && currentTab === tab;
  };

  const isRecruitmentActive =
    isHrTabActive("recruitment") || location.pathname.startsWith("/hr/recruitment/");

  const isOnboardingActive =
    isHrTabActive("onboarding") || location.pathname.startsWith("/hr/onboarding/");

  return (
    <aside className={`company-sidebar ${isMobileOpen ? "mobile-open" : ""}`}>
      {/* BRAND */}
      <div className="sidebar-brand" style={{ flexDirection: "column", alignItems: "flex-start", justifyContent: "center", gap: 2 }}>
        <BrandLogo variant="compact" size={28} />
        <small style={{ fontSize: "0.66rem", color: "#F4510B", fontWeight: 700, letterSpacing: "0.5px", textTransform: "uppercase" }}>
          HR Portal
        </small>
      </div>

      {/* MENU - Single unique sidebar destination per module */}
      <nav className="sidebar-menu">
        <div className="menu-group">
          <span className="menu-label">HR Workspace</span>

          <Link
            to="/hr/dashboard?tab=employees"
            onClick={onCloseMobile}
            className={`menu-item ${isHrTabActive("employees") ? "active" : ""}`}
          >
            <FaUsers /> <span>Directory</span>
          </Link>

          <Link
            to="/hr/dashboard?tab=recruitment"
            onClick={onCloseMobile}
            className={`menu-item ${isRecruitmentActive ? "active" : ""}`}
          >
            <FaBriefcase /> <span>Recruitment</span>
          </Link>

          <Link
            to="/hr/dashboard?tab=tasks"
            onClick={onCloseMobile}
            className={`menu-item ${isHrTabActive("tasks") || location.pathname === "/hr/tasks" ? "active" : ""}`}
          >
            <FaTasks /> <span>Tasks</span>
          </Link>

          <Link
            to="/hr/dashboard?tab=leaves"
            onClick={onCloseMobile}
            className={`menu-item ${isHrTabActive("leaves") ? "active" : ""}`}
          >
            <FaCalendarAlt /> <span>Leaves</span>
          </Link>

          <Link
            to="/hr/dashboard?tab=onboarding"
            onClick={onCloseMobile}
            className={`menu-item ${isOnboardingActive ? "active" : ""}`}
          >
            <FaUserCheck /> <span>Onboarding</span>
          </Link>

          <Link
            to="/hr/dashboard?tab=holidays"
            onClick={onCloseMobile}
            className={`menu-item ${isHrTabActive("holidays") ? "active" : ""}`}
          >
            <FaUmbrellaBeach /> <span>Holidays</span>
          </Link>
        </div>
      </nav>

      {/* FOOTER */}
      <div className="sidebar-footer">
        <div className="user-info">
          <div className="user-avatar" style={{ background: "#ea580c" }}>
            {user?.name?.[0]?.toUpperCase() || "H"}
          </div>
          <div className="user-details">
            <span className="user-name">{user?.name || "HR Admin"}</span>
            <span className="user-role">{user?.role || "HR Manager"}</span>
          </div>
        </div>
        <button onClick={handleLogout} className="sidebar-logout" title="Logout">
          <FaSignOutAlt />
        </button>
      </div>
    </aside>
  );
};

export default HrSidebar;
