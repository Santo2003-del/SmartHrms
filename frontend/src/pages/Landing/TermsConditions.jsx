import React from "react";
import { LuCircleAlert, LuCircleCheck, LuFileText, LuScale } from "react-icons/lu";
import SeoHead from "../../components/Common/SeoHead";

const TermsConditions = () => {
  return (
    <div style={{ background: "#FFF9F5", padding: "64px 0 84px" }}>
      <SeoHead
        title="Terms & Conditions"
        description="Review the SmartHrms terms governing organization workspaces, acceptable use, and service availability."
        path="/terms"
      />
      <div className="sh-container" style={{ maxWidth: 880 }}>
        <div style={{ marginBottom: 32 }}>
          <span className="sh-eyebrow">Legal Agreement</span>
          <h1 className="sh-h1" style={{ marginTop: 12 }}>
            Terms & <span className="sh-accent">Conditions</span>
          </h1>
          <p style={{ color: "#64748B", marginTop: 8 }}>Last updated: December 2026</p>
        </div>

        <div className="sh-card" style={{ padding: 34, display: "grid", gap: 28 }}>
          {[
            {
              icon: LuFileText,
              title: "1. Acceptance of Terms",
              text: "By accessing and using SmartHrms, your organization and authorized personnel agree to abide by these Terms & Conditions."
            },
            {
              icon: LuScale,
              title: "2. Account & Role Obligations",
              text: "Organizations are responsible for maintaining accurate employee rosters, managing HR Admin permissions, and safeguarding login credentials."
            },
            {
              icon: LuCircleCheck,
              title: "3. Service Continuity",
              text: "We strive for reliable service availability while performing necessary security patches, backups, and infrastructure updates."
            },
            {
              icon: LuCircleAlert,
              title: "4. Limitation of Liability",
              text: "SmartHrms provides software tools for HR operations; organizations remain responsible for verifying statutory tax, labor, and payroll compliance within their jurisdiction."
            }
          ].map((sec) => {
            const Icon = sec.icon;
            return (
              <section key={sec.title}>
                <h2 className="sh-h3" style={{ display: "flex", alignItems: "center", gap: 10, color: "#172033" }}>
                  <Icon size={18} color="#F4510B" /> {sec.title}
                </h2>
                <p style={{ color: "#64748B", margin: "8px 0 0", lineHeight: 1.7 }}>{sec.text}</p>
              </section>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default TermsConditions;
