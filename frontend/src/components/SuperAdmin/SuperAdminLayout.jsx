import React from "react";
import { Outlet } from "react-router-dom";
import SuperAdminSidebar from "./SuperAdminSidebar";
import PortalLayoutShell from "../Common/PortalLayoutShell";
import "../../pages/SuperAdmin/SuperAdminLayout.css";

const SuperAdminLayout = () => {
  return (
    <PortalLayoutShell
      portalLabel="Super Admin"
      renderSidebar={({ isMobileOpen, onCloseMobile }) => (
        <SuperAdminSidebar isMobileOpen={isMobileOpen} onCloseMobile={onCloseMobile} />
      )}
    >
      <Outlet />
    </PortalLayoutShell>
  );
};

export default SuperAdminLayout;
