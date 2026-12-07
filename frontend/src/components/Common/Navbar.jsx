import React, { useState, useEffect, useMemo } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { LuMenu, LuX, LuLayoutDashboard, LuLogOut, LuArrowRight } from "react-icons/lu";
import { useAuth } from "../../context/AuthContext";
import { PUBLIC_NAV, ROLE_NAV } from "../../config/navConfig";
import BrandLogo from "./BrandLogo";

const isDashboardPath = (pathname) => {
  const p = pathname || "";
  return (
    p.startsWith("/superadmin") ||
    p.startsWith("/super-admin") ||
    p.startsWith("/company") ||
    p.startsWith("/hr") ||
    p.startsWith("/employee")
  );
};

const Navbar = () => {
  const { user, logout } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  const closeMenu = () => setMenuOpen(false);
  const toggleMenu = () => setMenuOpen((prev) => !prev);

  const goDashboard = () => {
    closeMenu();
    if (!user) return;
    if (user.role === "SuperAdmin") navigate("/superadmin/dashboard");
    else if (user.role === "CompanyAdmin") navigate("/company/dashboard");
    else if (user.role === "Admin") navigate("/hr/dashboard");
    else navigate("/employee/dashboard");
  };

  const showRoleNav = !!user && isDashboardPath(location.pathname);

  const roleLinks = useMemo(() => {
    if (!user?.role) return [];
    return ROLE_NAV[user.role] || [];
  }, [user?.role]);

  const publicLinks = [
    ...PUBLIC_NAV,
    { label: "Careers", to: "/careers" },
    { label: "Partner With Us", to: "/partner-with-us" }
  ];

  const currentLinks = showRoleNav ? roleLinks : publicLinks;
  const isActive = (path) => (location.pathname === path ? "active" : "");

  return (
    <header className={`sh-nav-wrap ${scrolled ? "is-scrolled" : ""}`}>
      <div className="sh-container sh-nav-inner">
        <Link to="/" className="sh-nav-logo" onClick={closeMenu} aria-label="SmartHrms Home">
          <BrandLogo variant="primary" size={32} />
        </Link>

        <nav aria-label="Main navigation" className={`sh-nav-links ${menuOpen ? "is-open" : ""}`}>
          <ul className="sh-nav-list">
            {currentLinks.map((link) => (
              <li key={link.to}>
                <Link
                  to={link.to}
                  className={`sh-nav-link ${isActive(link.to)}`}
                  onClick={closeMenu}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="sh-nav-mobile-actions">
            {user ? (
              <>
                <button type="button" onClick={goDashboard} className="sh-btn-primary" style={{ width: "100%" }}>
                  <LuLayoutDashboard size={16} /> Go to Dashboard
                </button>
                <button
                  type="button"
                  onClick={() => {
                    logout("/");
                    closeMenu();
                  }}
                  className="sh-btn-secondary"
                  style={{ width: "100%" }}
                >
                  <LuLogOut size={16} /> Logout
                </button>
              </>
            ) : (
              <>
                <Link to="/login" onClick={closeMenu} className="sh-btn-secondary" style={{ width: "100%" }}>
                  Login
                </Link>
                <Link to="/partner-with-us" onClick={closeMenu} className="sh-btn-primary" style={{ width: "100%" }}>
                  Book a Demo <LuArrowRight size={16} />
                </Link>
              </>
            )}
          </div>
        </nav>

        <div className="sh-nav-actions">
          {user ? (
            <>
              <button type="button" onClick={goDashboard} className="sh-btn-primary sh-btn-sm">
                <LuLayoutDashboard size={15} /> Dashboard
              </button>
              <button
                type="button"
                onClick={() => logout("/")}
                className="sh-btn-secondary sh-btn-sm"
                aria-label="Logout"
                title="Logout"
              >
                <LuLogOut size={15} />
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="sh-btn-secondary sh-btn-sm">
                Login
              </Link>
              <Link to="/partner-with-us" className="sh-btn-primary sh-btn-sm">
                Book a Demo
              </Link>
            </>
          )}
        </div>

        <button
          type="button"
          className="sh-nav-hamburger"
          onClick={toggleMenu}
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <LuX size={22} /> : <LuMenu size={22} />}
        </button>
      </div>

      <style>{`
        .sh-nav-wrap {
          position: sticky;
          top: 0;
          z-index: 1000;
          width: 100%;
          background: rgba(255, 255, 255, 0.96);
          backdrop-filter: blur(8px);
          border-bottom: 1px solid #EAE5E0;
          transition: box-shadow 0.2s ease;
        }
        .sh-nav-wrap.is-scrolled {
          box-shadow: 0 8px 24px -10px rgba(23, 32, 51, 0.08);
        }
        .sh-nav-inner {
          display: flex;
          align-items: center;
          justify-content: space-between;
          height: 70px;
          gap: 16px;
        }
        .sh-nav-logo {
          text-decoration: none;
          display: inline-flex;
          align-items: center;
          z-index: 1002;
        }
        .sh-nav-list {
          display: flex;
          align-items: center;
          gap: 20px;
          list-style: none;
          margin: 0;
          padding: 0;
        }
        .sh-nav-link {
          text-decoration: none;
          font-size: 0.9rem;
          font-weight: 600;
          color: #475569;
          padding: 6px 2px;
          position: relative;
          transition: color 0.15s ease;
          white-space: nowrap;
        }
        .sh-nav-link:hover,
        .sh-nav-link.active {
          color: #F4510B;
        }
        .sh-nav-link.active::after {
          content: '';
          position: absolute;
          left: 0;
          right: 0;
          bottom: -2px;
          height: 2px;
          background: #F4510B;
          border-radius: 2px;
        }
        .sh-nav-actions {
          display: flex;
          align-items: center;
          gap: 10px;
        }
        .sh-btn-sm {
          padding: 9px 16px !important;
          font-size: 0.875rem !important;
        }
        .sh-nav-hamburger {
          display: none;
          background: #FFF9F5;
          border: 1px solid #EAE5E0;
          border-radius: 9px;
          width: 40px;
          height: 40px;
          align-items: center;
          justify-content: center;
          color: #172033;
          cursor: pointer;
          z-index: 1002;
        }
        .sh-nav-mobile-actions {
          display: none;
        }
        @media (max-width: 1080px) {
          .sh-nav-links {
            position: fixed;
            inset: 70px 0 0 0;
            background: #FFFFFF;
            padding: 24px;
            display: flex;
            flex-direction: column;
            justify-content: flex-start;
            gap: 24px;
            border-top: 1px solid #EAE5E0;
            transform: translateX(100%);
            transition: transform 0.25s ease;
            z-index: 1001;
            overflow-y: auto;
          }
          .sh-nav-links.is-open {
            transform: translateX(0);
          }
          .sh-nav-list {
            flex-direction: column;
            align-items: stretch;
            gap: 6px;
          }
          .sh-nav-link {
            display: block;
            padding: 12px 10px;
            font-size: 1rem;
            border-bottom: 1px solid #F5F0EB;
          }
          .sh-nav-link.active::after {
            display: none;
          }
          .sh-nav-actions {
            display: none;
          }
          .sh-nav-mobile-actions {
            display: grid;
            gap: 10px;
            margin-top: 8px;
          }
          .sh-nav-hamburger {
            display: inline-flex;
          }
        }
      `}</style>
    </header>
  );
};

export default Navbar;
