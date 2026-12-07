import React from "react";
import { Link } from "react-router-dom";
import {
  LuArrowRight,
  LuCalendar,
  LuClipboardCheck,
  LuClock,
  LuFileSpreadsheet,
  LuMapPin,
  LuScanFace,
  LuShieldCheck,
  LuUsers
} from "react-icons/lu";
import SeoHead from "../../components/Common/SeoHead";
import {
  AnalyticsVisual,
  BiometricVisual,
  GeofenceVisual,
  PayrollVisual
} from "../../components/Landing/VisualShowcase";

const Features = () => {
  return (
    <div style={{ background: "#FFFFFF" }}>
      <SeoHead
        title="Platform Features"
        description="Explore SmartHrms capabilities: biometric facial attendance, flexible work policies, automated payroll & PDF slips, leave approvals, recruitment, and onboarding."
        path="/features"
      />

      <section className="sh-section-alt">
        <div className="sh-container sh-feat-split">
          <div>
            <span className="sh-eyebrow">Platform Capabilities</span>
            <h1 className="sh-h1" style={{ marginTop: 14 }}>
              Powerful Features For <span className="sh-accent">Every HR Need</span>
            </h1>
            <p className="sh-lead" style={{ margin: "18px 0 28px" }}>
              Designed for accuracy across employee self-service, attendance verification, leave tracking, hiring pipelines, and monthly payroll calculations.
            </p>
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
              <Link to="/partner-with-us" className="sh-btn-primary">
                Request a Demo <LuArrowRight size={16} />
              </Link>
              <Link to="/pricing" className="sh-btn-secondary">
                Compare Plans
              </Link>
            </div>
          </div>
          <div>
            <AnalyticsVisual />
          </div>
        </div>
      </section>

      <section className="sh-section">
        <div className="sh-container sh-feat-split" style={{ gap: 52 }}>
          <BiometricVisual />
          <div>
            <h2 className="sh-h2">Biometric Facial Verification</h2>
            <p className="sh-lead" style={{ margin: "14px 0 18px" }}>
              Verify employee presence via webcam 128-D descriptors during enrollment and daily attendance events — preventing buddy punching cleanly.
            </p>
            <div className="sh-mini-list">
              <div><LuScanFace size={18} color="#F4510B" /> <span>Real-time Euclidean descriptor distance checks (`0.60` threshold)</span></div>
              <div><LuClock size={18} color="#F4510B" /> <span>Morning work plans, break timers, and evening daily work reports</span></div>
            </div>
          </div>
        </div>
      </section>

      <section className="sh-section-alt">
        <div className="sh-container sh-feat-split" style={{ gap: 52 }}>
          <div>
            <h2 className="sh-h2">Attendance, Shifts & Hybrid Policies</h2>
            <p className="sh-lead" style={{ margin: "14px 0 18px" }}>
              Configure attendance rules per organization including IANA timezones, office timings, allowed verification modes, and half-day/full-day work thresholds.
            </p>
            <div className="sh-mini-list">
              <div><LuMapPin size={18} color="#F4510B" /> <span>Supports office, manual HR correction, QR, Wi-Fi, IP & WFH workflows</span></div>
              <div><LuShieldCheck size={18} color="#F4510B" /> <span>Role-scoped editing protects company schedules and historical audit logs</span></div>
            </div>
          </div>
          <GeofenceVisual />
        </div>
      </section>

      <section className="sh-section">
        <div className="sh-container sh-feat-split" style={{ gap: 52 }}>
          <PayrollVisual />
          <div>
            <h2 className="sh-h2">Payroll Automation & Expenditure</h2>
            <p className="sh-lead" style={{ margin: "14px 0 18px" }}>
              Connect attendance records directly to salary runs and custom expense ledgers, exporting formatted PDF payslips with company logos and signatures.
            </p>
            <div className="sh-mini-list">
              <div><LuFileSpreadsheet size={18} color="#F4510B" /> <span>PF, PT & TDS configuration controls built into company settings</span></div>
              <div><LuCalendar size={18} color="#F4510B" /> <span>Leave balances automatically reflect across monthly salary calculation</span></div>
            </div>
          </div>
        </div>
      </section>

      <section className="sh-section-alt">
        <div className="sh-container">
          <div style={{ textAlign: "center", maxWidth: 640, margin: "0 auto 40px" }}>
            <h2 className="sh-h2">Complete Employee Lifecycle Modules</h2>
          </div>
          <div className="sh-three-col">
            {[
              { icon: LuCalendar, title: "Leave Management", desc: "Employees request Paid, Unpaid, Sick, Casual, or WFH leaves; HRs approve or reject with notes." },
              { icon: LuUsers, title: "Recruitment & ATS", desc: "Publish open roles to /careers, track applicants by Track ID, and coordinate interview schedules." },
              { icon: LuClipboardCheck, title: "Onboarding & Tasks", desc: "Assign structured onboarding checklists and task deliverables with file attachment downloads." }
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="sh-card" style={{ padding: 26 }}>
                  <span style={{ width: 42, height: 42, borderRadius: 10, background: "#FFF1E8", display: "grid", placeItems: "center" }}>
                    <Icon size={20} color="#F4510B" />
                  </span>
                  <h3 className="sh-h3" style={{ marginTop: 14 }}>{item.title}</h3>
                  <p style={{ margin: "8px 0 0", color: "#64748B", fontSize: "0.93rem" }}>{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <style>{`
        .sh-feat-split {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 44px;
          align-items: center;
        }
        .sh-mini-list {
          display: grid;
          gap: 12px;
        }
        .sh-mini-list > div {
          display: flex;
          align-items: flex-start;
          gap: 10px;
          font-size: 0.94rem;
          color: #334155;
          font-weight: 500;
        }
        .sh-three-col {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 22px;
        }
        @media (max-width: 900px) {
          .sh-feat-split,
          .sh-three-col {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );
};

export default Features;
