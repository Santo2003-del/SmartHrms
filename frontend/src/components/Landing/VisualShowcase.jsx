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
  LuBriefcase,
  LuHandshake
} from "react-icons/lu";
import ASSET_MANIFEST from "../../config/assetManifest";

const cardBase = {
  background: "#FFFFFF",
  border: "1px solid #EAE5E0",
  borderRadius: 18,
  boxShadow: "0 12px 32px -14px rgba(23, 32, 51, 0.08)"
};

const FocalMedia = ({ asset, priority = false }) => (
  <div style={{ aspectRatio: asset.aspectRatio, width: "100%", overflow: "hidden", background: "#FFF9F5" }}>
    <img
      src={asset.src}
      alt={asset.alt}
      width={asset.width}
      height={asset.height}
      loading={priority ? "eager" : "lazy"}
      className="sh-focal-img"
      style={{
        "--focal-desktop": asset.objectPosition,
        "--focal-mobile": asset.mobileObjectPosition
      }}
    />
  </div>
);

/**
 * 1. Hero Enterprise Editorial Photo + Unobstructed Operations Bar
 */
export const HeroShowcase = () => (
  <div style={{ position: "relative", padding: "8px 0" }}>
    <div
      style={{
        ...cardBase,
        overflow: "hidden",
        position: "relative",
        background: "#FFFFFF"
      }}
    >
      <FocalMedia asset={ASSET_MANIFEST.homeHero} priority />

      <div
        style={{
          borderTop: "1px solid #EAE5E0",
          background: "#FFFFFF",
          padding: "16px 20px"
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 10,
            marginBottom: 12,
            flexWrap: "wrap"
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <span style={{ width: 9, height: 9, borderRadius: "50%", background: "#F4510B" }} />
            <span style={{ fontSize: 12.5, fontWeight: 800, color: "#172033" }}>
              SmartHrms Operations Console
            </span>
          </div>
          <span
            style={{
              fontSize: 11,
              fontWeight: 700,
              color: "#059669",
              background: "#ECFDF5",
              padding: "3px 10px",
              borderRadius: 999
            }}
          >
            Multi-Tenant Ready
          </span>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: 10 }}>
          {[
            { label: "Verification", value: "128-D Face", color: "#F4510B" },
            { label: "Payroll Run", value: "Auto PF & TDS", color: "#059669" },
            { label: "Isolation", value: "Per-Company", color: "#172033" }
          ].map((kpi) => (
            <div
              key={kpi.label}
              style={{
                background: "#FFF9F5",
                border: "1px solid #EAE5E0",
                borderRadius: 10,
                padding: "9px 10px"
              }}
            >
              <div style={{ fontSize: 10.5, fontWeight: 600, color: "#64748B" }}>{kpi.label}</div>
              <div style={{ fontSize: 12.5, fontWeight: 800, color: kpi.color, marginTop: 2 }}>{kpi.value}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  </div>
);

/**
 * 2. Rollout Workflow Editorial Collaboration Visual (Home Page Section)
 */
export const TeamWorkflowVisual = () => (
  <div style={{ ...cardBase, overflow: "hidden" }}>
    <FocalMedia asset={ASSET_MANIFEST.teamWorkflow} />
    <div
      style={{
        padding: "14px 20px",
        borderTop: "1px solid #EAE5E0",
        background: "#FFFFFF",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 10,
        flexWrap: "wrap"
      }}
    >
      <div style={{ display: "inline-flex", alignItems: "center", gap: 8, fontSize: 13, fontWeight: 800, color: "#172033" }}>
        <LuUsers size={16} color="#F4510B" /> Structured HR &amp; Payroll Rollout
      </div>
      <span style={{ fontSize: 11.5, fontWeight: 700, color: "#059669" }}>Admin · HR · Staff Ready</span>
    </div>
  </div>
);

/**
 * 3. Biometric Terminal / Office Entrance Check-In Showcase
 */
export const BiometricVisual = () => (
  <div style={{ ...cardBase, overflow: "hidden" }}>
    <FocalMedia asset={ASSET_MANIFEST.biometricTerminal} />
    <div
      style={{
        padding: "16px 20px",
        borderTop: "1px solid #EAE5E0",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 12,
        flexWrap: "wrap"
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <span
          style={{
            width: 34,
            height: 34,
            borderRadius: 10,
            background: "#FFF1E8",
            color: "#F4510B",
            display: "grid",
            placeItems: "center"
          }}
        >
          <LuScanFace size={18} />
        </span>
        <div>
          <div style={{ fontSize: 13.5, fontWeight: 800, color: "#172033" }}>Biometric Verification</div>
          <div style={{ fontSize: 12, color: "#64748B" }}>Enforced on punch-in &amp; punch-out policies</div>
        </div>
      </div>
      <span
        style={{
          fontSize: 11.5,
          fontWeight: 700,
          color: "#059669",
          background: "#ECFDF5",
          padding: "4px 10px",
          borderRadius: 999
        }}
      >
        0.60 Threshold
      </span>
    </div>
  </div>
);

/**
 * 4. Webcam Contactless Face Verification Photo Visual (Features Page)
 */
export const FaceRecognitionVisual = () => (
  <div style={{ ...cardBase, overflow: "hidden" }}>
    <FocalMedia asset={ASSET_MANIFEST.faceVerification} />
    <div
      style={{
        padding: "14px 20px",
        background: "#FFF9F5",
        borderTop: "1px solid #EAE5E0",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 10,
        flexWrap: "wrap"
      }}
    >
      <span style={{ fontSize: 13, fontWeight: 700, color: "#172033" }}>Browser Webcam 128-D Descriptor Match</span>
      <span style={{ fontSize: 11.5, fontWeight: 700, color: "#F4510B" }}>Anti-Spoof Safe</span>
    </div>
  </div>
);

/**
 * 5. GPS Geofencing & Hybrid Policy Visual
 */
export const GeofenceVisual = () => (
  <div style={{ ...cardBase, overflow: "hidden" }}>
    <FocalMedia asset={ASSET_MANIFEST.geofenceCheckin} />
    <div
      style={{
        padding: "16px 20px",
        borderTop: "1px solid #EAE5E0",
        display: "flex",
        gap: 8,
        flexWrap: "wrap",
        alignItems: "center",
        justifyContent: "space-between"
      }}
    >
      <div style={{ display: "inline-flex", alignItems: "center", gap: 8, fontSize: 13, fontWeight: 700, color: "#172033" }}>
        <LuMapPin size={16} color="#F4510B" /> Attendance Policy Engine
      </div>
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
        {["GPS + Face", "Face Only", "WFH", "Manual HR"].map((mode, idx) => (
          <span
            key={mode}
            style={{
              fontSize: 11,
              fontWeight: 700,
              padding: "3px 9px",
              borderRadius: 999,
              background: idx === 0 ? "#FFF1E8" : "#FFF9F5",
              color: idx === 0 ? "#F4510B" : "#475569",
              border: "1px solid #EAE5E0"
            }}
          >
            {mode}
          </span>
        ))}
      </div>
    </div>
  </div>
);

/**
 * 6. Payroll Automation Photography + Branded Payslip Strip
 */
export const PayrollVisual = () => (
  <div style={{ ...cardBase, overflow: "hidden" }}>
    <FocalMedia asset={ASSET_MANIFEST.payrollDesk} />
    <div style={{ padding: "16px 20px", borderTop: "1px solid #EAE5E0", background: "#FFFFFF" }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10, marginBottom: 10 }}>
        <div style={{ display: "inline-flex", alignItems: "center", gap: 8, fontSize: 13.5, fontWeight: 800, color: "#172033" }}>
          <LuFileSpreadsheet size={17} color="#F4510B" /> Attendance-Linked Payroll &amp; PDF Slips
        </div>
        <span style={{ fontSize: 11.5, fontWeight: 700, color: "#059669" }}>PF · PT · TDS</span>
      </div>
      <div style={{ display: "flex", gap: 14, flexWrap: "wrap", fontSize: 12, color: "#64748B", fontWeight: 600 }}>
        <span>Present &amp; Leave Sync</span>
        <span>•</span>
        <span>CIN / GSTIN Branding</span>
        <span>•</span>
        <span>Authorized Signatory Export</span>
      </div>
    </div>
  </div>
);

/**
 * 7. Employee Self-Service Mobile Experience Visual
 */
export const EmployeeSelfServiceVisual = () => (
  <div style={{ ...cardBase, overflow: "hidden" }}>
    <FocalMedia asset={ASSET_MANIFEST.employeeSelfService} />
    <div
      style={{
        padding: "14px 20px",
        borderTop: "1px solid #EAE5E0",
        background: "#FFF9F5",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        flexWrap: "wrap",
        gap: 8
      }}
    >
      <span style={{ fontSize: 13, fontWeight: 800, color: "#172033" }}>Self-Service Employee Workspace</span>
      <span style={{ fontSize: 11.5, fontWeight: 700, color: "#F4510B" }}>Punch-In · Leaves · WFH · Onboarding</span>
    </div>
  </div>
);

/**
 * 8. HR Analytics Photography Visual
 */
export const AnalyticsVisual = () => (
  <div style={{ ...cardBase, overflow: "hidden" }}>
    <FocalMedia asset={ASSET_MANIFEST.workforceInsights} />
    <div
      style={{
        padding: "14px 20px",
        borderTop: "1px solid #EAE5E0",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 10,
        flexWrap: "wrap"
      }}
    >
      <div style={{ display: "inline-flex", alignItems: "center", gap: 8, fontSize: 13, fontWeight: 800, color: "#172033" }}>
        <LuTrendingUp size={16} color="#F4510B" /> Database-Aggregated Insights
      </div>
      <span style={{ fontSize: 11.5, fontWeight: 700, color: "#64748B" }}>Salary + Expense Ledgers</span>
    </div>
  </div>
);

/**
 * 9. Services Implementation Photography Visual
 */
export const ServicesVisual = () => (
  <div style={{ ...cardBase, overflow: "hidden" }}>
    <FocalMedia asset={ASSET_MANIFEST.implementationWorkshop} priority />
    <div
      style={{
        padding: "16px 20px",
        borderTop: "1px solid #EAE5E0",
        background: "#FFFFFF",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        flexWrap: "wrap",
        gap: 10
      }}
    >
      <div style={{ display: "inline-flex", alignItems: "center", gap: 8, fontSize: 13.5, fontWeight: 800, color: "#172033" }}>
        <LuLayers size={16} color="#F4510B" /> Guided 4-Step Tenant Onboarding
      </div>
      <span style={{ fontSize: 11.5, fontWeight: 700, color: "#059669" }}>Zero Deployment Friction</span>
    </div>
  </div>
);

/**
 * 10. About Corporate Team Photography Visual
 */
export const AboutVisual = () => (
  <div style={{ ...cardBase, overflow: "hidden" }}>
    <FocalMedia asset={ASSET_MANIFEST.aboutCollaboration} priority />
    <div
      style={{
        padding: "16px 20px",
        borderTop: "1px solid #EAE5E0",
        background: "#FFF9F5",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        flexWrap: "wrap",
        gap: 8
      }}
    >
      <div style={{ display: "inline-flex", alignItems: "center", gap: 8, fontSize: 13.5, fontWeight: 800, color: "#172033" }}>
        <LuUsers size={16} color="#F4510B" /> 4-Tier Multi-Tenant Role Architecture
      </div>
      <span style={{ fontSize: 11.5, fontWeight: 700, color: "#F4510B" }}>SuperAdmin · Owner · HR · Staff</span>
    </div>
  </div>
);

/**
 * 11. Documentation Tactile 3D Still-Life Visual
 */
export const DocsVisual = () => (
  <div style={{ ...cardBase, overflow: "hidden", background: "#FFF9F5" }}>
    <FocalMedia asset={ASSET_MANIFEST.documentationStillLife} priority />
  </div>
);

/**
 * 12. Careers Workplace Culture Visual
 */
export const CareersVisual = () => (
  <div style={{ ...cardBase, overflow: "hidden" }}>
    <FocalMedia asset={ASSET_MANIFEST.careersMentoring} priority />
    <div
      style={{
        padding: "14px 18px",
        borderTop: "1px solid #EAE5E0",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 8,
        flexWrap: "wrap"
      }}
    >
      <span style={{ display: "inline-flex", alignItems: "center", gap: 8, fontSize: 13, fontWeight: 800, color: "#172033" }}>
        <LuBriefcase size={15} color="#F4510B" /> Live Hiring Pipeline
      </span>
      <span
        style={{
          fontSize: 11.5,
          fontWeight: 700,
          color: "#F4510B",
          background: "#FFF1E8",
          padding: "3px 10px",
          borderRadius: 999
        }}
      >
        Real-Time Track ID
      </span>
    </div>
  </div>
);

/**
 * 13. Partner With Us B2B Discussion Photography Visual
 */
export const PartnerVisual = () => (
  <div style={{ ...cardBase, overflow: "hidden" }}>
    <FocalMedia asset={ASSET_MANIFEST.partnerMeeting} priority />
    <div style={{ padding: "16px 20px", borderTop: "1px solid #EAE5E0", background: "#FFFFFF", display: "grid", gap: 8 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 13.5, fontWeight: 800, color: "#172033" }}>
        <LuHandshake size={16} color="#F4510B" /> Verified Partner Workspace Provisioning
      </div>
      <div style={{ display: "flex", gap: 14, flexWrap: "wrap", fontSize: 12, color: "#64748B", fontWeight: 600 }}>
        <span><LuClock size={12} style={{ verticalAlign: "middle", marginRight: 4, color: "#F4510B" }} />15-Day Free Trial</span>
        <span><LuShieldCheck size={12} style={{ verticalAlign: "middle", marginRight: 4, color: "#059669" }} />Offline Activation</span>
        <span><LuCheck size={12} style={{ verticalAlign: "middle", marginRight: 4, color: "#F4510B" }} />Dedicated Tenant</span>
      </div>
    </div>
  </div>
);
