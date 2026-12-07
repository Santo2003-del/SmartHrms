import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  LuArrowRight,
  LuBookOpen,
  LuCalendar,
  LuFileSpreadsheet,
  LuLayers,
  LuScanFace,
  LuSearch,
  LuShieldCheck,
  LuUsers
} from "react-icons/lu";
import SeoHead from "../../components/Common/SeoHead";
import { DocsVisual } from "../../components/Landing/VisualShowcase";

const DOC_GUIDES = [
  {
    id: "getting-started",
    icon: LuBookOpen,
    title: "Getting Started",
    summary: "Provisioning a CompanyAdmin workspace and setting baseline office configuration.",
    bullets: [
      "Submit an organization inquiry via Partner With Us (/partner-with-us) with plan, company address, and contact details.",
      "Once approved by SuperAdmin, sign in through the Company Owner portal (/company-login).",
      "Configure office timing (startTime, endTime, IANA timeZone), company logo, and salary slip settings."
    ]
  },
  {
    id: "employee-onboarding",
    icon: LuUsers,
    title: "Employee Onboarding",
    summary: "Registering staff, approving accounts, and assigning structured onboarding checklists.",
    bullets: [
      "Employees select their approved company at /register, upload a profile photo, and enroll facial descriptors.",
      "HR Admins review Pending employees inside /hr/dashboard and activate them into the Employee directory.",
      "Reusable templates under Onboarding (/hr/onboarding/templates) can be assigned directly to new joiners."
    ]
  },
  {
    id: "attendance",
    icon: LuScanFace,
    title: "Attendance & Biometrics",
    summary: "Daily check-in, break tracking, face descriptor verification, and work reports.",
    bullets: [
      "Employees punch in from /employee/dashboard with morning plans and optional face verification per company policy.",
      "Breaks can be toggled cleanly via Start Break / End Break and auto-deducted from net work hours on punch-out.",
      "HR Admins inspect attendance logs and add manual attendance entries when authorized."
    ]
  },
  {
    id: "payroll",
    icon: LuFileSpreadsheet,
    title: "Payroll & Expenditure",
    summary: "Attendance-linked salary calculation, statutory deductions, and PDF payslips.",
    bullets: [
      "Company Owners configure PF, PT, TDS toggles, address, CIN/GSTIN, and signatory inside Company Settings.",
      "HR Admins calculate monthly salaries per employee factoring full days, half days, and unpaid leave days.",
      "Custom monthly expenses can be logged and exported alongside salary data from Company Expenditure."
    ]
  },
  {
    id: "leaves",
    icon: LuCalendar,
    title: "Leave & WFH Management",
    summary: "Submitting and reviewing Paid, Unpaid, Sick, Casual, and WFH requests.",
    bullets: [
      "Employees apply for dates and leave categories under /employee/leaves or submit WFH requests.",
      "HR Admins approve or reject pending requests with review reasons inside the Leaves tab."
    ]
  },
  {
    id: "admin-guides",
    icon: LuShieldCheck,
    title: "Admin & Multi-Tenant Roles",
    summary: "Understanding SuperAdmin, CompanyAdmin, HR Admin, and Employee access boundaries.",
    bullets: [
      "SuperAdmin oversees platform inquiries, company activation/expiry, and HR limit approvals.",
      "CompanyAdmin manages HR seats, organization branding, payroll configuration, and expenses.",
      "HR Admin manages employees, hiring pipelines (/careers), interviews, tasks, attendance, and payslips."
    ]
  },
  {
    id: "integrations",
    icon: LuLayers,
    title: "Integrations & AI MCP",
    summary: "Connecting read-only HR overview tools securely using OAuth 2.1 + PKCE.",
    bullets: [
      "SmartHRMS provides a separate MCP bridge server using existing /api/auth/login and /api/company/* endpoints.",
      "Authorized Admin and CompanyAdmin sessions remain strictly isolated by each signed-in user's JWT."
    ]
  }
];

const Documentation = () => {
  const [query, setQuery] = useState("");
  const [selectedId, setSelectedId] = useState("getting-started");

  const filteredGuides = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return DOC_GUIDES;
    return DOC_GUIDES.filter(
      (g) =>
        g.title.toLowerCase().includes(q) ||
        g.summary.toLowerCase().includes(q) ||
        g.bullets.some((b) => b.toLowerCase().includes(q))
    );
  }, [query]);

  const activeGuide = filteredGuides.find((g) => g.id === selectedId) || filteredGuides[0] || null;

  return (
    <div style={{ background: "#FFFFFF" }}>
      <SeoHead
        title="Documentation Portal"
        description="Operational guides for SmartHrms setup, employee onboarding, biometric attendance, payroll PDF generation, leave workflows, and role permissions."
        path="/documentation"
      />

      <section className="sh-section-alt" style={{ paddingBottom: 48 }}>
        <div className="sh-container sh-doc-hero">
          <div>
            <span className="sh-eyebrow">Documentation</span>
            <h1 className="sh-h1" style={{ marginTop: 14 }}>
              SmartHrms <span className="sh-accent">Documentation</span>
            </h1>
            <p className="sh-lead" style={{ margin: "14px 0 22px" }}>
              Practical guides for Company Owners, HR Admins, and Employees using SmartHrms.
            </p>
            <div style={{ position: "relative", maxWidth: 460 }}>
              <LuSearch size={18} color="#64748B" style={{ position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)" }} />
              <input
                type="search"
                aria-label="Search documentation"
                placeholder="Search documentation topics..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="sh-input"
                style={{ paddingLeft: 42 }}
              />
            </div>
          </div>
          <DocsVisual />
        </div>
      </section>

      <section className="sh-section">
        <div className="sh-container sh-doc-layout">
          <aside aria-label="Documentation topics" className="sh-doc-sidebar sh-card">
            <div style={{ fontSize: 12, fontWeight: 800, color: "#64748B", textTransform: "uppercase", letterSpacing: "0.06em", padding: "8px 12px" }}>
              Topics
            </div>
            {filteredGuides.map((g) => {
              const Icon = g.icon;
              const isSelected = activeGuide?.id === g.id;
              return (
                <button
                  key={g.id}
                  type="button"
                  onClick={() => setSelectedId(g.id)}
                  style={{
                    width: "100%",
                    display: "flex",
                    alignItems: "center",
                    gap: 10,
                    padding: "11px 12px",
                    borderRadius: 10,
                    border: "none",
                    background: isSelected ? "#FFF1E8" : "transparent",
                    color: isSelected ? "#F4510B" : "#172033",
                    fontWeight: isSelected ? 700 : 600,
                    fontSize: "0.92rem",
                    textAlign: "left",
                    cursor: "pointer",
                    fontFamily: "inherit"
                  }}
                >
                  <Icon size={16} style={{ flexShrink: 0 }} />
                  <span>{g.title}</span>
                </button>
              );
            })}
          </aside>

          <div>
            {activeGuide ? (
              <div className="sh-card" style={{ padding: 32 }}>
                <div style={{ display: "inline-flex", alignItems: "center", gap: 8, color: "#F4510B", fontWeight: 700, fontSize: 13 }}>
                  <activeGuide.icon size={16} /> SmartHrms Guide
                </div>
                <h2 className="sh-h2" style={{ marginTop: 10 }}>{activeGuide.title}</h2>
                <p className="sh-lead" style={{ margin: "10px 0 24px" }}>{activeGuide.summary}</p>
                <div style={{ display: "grid", gap: 14 }}>
                  {activeGuide.bullets.map((step, idx) => (
                    <div
                      key={step}
                      style={{
                        display: "flex",
                        gap: 14,
                        padding: 16,
                        borderRadius: 12,
                        background: "#FFF9F5",
                        border: "1px solid #EAE5E0"
                      }}
                    >
                      <span
                        style={{
                          width: 26,
                          height: 26,
                          borderRadius: "50%",
                          background: "#F4510B",
                          color: "#FFFFFF",
                          fontSize: 12,
                          fontWeight: 800,
                          display: "grid",
                          placeItems: "center",
                          flexShrink: 0
                        }}
                      >
                        {idx + 1}
                      </span>
                      <span style={{ fontSize: "0.95rem", color: "#172033" }}>{step}</span>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="sh-card" style={{ padding: 32, color: "#64748B" }}>
                No documentation guides matched "{query}".
              </div>
            )}

            <div className="sh-doc-cards" style={{ marginTop: 28 }}>
              {DOC_GUIDES.map((g) => {
                const Icon = g.icon;
                return (
                  <button
                    key={g.id}
                    type="button"
                    onClick={() => setSelectedId(g.id)}
                    className="sh-card-interactive"
                    style={{ padding: 18, textAlign: "left", cursor: "pointer", fontFamily: "inherit" }}
                  >
                    <Icon size={18} color="#F4510B" />
                    <div style={{ fontWeight: 700, color: "#172033", marginTop: 8, fontSize: "0.95rem" }}>{g.title}</div>
                    <div style={{ fontSize: "0.84rem", color: "#64748B", marginTop: 4 }}>{g.summary}</div>
                  </button>
                );
              })}
            </div>

            <div style={{ marginTop: 28, display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
              <span style={{ color: "#64748B", fontSize: "0.92rem" }}>Still have a specific technical question?</span>
              <Link to="/contact" className="sh-btn-secondary">
                Visit Support Center <LuArrowRight size={15} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <style>{`
        .sh-doc-hero {
          display: grid;
          grid-template-columns: 1.15fr 0.85fr;
          gap: 36px;
          align-items: center;
        }
        .sh-doc-layout {
          display: grid;
          grid-template-columns: 270px 1fr;
          gap: 28px;
          align-items: start;
        }
        .sh-doc-sidebar {
          padding: 12px;
          position: sticky;
          top: 90px;
          display: grid;
          gap: 4px;
        }
        .sh-doc-cards {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 14px;
        }
        .sh-input {
          width: 100%;
          padding: 11px 14px;
          border-radius: 10px;
          border: 1px solid #EAE5E0;
          background: #FFFFFF;
          font-family: inherit;
          font-size: 0.94rem;
          color: #172033;
        }
        @media (max-width: 900px) {
          .sh-doc-hero,
          .sh-doc-layout,
          .sh-doc-cards {
            grid-template-columns: 1fr;
          }
          .sh-doc-sidebar {
            position: static;
          }
        }
      `}</style>
    </div>
  );
};

export default Documentation;
