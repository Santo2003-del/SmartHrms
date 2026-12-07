import React from "react";
import { Outlet } from "react-router-dom";
import EmployeeSidebar from "./EmployeeSidebar";
import PortalLayoutShell from "../Common/PortalLayoutShell";

const EmployeeLayout = () => {
  return (
    <PortalLayoutShell
      portalLabel="Employee Portal"
      renderSidebar={({ isMobileOpen, onCloseMobile }) => (
        <EmployeeSidebar isMobileOpen={isMobileOpen} onCloseMobile={onCloseMobile} />
      )}
    >
      <Outlet />
    </PortalLayoutShell>
  );
};

export default EmployeeLayout;
