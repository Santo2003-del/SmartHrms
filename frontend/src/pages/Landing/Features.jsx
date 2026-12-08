import React from "react";
import { Link } from "react-router-dom";
import {
  LuArrowRight,
  LuCalendar,
  LuClipboardCheck,
  LuClock,
  LuFileSpreadsheet,
  LuLayers,
  LuLock,
  LuMapPin,
  LuScanFace,
  LuShieldCheck,
  LuSmartphone,
  LuUsers
} from "react-icons/lu";
import SeoHead from "../../components/Common/SeoHead";
import Reveal from "../../components/Common/MotionReveal";
import Soft3DIcon from "../../components/Common/Soft3DIcon";
import {
  AnalyticsVisual,
  BiometricVisual,
  EmployeeSelfServiceVisual,
  FaceRecognitionVisual,
  GeofenceVisual,
  PayrollVisual
} from "../../components/Landing/VisualShowcase";

const LIFECYCLE_MODULES = [
  { icon: LuCalendar, title: "Leave Management", desc: "Employees request Paid, Unpaid, Sick, Casual, or WFH leaves; HRs approve or reject with notes." },
  { icon: LuUsers, title: "Recruitment & ATS", desc: "Publish open roles to /careers, track applicants by Track ID, and coordinate interview schedules." },
  { icon: LuClipboardCheck, title: "Onboarding & Tasks", desc: "Assign structured onboarding checklists and task deliverables with file attachment downloads." },
  { icon: LuLock, title: "Tenant Security", desc: "Strict companyId database isolation, JWT session invalidation, and rate-limited authentication." },
  { icon: LuLayers, title: "AI & MCP Connectors", desc: "OAuth 2.1 + PKCE remote MCP bridge enabling read-only HR & CompanyAdmin overviews in Gemini." },
  { icon: LuClock, title: "Timezone & Shift Rules", desc: "Per-organization IANA timezones, break timers, half-day thresholds, and holiday calendars." }
];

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
          <div className="sh-hero-enter">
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
          <div className="sh-hero-enter" style={{ animationDelay: "90ms" }}>
            <AnalyticsVisual />
          </div>
        </div>
      </section>

      <section className="sh-section">
        <div className="sh-container sh-feat-split" style={{ gap: 52 }}>
          <Reveal>
            <BiometricVisual />
          </Reveal>
          <Reveal delay={70}>
            <div>
              <h2 className="sh-h2">Biometric Attendance &amp; Check-In Integrity</h2>
              <p className="sh-lead" style={{ margin: "14px 0 18px" }}>
                Streamline entrance and browser check-ins with tamper-resistant timestamps, automatic break calculations, and shift compliance.
              </p>
              <div className="sh-mini-list">
                <div><LuScanFace size={18} color="#F4510B" /> <span>Real-time Euclidean descriptor distance checks (`0.60` threshold)</span></div>
                <div><LuClock size={18} color="#F4510B" /> <span>Morning work plans, break timers, and evening daily work reports</span></div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="sh-section-alt">
        <div className="sh-container sh-feat-split" style={{ gap: 52 }}>
          <Reveal>
            <div>
              <h2 className="sh-h2">Contactless Webcam Face Recognition</h2>
              <p className="sh-lead" style={{ margin: "14px 0 18px" }}>
                Employees enroll during onboarding using compact 512-byte descriptor vectors and verify both shift start and end directly from any modern browser.
              </p>
              <div className="sh-mini-list">
                <div><LuShieldCheck size={18} color="#F4510B" /> <span>Enforced consistently on punch-in and punch-out when policy enables face verification</span></div>
                <div><LuUsers size={18} color="#F4510B" /> <span>Magic-byte verified photo uploads without database image bloat</span></div>
              </div>
            </div>
          </Reveal>
          <Reveal delay={70}>
            <FaceRecognitionVisual />
          </Reveal>
        </div>
      </section>

      <section className="sh-section">
        <div className="sh-container sh-feat-split" style={{ gap: 52 }}>
          <Reveal>
            <GeofenceVisual />
          </Reveal>
          <Reveal delay={70}>
            <div>
              <h2 className="sh-h2">Attendance, Geofencing &amp; Hybrid Policies</h2>
              <p className="sh-lead" style={{ margin: "14px 0 18px" }}>
                Configure attendance rules per organization including IANA timezones, office timings, allowed verification modes, and half-day/full-day work thresholds.
              </p>
              <div className="sh-mini-list">
                <div><LuMapPin size={18} color="#F4510B" /> <span>Supports office, manual HR correction, QR, Wi-Fi, IP &amp; WFH workflows</span></div>
                <div><LuShieldCheck size={18} color="#F4510B" /> <span>Role-scoped editing protects company schedules and historical audit logs</span></div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="sh-section-alt">
        <div className="sh-container sh-feat-split" style={{ gap: 52 }}>
          <Reveal>
            <div>
              <h2 className="sh-h2">Payroll Automation &amp; Expenditure</h2>
              <p className="sh-lead" style={{ margin: "14px 0 18px" }}>
                Connect attendance records directly to salary runs and custom expense ledgers, exporting formatted PDF payslips with company logos and signatures.
              </p>
              <div className="sh-mini-list">
                <div><LuFileSpreadsheet size={18} color="#F4510B" /> <span>PF, PT &amp; TDS configuration controls built into company settings</span></div>
                <div><LuCalendar size={18} color="#F4510B" /> <span>Leave balances automatically reflect across monthly salary calculation</span></div>
              </div>
            </div>
          </Reveal>
          <Reveal delay={70}>
            <PayrollVisual />
          </Reveal>
        </div>
      </section>

      <section className="sh-section">
        <div className="sh-container sh-feat-split" style={{ gap: 52 }}>
          <Reveal>
            <EmployeeSelfServiceVisual />
          </Reveal>
          <Reveal delay={70}>
            <div>
              <h2 className="sh-h2">Employee Self-Service Portal</h2>
              <p className="sh-lead" style={{ margin: "14px 0 18px" }}>
                Give employees one intuitive workspace to clock in, log breaks, apply for leaves or WFH, complete onboarding steps, and track assigned tasks.
              </p>
              <div className="sh-mini-list">
                <div><LuSmartphone size={18} color="#F4510B" /> <span>Fully responsive across mobile phones, tablets, and desktops</span></div>
                <div><LuClipboardCheck size={18} color="#F4510B" /> <span>Real-time leave status updates and task file uploads</span></div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="sh-section-alt">
        <div className="sh-container">
          <Reveal>
            <div style={{ textAlign: "center", maxWidth: 640, margin: "0 auto 40px" }}>
              <span className="sh-eyebrow">Modular Suite</span>
              <h2 className="sh-h2" style={{ marginTop: 12 }}>Complete Employee Lifecycle Modules</h2>
            </div>
          </Reveal>
          <div className="sh-three-col">
            {LIFECYCLE_MODULES.map((item, idx) => (
              <Reveal key={item.title} delay={(idx % 3) * 60}>
                <div className="sh-card" style={{ padding: 26, height: "100%" }}>
                  <Soft3DIcon icon={item.icon} size={21} boxSize={50} />
                  <h3 className="sh-h3" style={{ marginTop: 14 }}>{item.title}</h3>
                  <p style={{ margin: "8px 0 0", color: "#64748B", fontSize: "0.93rem" }}>{item.desc}</p>
                </div>
              </Reveal>
            ))}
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
          gap: 20px;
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
