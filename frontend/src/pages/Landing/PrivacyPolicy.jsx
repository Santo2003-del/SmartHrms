import React from "react";
import { LuKey, LuLock, LuShieldCheck, LuUserCheck } from "react-icons/lu";
import SeoHead from "../../components/Common/SeoHead";

const PrivacyPolicy = () => {
  return (
    <div style={{ background: "#FFF9F5", padding: "64px 0 84px" }}>
      <SeoHead
        title="Privacy Policy"
        description="Read how SmartHrms collects, protects, and scopes organizational, employee, and attendance data."
        path="/privacy-policy"
      />
      <div className="sh-container" style={{ maxWidth: 880 }}>
        <div style={{ marginBottom: 32 }}>
          <span className="sh-eyebrow">Security & Compliance</span>
          <h1 className="sh-h1" style={{ marginTop: 12 }}>
            Privacy <span className="sh-accent">Policy</span>
          </h1>
          <p style={{ color: "#64748B", marginTop: 8 }}>Last updated: December 2026</p>
        </div>

        <div className="sh-card" style={{ padding: 34, display: "grid", gap: 28 }}>
          {[
            {
              icon: LuShieldCheck,
              title: "1. Information Collection",
              text: "We collect only the organizational and personal identification details required for HR operations, attendance verification, leave processing, and payroll generation."
            },
            {
              icon: LuLock,
              title: "2. Security & Multi-Tenant Isolation",
              text: "Account passwords are hashed with bcrypt, API sessions are authenticated via signed JWT tokens, and company records are scoped by companyId."
            },
            {
              icon: LuUserCheck,
              title: "3. Data Sharing",
              text: "SmartHrms does not sell or rent organizational or employee records to third parties. Information is used strictly to deliver HRMS services requested by your organization."
            },
            {
              icon: LuKey,
              title: "4. Your Rights",
              text: "Authorized administrators and users may request profile updates or account removal through their organization administrator or support channels."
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

export default PrivacyPolicy;
