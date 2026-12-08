import React from "react";
import { Link } from "react-router-dom";
import {
  LuArrowRight,
  LuBookOpen,
  LuDatabase,
  LuFileCheck,
  LuHeadphones,
  LuLayers,
  LuScanFace,
  LuSettings
} from "react-icons/lu";
import SeoHead from "../../components/Common/SeoHead";
import Reveal from "../../components/Common/MotionReveal";
import Soft3DIcon from "../../components/Common/Soft3DIcon";
import { ServicesVisual } from "../../components/Landing/VisualShowcase";

const SERVICES = [
  {
    icon: LuLayers,
    title: "SaaS Implementation",
    desc: "Structured company provisioning, SuperAdmin tenant setup, timezone alignment, and role access verification."
  },
  {
    icon: LuScanFace,
    title: "Biometric & Policy Onboarding",
    desc: "Configure webcam facial recognition, WFH rules, office timings, and shift work-hour policies per branch."
  },
  {
    icon: LuSettings,
    title: "Payroll Configuration",
    desc: "Set salary slip headers, company logos, authorized signatures, PF/PT/TDS defaults, and monthly reporting."
  },
  {
    icon: LuDatabase,
    title: "Data & Employee Onboarding",
    desc: "Set up onboarding templates, departmental rosters, holiday calendars, and guided employee registration."
  },
  {
    icon: LuBookOpen,
    title: "HR & Manager Training",
    desc: "Hands-on walkthroughs for CompanyAdmin owners and HR Admins covering attendance, leaves, and ATS."
  },
  {
    icon: LuHeadphones,
    title: "Ongoing Technical Support",
    desc: "Ticket-based support portal backed by email notifications and tracked resolution workflows."
  }
];

const Services = () => {
  return (
    <div style={{ background: "#FFFFFF" }}>
      <SeoHead
        title="Implementation & HR Services"
        description="End-to-end SmartHrms services covering SaaS setup, biometric onboarding, payroll configuration, team training, and ongoing support."
        path="/services"
      />

      <section className="sh-section-alt">
        <div className="sh-container sh-srv-split">
          <div>
            <span className="sh-eyebrow">Our Services</span>
            <h1 className="sh-h1" style={{ marginTop: 14 }}>
              End-To-End HR Solutions For <span className="sh-accent">Your Business</span>
            </h1>
            <p className="sh-lead" style={{ margin: "18px 0 28px" }}>
              From initial tenant setup and payroll branding to ongoing technical support, our workflow gets your HR team productive without deployment friction.
            </p>
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
              <Link to="/partner-with-us" className="sh-btn-primary">
                Request Rollout <LuArrowRight size={16} />
              </Link>
              <Link to="/contact" className="sh-btn-secondary">
                Talk to Support
              </Link>
            </div>
          </div>
          <ServicesVisual />
        </div>
      </section>

      <section className="sh-section">
        <div className="sh-container">
          <Reveal>
            <div style={{ textAlign: "center", maxWidth: 640, margin: "0 auto 44px" }}>
              <h2 className="sh-h2">What Is Included In Delivery</h2>
            </div>
          </Reveal>
          <div className="sh-srv-grid">
            {SERVICES.map((srv, idx) => (
              <Reveal key={srv.title} delay={(idx % 3) * 55}>
                <div className="sh-card-interactive" style={{ padding: 26, height: "100%" }}>
                  <Soft3DIcon icon={srv.icon} size={21} boxSize={50} />
                  <h3 className="sh-h3" style={{ marginTop: 14 }}>{srv.title}</h3>
                  <p style={{ margin: "8px 0 0", color: "#64748B", fontSize: "0.93rem" }}>{srv.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>

          {/* Implementation Timeline */}
          <Reveal>
            <div style={{ marginTop: 60 }}>
              <div style={{ textAlign: "center", maxWidth: 620, margin: "0 auto 30px" }}>
                <span className="sh-eyebrow">Delivery Timeline</span>
                <h2 className="sh-h2" style={{ marginTop: 12 }}>Structured Go-Live Cadence</h2>
              </div>
              <div className="sh-srv-timeline">
                {[
                  { day: "Day 1", title: "Tenant & Timing Setup", detail: "Organization provisioning, IANA timezone & work shift setup" },
                  { day: "Day 2", title: "Biometric & Leave Policy", detail: "Attendance modes, face verification policy & holiday calendar" },
                  { day: "Day 3", title: "Payroll & Onboarding", detail: "PF/PT/TDS defaults, salary slip header & signatory upload" },
                  { day: "Day 4+", title: "Team Training & Support", detail: "HR walkthroughs, employee enrollment & ticket-backed care" }
                ].map((phase) => (
                  <div key={phase.day} className="sh-card" style={{ padding: 20, background: "#FFF9F5" }}>
                    <span style={{ fontSize: 12, fontWeight: 800, color: "#F4510B", textTransform: "uppercase" }}>{phase.day}</span>
                    <h3 className="sh-h3" style={{ marginTop: 6, fontSize: "1.02rem" }}>{phase.title}</h3>
                    <p style={{ margin: "6px 0 0", color: "#64748B", fontSize: "0.86rem" }}>{phase.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          <div
            className="sh-card"
            style={{
              marginTop: 52,
              padding: "36px 32px",
              background: "#FFF9F5",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              flexWrap: "wrap",
              gap: 20
            }}
          >
            <div>
              <div style={{ display: "inline-flex", alignItems: "center", gap: 8, color: "#F4510B", fontWeight: 700, fontSize: 13 }}>
                <LuFileCheck size={16} /> Ready For Implementation?
              </div>
              <h3 className="sh-h2" style={{ fontSize: "1.5rem", marginTop: 6 }}>Need A Custom Rollout Plan?</h3>
              <p style={{ margin: "6px 0 0", color: "#64748B" }}>
                Submit your organization requirements via our inquiry workflow and schedule your setup.
              </p>
            </div>
            <Link to="/partner-with-us" className="sh-btn-primary">
              Start Inquiry <LuArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      <style>{`
        .sh-srv-split {
          display: grid;
          grid-template-columns: 1.05fr 1fr;
          gap: 44px;
          align-items: center;
        }
        .sh-srv-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 22px;
        }
        .sh-srv-timeline {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 16px;
        }
        @media (max-width: 960px) {
          .sh-srv-split,
          .sh-srv-grid,
          .sh-srv-timeline {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );
};

export default Services;
