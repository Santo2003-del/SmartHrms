import React from "react";
import { Outlet } from "react-router-dom";
import HrSidebar from "./HrSidebar";
import PortalLayoutShell from "../Common/PortalLayoutShell";

const HrLayout = () => {
  return (
    <PortalLayoutShell
      portalLabel="HR Portal"
      renderSidebar={({ isMobileOpen, onCloseMobile }) => (
        <HrSidebar isMobileOpen={isMobileOpen} onCloseMobile={onCloseMobile} />
      )}
    >
      <Outlet />
    </PortalLayoutShell>
  );
};

export default HrLayout;
