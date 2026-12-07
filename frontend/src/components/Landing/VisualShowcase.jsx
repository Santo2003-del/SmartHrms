import React from "react";
import {
  LuCheck,
  LuClock,
  LuFileSpreadsheet,
  LuMapPin,
  LuScanFace,
  LuShieldCheck,
  LuUsers,
  LuTrendingUp,
  LuLayers,
  LuHeadphones,
  LuBookOpen,
  LuBriefcase,
  LuHandshake
} from "react-icons/lu";

const cardBase = {
  background: "#FFFFFF",
  border: "1px solid #EAE5E0",
  borderRadius: 16,
  boxShadow: "0 18px 40px -12px rgba(23, 32, 51, 0.1)"
};

/**
 * 1. Hero Enterprise Dashboard Preview (Version 1 layout: interactive laptop dashboard + floating attendance ring)
 */
export const HeroShowcase = () => (
  <div style={{ position: "relative", padding: "12px 0" }}>
    {/* Soft orange radial backdrop */}
    <div
      aria-hidden="true"
      style={{
        position: "absolute",
        inset: "8% 4% 4% 8%",
        background: "radial-gradient(circle at 60% 40%, #FFE4D4 0%, #FFF9F5 65%, transparent 100%)",
        borderRadius: 28,
        zIndex: 0
      }}
    />

    {/* Main Laptop Screen Card */}
    <div
      style={{
        ...cardBase,
        position: "relative",
        zIndex: 1,
        overflow: "hidden",
        border: "1px solid #E5DDD6"
      }}
    >
      {/* Top Window Chrome */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "12px 18px",
          background: "#FFF9F5",
          borderBottom: "1px solid #EAE5E0"
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 7 }}>
          <span style={{ width: 9, height: 9, borderRadius: "50%", background: "#F4510B" }} />
          <span style={{ width: 9, height: 9, borderRadius: "50%", background: "#FF9F68" }} />
          <span style={{ width: 9, height: 9, borderRadius: "50%", background: "#CBD5E1" }} />
          <span style={{ marginLeft: 10, fontSize: 12, fontWeight: 700, color: "#172033" }}>
            SmartHrms Console — Operations Overview
          </span>
        </div>
        <span
          style={{
            fontSize: 11,
            fontWeight: 700,
            color: "#059669",
            background: "#ECFDF5",
            padding: "3px 9px",
            borderRadius: 999
          }}
        >
          Live Workspace
        </span>
      </div>

      {/* Dashboard Body */}
      <div style={{ padding: 20 }}>
        {/* Top Metrics Strip */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
            gap: 12,
            marginBottom: 18
          }}
        >
          {[
            { label: "Shift Tracking", value: "Biometric + GPS", tone: "#F4510B", bg: "#FFF1E8" },
            { label: "Payroll Engine", value: "Auto TDS & PF", tone: "#059669", bg: "#ECFDF5" },
            { label: "Tenant Isolation", value: "Company Scoped", tone: "#2563EB", bg: "#EFF6FF" }
          ].map((kpi) => (
            <div
              key={kpi.label}
              style={{
                padding: "12px 12px",
                borderRadius: 12,
                background: "#FFFFFF",
                border: "1px solid #EAE5E0"
              }}
            >
              <div style={{ fontSize: 11, color: "#64748B", fontWeight: 600 }}>{kpi.label}</div>
              <div style={{ fontSize: 13.5, fontWeight: 800, color: kpi.tone, marginTop: 4 }}>
                {kpi.value}
              </div>
            </div>
          ))}
        </div>

        {/* Weekly Attendance Pattern SVG Chart */}
        <div
          style={{
            background: "#FFF9F5",
            border: "1px solid #EAE5E0",
            borderRadius: 12,
            padding: "14px 16px"
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 10 }}>
            <span style={{ fontSize: 12.5, fontWeight: 700, color: "#172033" }}>
              Weekly Attendance & Shift Coverage
            </span>
            <span style={{ fontSize: 11.5, color: "#64748B", fontWeight: 600 }}>Mon – Sat</span>
          </div>
          <svg viewBox="0 0 360 110" width="100%" height="110" role="img" aria-label="Attendance bar chart preview">
            {[
              { x: 18, h: 72, label: "Mon" },
              { x: 74, h: 82, label: "Tue" },
              { x: 130, h: 78, label: "Wed" },
              { x: 186, h: 86, label: "Thu" },
              { x: 242, h: 76, label: "Fri" },
              { x: 298, h: 52, label: "Sat" }
            ].map((bar, idx) => (
              <g key={bar.label}>
                <rect x={bar.x} y={10} width="32" height="78" rx="6" fill="#F1ECE7" />
                <rect
                  x={bar.x}
                  y={88 - bar.h}
                  width="32"
                  height={bar.h}
                  rx="6"
                  fill={idx === 3 ? "#F4510B" : "#FF8A4C"}
                />
                <text
                  x={bar.x + 16}
                  y="104"
                  textAnchor="middle"
                  fontSize="10"
                  fontWeight="600"
                  fill="#64748B"
                >
                  {bar.label}
                </text>
              </g>
            ))}
          </svg>
        </div>

        {/* Floating Summary Row */}
        <div
          style={{
            marginTop: 16,
            display: "grid",
            gridTemplateColumns: "1.2fr 1fr",
            gap: 12
          }}
        >
          <div
            style={{
              border: "1px solid #EAE5E0",
              borderRadius: 12,
              padding: "12px 14px",
              display: "flex",
              alignItems: "center",
              gap: 12
            }}
          >
            <svg width="52" height="52" viewBox="0 0 56 56" aria-hidden="true">
              <circle cx="28" cy="28" r="22" stroke="#F1ECE7" strokeWidth="7" fill="none" />
              <circle
                cx="28"
                cy="28"
                r="22"
                stroke="#F4510B"
                strokeWidth="7"
                fill="none"
                strokeDasharray="106 138"
                strokeLinecap="round"
                transform="rotate(-90 28 28)"
              />
              <text x="28" y="32" textAnchor="middle" fontSize="11" fontWeight="800" fill="#172033">
                Face
              </text>
            </svg>
            <div>
              <div style={{ fontSize: 12.5, fontWeight: 700, color: "#172033" }}>
                128-D Face Matching
              </div>
              <div style={{ fontSize: 11.5, color: "#64748B" }}>
                Punch-in & Punch-out check
              </div>
            </div>
          </div>

          <div
            style={{
              border: "1px solid #EAE5E0",
              borderRadius: 12,
              padding: "12px 14px",
              background: "#FFF1E8"
            }}
          >
            <div style={{ fontSize: 11.5, color: "#9A3412", fontWeight: 700 }}>
              Salary Slip Engine
            </div>
            <div style={{ fontSize: 13, fontWeight: 800, color: "#172033", marginTop: 2 }}>
              PDF Payslip Export
            </div>
            <div style={{ fontSize: 11, color: "#64748B", marginTop: 2 }}>
              PF, PT & TDS compliant
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
);

/**
 * 2. Biometric Attendance Verification Visual
 */
export const BiometricVisual = () => (
  <div style={{ ...cardBase, padding: 24, background: "#FFF9F5" }}>
    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 18 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <span
          style={{
            width: 38,
            height: 38,
            borderRadius: 10,
            background: "#FFF1E8",
            color: "#F4510B",
            display: "grid",
            placeItems: "center"
          }}
        >
          <LuScanFace size={20} />
        </span>
        <div>
          <div style={{ fontSize: 14, fontWeight: 800, color: "#172033" }}>Facial Check-In Scanner</div>
          <div style={{ fontSize: 12, color: "#64748B" }}>128-Dimensional Descriptor Match</div>
        </div>
      </div>
      <span style={{ fontSize: 11.5, fontWeight: 700, color: "#059669", background: "#ECFDF5", padding: "4px 10px", borderRadius: 999 }}>
        Verified
      </span>
    </div>

    <div style={{ background: "#FFFFFF", border: "1px solid #EAE5E0", borderRadius: 14, padding: 20, textAlign: "center" }}>
      <svg viewBox="0 0 220 150" width="100%" height="150" role="img" aria-label="Face recognition mesh verification">
        <rect x="35" y="10" width="150" height="130" rx="14" fill="#FFF9F5" stroke="#EAE5E0" />
        {/* Corner brackets */}
        <path d="M52 34 V22 H64 M168 34 V22 H156 M52 116 V128 H64 M168 116 V128 H156" stroke="#F4510B" strokeWidth="3" fill="none" strokeLinecap="round" />
        {/* Stylised face oval */}
        <ellipse cx="110" cy="68" rx="28" ry="34" fill="#FFF1E8" stroke="#F4510B" strokeWidth="2" strokeDasharray="5 4" />
        <circle cx="99" cy="62" r="2.8" fill="#172033" />
        <circle cx="121" cy="62" r="2.8" fill="#172033" />
        <path d="M101 80 Q110 87 119 80" stroke="#F4510B" strokeWidth="2.2" fill="none" strokeLinecap="round" />
        <rect x="65" y="110" width="90" height="12" rx="6" fill="#ECFDF5" />
        <text x="110" y="119" textAnchor="middle" fontSize="8" fontWeight="700" fill="#059669">
          DESCRIPTOR MATCH OK
        </text>
      </svg>
      <div style={{ display: "flex", justifyContent: "space-around", marginTop: 12, fontSize: 12, color: "#64748B" }}>
        <span><strong style={{ color: "#172033" }}>Threshold:</strong> 0.60 Euclidean</span>
        <span><strong style={{ color: "#172033" }}>Audit:</strong> Timestamp + Snapshot</span>
      </div>
    </div>
  </div>
);

/**
 * 3. GPS Geofencing & Hybrid Work Visual
 */
export const GeofenceVisual = () => (
  <div style={{ ...cardBase, padding: 24, background: "#FFFFFF" }}>
    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 16 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <span style={{ width: 38, height: 38, borderRadius: 10, background: "#FFF1E8", color: "#F4510B", display: "grid", placeItems: "center" }}>
          <LuMapPin size={20} />
        </span>
        <div>
          <div style={{ fontSize: 14, fontWeight: 800, color: "#172033" }}>Configurable Shift & Geo Policy</div>
          <div style={{ fontSize: 12, color: "#64748B" }}>Office, Field, WFH & Multi-Mode Rules</div>
        </div>
      </div>
    </div>
    <svg viewBox="0 0 320 175" width="100%" height="175" role="img" aria-label="Office location perimeter and WFH policy map">
      <rect width="320" height="175" rx="12" fill="#FFF9F5" stroke="#EAE5E0" />
      <path d="M0 55 H320 M0 115 H320 M80 0 V175 M180 0 V175 M260 0 V175" stroke="#EFE7E0" strokeWidth="1.5" />
      <circle cx="155" cy="88" r="56" fill="#F4510B" fillOpacity="0.09" stroke="#F4510B" strokeWidth="2" strokeDasharray="6 4" />
      <circle cx="155" cy="88" r="10" fill="#F4510B" />
      <circle cx="155" cy="88" r="4" fill="#FFFFFF" />
      <rect x="172" y="72" width="118" height="32" rx="8" fill="#FFFFFF" stroke="#EAE5E0" />
      <text x="182" y="86" fontSize="9.5" fontWeight="700" fill="#172033">Headquarters Perimeter</text>
      <text x="182" y="98" fontSize="8" fill="#64748B">Configurable policy rules</text>
    </svg>
    <div style={{ display: "flex", gap: 8, marginTop: 14, flexWrap: "wrap" }}>
      {["FACE_ONLY", "GPS_FACE", "WFH Approvals", "Timezone Aware"].map((chip) => (
        <span key={chip} style={{ fontSize: 11.5, fontWeight: 600, background: "#FFF1E8", color: "#9A3412", padding: "4px 10px", borderRadius: 999 }}>
          {chip}
        </span>
      ))}
    </div>
  </div>
);

/**
 * 4. Payroll & Payslip Preview Card
 */
export const PayrollVisual = () => (
  <div style={{ ...cardBase, padding: 24, background: "#FFFFFF" }}>
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <span style={{ width: 38, height: 38, borderRadius: 10, background: "#FFF1E8", color: "#F4510B", display: "grid", placeItems: "center" }}>
          <LuFileSpreadsheet size={20} />
        </span>
        <div>
          <div style={{ fontSize: 14, fontWeight: 800, color: "#172033" }}>Automated Payroll Run</div>
          <div style={{ fontSize: 12, color: "#64748B" }}>Attendance + Leave + Custom Deductions</div>
        </div>
      </div>
      <span style={{ fontSize: 11.5, fontWeight: 700, color: "#2563EB", background: "#EFF6FF", padding: "4px 10px", borderRadius: 999 }}>
        PDF Ready
      </span>
    </div>
    <div style={{ border: "1px solid #EAE5E0", borderRadius: 12, overflow: "hidden" }}>
      {[
        { title: "Basic Salary & Allowances", desc: "Synced to employee master", status: "Auto-computed" },
        { title: "Unpaid Leaves & Half Days", desc: "Prorated per company hours", status: "Auto-deducted" },
        { title: "PF / PT / TDS Configuration", desc: "Controlled per company settings", status: "Configurable" },
        { title: "Branded PDF Payslip", desc: "Company logo + signatory block", status: "Instant Export" }
      ].map((row, idx) => (
        <div
          key={row.title}
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            padding: "12px 14px",
            background: idx % 2 === 0 ? "#FFFFFF" : "#FFF9F5",
            borderTop: idx === 0 ? "none" : "1px solid #EAE5E0"
          }}
        >
          <div>
            <div style={{ fontSize: 13, fontWeight: 700, color: "#172033" }}>{row.title}</div>
            <div style={{ fontSize: 11.5, color: "#64748B" }}>{row.desc}</div>
          </div>
          <span style={{ fontSize: 11.5, fontWeight: 700, color: "#F4510B" }}>{row.status}</span>
        </div>
      ))}
    </div>
  </div>
);

/**
 * 5. Workforce Analytics & Expenditure Chart
 */
export const AnalyticsVisual = () => (
  <div style={{ ...cardBase, padding: 24, background: "#FFF9F5" }}>
    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 14 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <span style={{ width: 38, height: 38, borderRadius: 10, background: "#FFF1E8", color: "#F4510B", display: "grid", placeItems: "center" }}>
          <LuTrendingUp size={20} />
        </span>
        <div>
          <div style={{ fontSize: 14, fontWeight: 800, color: "#172033" }}>Expenditure & Workforce Insights</div>
          <div style={{ fontSize: 12, color: "#64748B" }}>Salary Expense + Custom Expenses Aggregation</div>
        </div>
      </div>
    </div>
    <div style={{ background: "#FFFFFF", border: "1px solid #EAE5E0", borderRadius: 12, padding: 16 }}>
      <svg viewBox="0 0 340 130" width="100%" height="130" role="img" aria-label="Workforce expenditure trend chart">
        <line x1="20" y1="100" x2="320" y2="100" stroke="#EAE5E0" />
        <line x1="20" y1="60" x2="320" y2="60" stroke="#F5F0EB" strokeDasharray="4 4" />
        <line x1="20" y1="25" x2="320" y2="25" stroke="#F5F0EB" strokeDasharray="4 4" />
        <path
          d="M25 88 C75 74, 110 80, 155 54 C205 32, 245 44, 315 22 L315 100 L25 100 Z"
          fill="#F4510B"
          fillOpacity="0.12"
        />
        <path
          d="M25 88 C75 74, 110 80, 155 54 C205 32, 245 44, 315 22"
          fill="none"
          stroke="#F4510B"
          strokeWidth="3"
          strokeLinecap="round"
        />
        {[
          [25, 88],
          [100, 74],
          [155, 54],
          [235, 40],
          [315, 22]
        ].map(([cx, cy], idx) => (
          <circle key={idx} cx={cx} cy={cy} r="4.5" fill="#FFFFFF" stroke="#F4510B" strokeWidth="2.5" />
        ))}
        <text x="25" y="118" fontSize="10" fill="#64748B">Cycle 1</text>
        <text x="145" y="118" fontSize="10" fill="#64748B">Cycle 3</text>
        <text x="285" y="118" fontSize="10" fill="#64748B">Current</text>
      </svg>
    </div>
  </div>
);

/**
 * 6. Services / Implementation Visual
 */
export const ServicesVisual = () => (
  <div style={{ ...cardBase, padding: 24, background: "#FFFFFF" }}>
    <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
      <span style={{ width: 38, height: 38, borderRadius: 10, background: "#FFF1E8", color: "#F4510B", display: "grid", placeItems: "center" }}>
        <LuLayers size={20} />
      </span>
      <div>
        <div style={{ fontSize: 14, fontWeight: 800, color: "#172033" }}>Guided Rollout Playbook</div>
        <div style={{ fontSize: 12, color: "#64748B" }}>From Workspace Provisioning to Go-Live</div>
      </div>
    </div>
    {[
      { step: "01", label: "Company Provisioning & Timezone Setup", time: "Day 1" },
      { step: "02", label: "Attendance Method & Holiday Rules", time: "Day 2" },
      { step: "03", label: "Employee Registration & Face Enrollment", time: "Day 3" },
      { step: "04", label: "Payroll Branding, Signatory & Go-Live", time: "Day 4+" }
    ].map((item, idx) => (
      <div
        key={item.step}
        style={{
          display: "flex",
          alignItems: "center",
          gap: 12,
          padding: "11px 14px",
          borderRadius: 10,
          background: idx === 0 ? "#FFF1E8" : "#FFF9F5",
          border: "1px solid #EAE5E0",
          marginBottom: idx < 3 ? 10 : 0
        }}
      >
        <span style={{ fontSize: 12, fontWeight: 800, color: "#F4510B", minWidth: 26 }}>{item.step}</span>
        <span style={{ fontSize: 13, fontWeight: 700, color: "#172033", flex: 1 }}>{item.label}</span>
        <span style={{ fontSize: 11.5, fontWeight: 600, color: "#64748B" }}>{item.time}</span>
      </div>
    ))}
  </div>
);

/**
 * 7. About / Multi-Tenant Platform Visual
 */
export const AboutVisual = () => (
  <div style={{ ...cardBase, padding: 24, background: "#FFF9F5" }}>
    <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 18 }}>
      <span style={{ width: 38, height: 38, borderRadius: 10, background: "#FFF1E8", color: "#F4510B", display: "grid", placeItems: "center" }}>
        <LuUsers size={20} />
      </span>
      <div>
        <div style={{ fontSize: 14, fontWeight: 800, color: "#172033" }}>4-Tier Role Architecture</div>
        <div style={{ fontSize: 12, color: "#64748B" }}>Built for Multi-Tenant SaaS Security</div>
      </div>
    </div>
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
      {[
        { role: "SuperAdmin", desc: "Platform tenants & plan governance" },
        { role: "CompanyAdmin", desc: "Company branding, HR limits & budgets" },
        { role: "HR Admin", desc: "Attendance, payroll, hiring & leaves" },
        { role: "Employee", desc: "Punch-in/out, WFH, tasks & onboarding" }
      ].map((r) => (
        <div key={r.role} style={{ background: "#FFFFFF", border: "1px solid #EAE5E0", borderRadius: 12, padding: 14 }}>
          <div style={{ fontSize: 13, fontWeight: 800, color: "#F4510B" }}>{r.role}</div>
          <div style={{ fontSize: 12, color: "#64748B", marginTop: 4 }}>{r.desc}</div>
        </div>
      ))}
    </div>
  </div>
);

/**
 * 8. Support / Careers / Partner / Docs Dedicated Visuals
 */
export const SupportVisual = () => (
  <div style={{ ...cardBase, padding: 24, background: "#FFFFFF" }}>
    <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 14 }}>
      <span style={{ width: 38, height: 38, borderRadius: 10, background: "#FFF1E8", color: "#F4510B", display: "grid", placeItems: "center" }}>
        <LuHeadphones size={20} />
      </span>
      <div>
        <div style={{ fontSize: 14, fontWeight: 800, color: "#172033" }}>Ticket Lifecycle Tracking</div>
        <div style={{ fontSize: 12, color: "#64748B" }}>Direct Ticket Reference & Email Routing</div>
      </div>
    </div>
    <div style={{ display: "flex", justifyContent: "space-between", padding: 14, borderRadius: 12, background: "#FFF9F5", border: "1px solid #EAE5E0" }}>
      {["Open", "In Progress", "Resolved", "Closed"].map((st) => (
        <span key={st} style={{ fontSize: 12, fontWeight: 700, color: st === "Resolved" ? "#059669" : "#172033" }}>
          <LuCheck size={12} style={{ verticalAlign: "middle", marginRight: 4, color: "#F4510B" }} />
          {st}
        </span>
      ))}
    </div>
  </div>
);

export const DocsVisual = () => (
  <div style={{ ...cardBase, padding: 22, background: "#FFF9F5" }}>
    <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 12 }}>
      <span style={{ width: 36, height: 36, borderRadius: 10, background: "#FFF1E8", color: "#F4510B", display: "grid", placeItems: "center" }}>
        <LuBookOpen size={18} />
      </span>
      <div style={{ fontSize: 14, fontWeight: 800, color: "#172033" }}>SmartHrms System Guides</div>
    </div>
    <div style={{ background: "#FFFFFF", border: "1px solid #EAE5E0", borderRadius: 10, padding: 14, fontSize: 12.5, color: "#64748B" }}>
      Step-by-step operational documentation covering enrollment, timezone-aware attendance, payroll computation, and API connectors.
    </div>
  </div>
);

export const CareersVisual = () => (
  <div style={{ ...cardBase, padding: 24, background: "#FFFFFF" }}>
    <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 14 }}>
      <span style={{ width: 38, height: 38, borderRadius: 10, background: "#FFF1E8", color: "#F4510B", display: "grid", placeItems: "center" }}>
        <LuBriefcase size={20} />
      </span>
      <div>
        <div style={{ fontSize: 14, fontWeight: 800, color: "#172033" }}>Live Hiring & Track ID Portal</div>
        <div style={{ fontSize: 12, color: "#64748B" }}>Apply directly & track stage updates in real time</div>
      </div>
    </div>
    <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
      {["Applied", "Screened", "Interview", "Offered", "Hired"].map((stage, i) => (
        <span
          key={stage}
          style={{
            fontSize: 11.5,
            fontWeight: 700,
            padding: "5px 10px",
            borderRadius: 999,
            background: i === 2 ? "#F4510B" : "#FFF1E8",
            color: i === 2 ? "#FFFFFF" : "#9A3412"
          }}
        >
          {stage}
        </span>
      ))}
    </div>
  </div>
);

export const PartnerVisual = () => (
  <div style={{ ...cardBase, padding: 24, background: "#FFF9F5" }}>
    <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 14 }}>
      <span style={{ width: 38, height: 38, borderRadius: 10, background: "#FFF1E8", color: "#F4510B", display: "grid", placeItems: "center" }}>
        <LuHandshake size={20} />
      </span>
      <div>
        <div style={{ fontSize: 14, fontWeight: 800, color: "#172033" }}>Organization Onboarding Flow</div>
        <div style={{ fontSize: 12, color: "#64748B" }}>Verified Inquiry -> Workspace Provisioning</div>
      </div>
    </div>
    <div style={{ display: "grid", gap: 8 }}>
      {[
        { icon: LuClock, text: "Submit organization inquiry with office hours & location" },
        { icon: LuShieldCheck, text: "SuperAdmin approval creates isolated CompanyAdmin tenant" },
        { icon: LuUsers, text: "Configure HR admins and invite staff immediately" }
      ].map((step) => {
        const Icon = step.icon;
        return (
          <div key={step.text} style={{ display: "flex", alignItems: "center", gap: 10, background: "#FFFFFF", border: "1px solid #EAE5E0", borderRadius: 10, padding: "10px 12px", fontSize: 12.5, color: "#172033", fontWeight: 600 }}>
            <Icon size={16} color="#F4510B" style={{ flexShrink: 0 }} />
            <span>{step.text}</span>
          </div>
        );
      })}
    </div>
  </div>
);
