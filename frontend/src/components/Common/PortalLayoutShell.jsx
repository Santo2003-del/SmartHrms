import React, { useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";
import BrandLogo from "./BrandLogo";
import "../Company/CompanyLayout.css";

const PortalLayoutShell = ({ renderSidebar, portalLabel, children }) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const closeMobile = () => setMobileOpen(false);

  return (
    <div className="company-layout">
      {renderSidebar({
        isMobileOpen: mobileOpen,
        onCloseMobile: closeMobile,
      })}

      {mobileOpen && (
        <div
          className="portal-mobile-backdrop"
          onClick={closeMobile}
          aria-hidden="true"
        />
      )}

      <main className="company-content">
        <div className="mobile-portal-bar">
          <div className="mobile-portal-brand">
            <BrandLogo variant="compact" size={26} />
            {portalLabel && <span className="mobile-portal-tag">{portalLabel}</span>}
          </div>
          <button
            type="button"
            className="mobile-portal-toggle"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close navigation" : "Open navigation"}
          >
            {mobileOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>

        {children}
      </main>
    </div>
  );
};

export default PortalLayoutShell;
