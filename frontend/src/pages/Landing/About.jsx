import React from "react";
import { Link } from "react-router-dom";
import { LuArrowRight, LuEye, LuLayers, LuLock, LuMail, LuMapPin, LuMessageCircle, LuPhone, LuRocket, LuShieldCheck, LuUsers } from "react-icons/lu";
import SeoHead from "../../components/Common/SeoHead";
import Reveal from "../../components/Common/MotionReveal";
import Soft3DIcon from "../../components/Common/Soft3DIcon";
import { AboutVisual } from "../../components/Landing/VisualShowcase";

const About = () => {
  return (
    <div style={{ background: "#FFFFFF" }}>
      <SeoHead
        title="About SmartHrms"
        description="Learn about SmartHrms — our mission, multi-tenant architecture, biometric attendance focus, and enterprise design philosophy."
        path="/about"
      />

      <section className="sh-section-alt">
        <div className="sh-container sh-about-split">
          <div>
            <span className="sh-eyebrow">About SmartHrms</span>
            <h1 className="sh-h1" style={{ marginTop: 14 }}>
              Building Better <span className="sh-accent">Workplaces</span>
            </h1>
            <p className="sh-lead" style={{ margin: "18px 0 26px" }}>
              SmartHrms is a multi-tenant HRMS platform built to connect attendance verification, leave workflows, onboarding, hiring, and payroll automation in one transparent system.
            </p>
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
              <Link to="/partner-with-us" className="sh-btn-primary">
                Partner With Us <LuArrowRight size={16} />
              </Link>
              <Link to="/features" className="sh-btn-secondary">
                Explore Platform
              </Link>
            </div>
          </div>
          <AboutVisual />
        </div>
      </section>

      <section className="sh-section">
        <div className="sh-container">
          <div className="sh-about-grid">
            {[
              {
                icon: LuRocket,
                title: "Our Mission",
                desc: "Simplify everyday people operations so HR teams and employees spend less time chasing spreadsheets and more time doing meaningful work."
              },
              {
                icon: LuEye,
                title: "Our Vision",
                desc: "Give organizations of every size enterprise-grade attendance integrity, payroll clarity, and isolated workspace security without bloat."
              },
              {
                icon: LuShieldCheck,
                title: "Product Philosophy",
                desc: "Strict company-level data separation, intuitive self-service portals, and practical automation grounded in real operational rules."
              }
            ].map((card, idx) => (
              <Reveal key={card.title} delay={idx * 60}>
                <div className="sh-card" style={{ padding: 28, height: "100%" }}>
                  <Soft3DIcon icon={card.icon} size={21} boxSize={50} />
                  <h2 className="sh-h3" style={{ marginTop: 16 }}>{card.title}</h2>
                  <p style={{ margin: "8px 0 0", color: "#64748B", fontSize: "0.94rem" }}>{card.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <div style={{ marginTop: 64 }}>
            <div style={{ textAlign: "center", maxWidth: 640, margin: "0 auto 36px" }}>
              <h2 className="sh-h2">Why Organizations Choose SmartHrms</h2>
            </div>
            <div className="sh-about-values">
              {[
                { icon: LuUsers, title: "Clear Role Separation", text: "Dedicated views for SuperAdmin, Company Owner, HR Admin, and Employees." },
                { icon: LuLock, title: "Tenant Data Isolation", text: "Company-scoped database queries keep each tenant workspace independent." },
                { icon: LuLayers, title: "Unified Modules", text: "Attendance, leaves, recruitment, onboarding, tasks, and salary slips in one app." }
              ].map((val) => {
                const Icon = val.icon;
                return (
                  <div key={val.title} className="sh-card" style={{ padding: 22, background: "#FFF9F5" }}>
                    <Icon size={20} color="#F4510B" />
                    <h3 className="sh-h3" style={{ marginTop: 10, fontSize: "1.05rem" }}>{val.title}</h3>
                    <p style={{ margin: "6px 0 0", color: "#64748B", fontSize: "0.9rem" }}>{val.text}</p>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="sh-card" style={{ marginTop: 48, padding: 28, background: "#FFF9F5" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 24, flexWrap: "wrap" }}>
              <div style={{ maxWidth: 460 }}>
                <span className="sh-eyebrow">Office &amp; Direct Contact</span>
                <h2 className="sh-h3" style={{ marginTop: 12, fontSize: "1.35rem" }}>Reach Our Team In Pune</h2>
                <p style={{ margin: "8px 0 0", color: "#64748B", fontSize: "0.93rem" }}>
                  Connect directly for implementation walkthroughs, subscription onboarding, or enterprise inquiries.
                </p>
              </div>
              <div className="sh-about-contact-grid">
                <div style={{ display: "flex", gap: 10, alignItems: "flex-start" }}>
                  <LuMail size={18} color="#F4510B" style={{ marginTop: 3, flexShrink: 0 }} />
                  <div>
                    <div style={{ fontSize: 12, fontWeight: 700, color: "#64748B" }}>Email</div>
                    <a href="mailto:aexozoneservices@gmail.com" style={{ fontWeight: 700, color: "#172033", textDecoration: "none" }}>
                      aexozoneservices@gmail.com
                    </a>
                  </div>
                </div>
                <div style={{ display: "flex", gap: 10, alignItems: "flex-start" }}>
                  <LuPhone size={18} color="#F4510B" style={{ marginTop: 3, flexShrink: 0 }} />
                  <div>
                    <div style={{ fontSize: 12, fontWeight: 700, color: "#64748B" }}>Phone</div>
                    <div style={{ fontWeight: 700, color: "#172033" }}>+91 8999427831 / +91 7030727201</div>
                  </div>
                </div>
                <div style={{ display: "flex", gap: 10, alignItems: "flex-start" }}>
                  <LuMapPin size={18} color="#F4510B" style={{ marginTop: 3, flexShrink: 0 }} />
                  <div>
                    <div style={{ fontSize: 12, fontWeight: 700, color: "#64748B" }}>Location</div>
                    <div style={{ fontWeight: 700, color: "#172033" }}>Kiwalegaon, Pune, India</div>
                  </div>
                </div>
                <div style={{ display: "flex", gap: 10, alignItems: "flex-start" }}>
                  <LuMessageCircle size={18} color="#059669" style={{ marginTop: 3, flexShrink: 0 }} />
                  <div>
                    <div style={{ fontSize: 12, fontWeight: 700, color: "#64748B" }}>Instant Support</div>
                    <a href="https://wa.me/918999427831" target="_blank" rel="noopener noreferrer" style={{ fontWeight: 700, color: "#059669", textDecoration: "none" }}>
                      WhatsApp Chat
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <style>{`
        .sh-about-split {
          display: grid;
          grid-template-columns: 1.05fr 1fr;
          gap: 44px;
          align-items: center;
        }
        .sh-about-grid,
        .sh-about-values {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 22px;
        }
        .sh-about-contact-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 18px 28px;
          flex: 1;
          min-width: 280px;
        }
        @media (max-width: 900px) {
          .sh-about-split,
          .sh-about-grid,
          .sh-about-values,
          .sh-about-contact-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );
};

export default About;
