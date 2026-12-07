import React from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
    FaThLarge,
    FaUsers,
    FaUserTie,
    FaWallet,
    FaCog,
    FaSignOutAlt
} from "react-icons/fa";
import { useAuth } from "../../context/AuthContext";
import BrandLogo from "../Common/BrandLogo";
import "./CompanyLayout.css";

const CompanySidebar = ({ isMobileOpen = false, onCloseMobile }) => {
    const { logout, user } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();

    const handleLogout = () => {
        logout('/');
    };

    const scrollToSection = (id) => {
        if (onCloseMobile) onCloseMobile();
        // If we are not on the dashboard, go there first
        if (location.pathname !== "/company/dashboard") {
            navigate("/company/dashboard");
            // Use a timeout to allow navigation to complete before scrolling
            setTimeout(() => {
                const el = document.getElementById(id);
                if (el) el.scrollIntoView({ behavior: "smooth" });
            }, 500);
        } else {
            const el = document.getElementById(id);
            if (el) el.scrollIntoView({ behavior: "smooth" });
        }
    };

    const isActive = (path) => location.pathname === path;

    return (
        <aside className={`company-sidebar ${isMobileOpen ? "mobile-open" : ""}`}>
            {/* BRAND */}
            <div className="sidebar-brand" style={{ flexDirection: "column", alignItems: "flex-start", justifyContent: "center", gap: 2 }}>
                <BrandLogo variant="compact" size={30} />
            </div>

            {/* MENU */}
            <nav className="sidebar-menu">
                <div className="menu-group">
                    <span className="menu-label">Main</span>

                    <Link
                        to="/company/dashboard"
                        onClick={onCloseMobile}
                        className={`menu-item ${isActive("/company/dashboard") ? "active" : ""}`}
                    >
                        <FaThLarge /> <span>Dashboard</span>
                    </Link>

                    <Link
                        to="/company/hr-management"
                        onClick={onCloseMobile}
                        className={`menu-item ${isActive("/company/hr-management") ? "active" : ""}`}
                    >
                        <FaUserTie /> <span>HR Management</span>
                    </Link>

                    <Link
                        to="/company/employee-management"
                        onClick={onCloseMobile}
                        className={`menu-item ${isActive("/company/employee-management") ? "active" : ""}`}
                    >
                        <FaUsers /> <span>Employees</span>
                    </Link>
                </div>

                <div className="menu-group">
                    <span className="menu-label">Finance & Settings</span>

                    <Link
                        to="/company/expenditure"
                        onClick={onCloseMobile}
                        className={`menu-item ${isActive("/company/expenditure") ? "active" : ""}`}
                    >
                        <FaWallet /> <span>Company Expenditure</span>
                    </Link>

                    <button
                        onClick={() => scrollToSection("settings")}
                        className="menu-item-btn"
                    >
                        <FaCog /> <span>Settings</span>
                    </button>
                </div>
            </nav>

            {/* FOOTER */}
            <div className="sidebar-footer">
                <div className="user-info">
                    <div className="user-avatar">
                        {user?.name?.[0] || "C"}
                    </div>
                    <div className="user-details">
                        <span className="user-name">{user?.name || "Company Admin"}</span>
                        <span className="user-role">Company Admin</span>
                    </div>
                </div>
                <button onClick={handleLogout} className="sidebar-logout" title="Logout">
                    <FaSignOutAlt />
                </button>
            </div>
        </aside>
    );
};

export default CompanySidebar;
