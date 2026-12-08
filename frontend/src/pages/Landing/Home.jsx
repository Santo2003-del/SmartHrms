import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  LuArrowRight,
  LuCalendarCheck,
  LuCheck,
  LuChevronDown,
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
import { PRICING_PLANS } from "../../config/pricingData";
import {
  AnalyticsVisual,
  BiometricVisual,
  EmployeeSelfServiceVisual,
  GeofenceVisual,
  HeroShowcase,
  PayrollVisual,
  TeamWorkflowVisual
} from "../../components/Landing/VisualShowcase";

const FAQS = [
  {
    q: "How does multi-tenant company isolation work in SmartHrms?",
    a: "Each organization gets its own CompanyAdmin workspace scoped strictly by companyId across employees, attendance logs, leaves, tasks, recruitment, onboarding, and expenses."
  },
  {
    q: "Can employees mark attendance using facial verification?",
    a: "Yes. Employees register with webcam facial descriptors and verify check-ins via Euclidean 128-D matching, while HR Admins can configure policy options per company."
  },
  {
    q: "Does SmartHrms generate downloadable salary slips?",
    a: "Yes. HR Admins can calculate monthly salaries factoring present days, half-days, unpaid leaves, PF, PT, and TDS settings and export branded PDF salary slips."
  },
  {
    q: "How can our organization get started?",
    a: "Submit an organization inquiry on the Partner With Us page with your preferred plan. Once approved by SuperAdmin, your CompanyAdmin account is provisioned automatically."
  }
];

const CORE_MODULES = [
  {
    icon: LuScanFace,
    title: "Biometric Attendance",
    desc: "Webcam facial verification paired with timestamps, break timers, and daily morning/evening work summaries."
  },
  {
    icon: LuMapPin,
    title: "Flexible Attendance Policies",
    desc: "Support Face Only, Wi-Fi/IP validation, QR codes, manual HR overrides, and WFH approvals per company policy."
  },
  {
    icon: LuFileSpreadsheet,
    title: "Payroll & PDF Slips",
    desc: "Calculate net pay from attendance days and leaves with configurable PF, PT, TDS, and branded signatory PDF slips."
  },
  {
    icon: LuCalendarCheck,
    title: "Leaves & Holiday Calendar",
    desc: "Paid, Unpaid, Sick, Casual, and WFH leave workflows with instant HR approval tracking."
  },
  {
    icon: LuUsers,
    title: "Recruitment & Careers",
    desc: "Public company job board, Track ID application status lookups, interview scheduling, and pipeline stages."
  },
  {
    icon: LuLayers,
    title: "Tasks & Onboarding",
    desc: "Reusable onboarding checklists plus task assignments with secure attachments and status reviews."
  },
  {
    icon: LuLock,
    title: "Multi-Tenant Security",
    desc: "Strict company-scoped queries, JWT auth, rate-limited endpoints, and magic-byte verified file uploads."
  },
  {
    icon: LuShieldCheck,
    title: "Subscription Controls",
    desc: "15-day Free Trial lifecycle, seat limits, offline renewal workflows, and SuperAdmin provisioning."
  }
];

const Home = () => {
  const [openFaq, setOpenFaq] = useState(0);

  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        name: "SmartHrms",
        url: "https://smarthrms.cloud",
        email: "aexozoneservices@gmail.com",
        telephone: "+91 8999427831",
        address: {
          "@type": "PostalAddress",
          streetAddress: "Kiwalegaon",
          addressLocality: "Pune",
          addressRegion: "Maharashtra",
          addressCountry: "IN"
        }
      },
      {
        "@type": "SoftwareApplication",
        name: "SmartHrms",
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web",
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "INR"
        }
      }
    ]
  };

  return (
    <div style={{ background: "#FFFFFF", color: "#172033" }}>
      <SeoHead
        title="People Operations, Made Simpler"
        description="SmartHrms unites biometric face attendance, payroll automation, leave approvals, recruitment, onboarding, and multi-tenant HR operations in one enterprise platform."
        path="/"
        jsonLd={schema}
      />

      {/* 1. HERO SECTION */}
      <section className="sh-hero-section">
        <div className="sh-container sh-split-grid">
          <div className="sh-hero-enter">
            <span className="sh-eyebrow">Modern HRMS Platform</span>
            <h1 className="sh-h1" style={{ marginTop: 18 }}>
              People Operations, <span className="sh-accent">Made Simpler.</span>
            </h1>
            <p className="sh-lead" style={{ margin: "20px 0 28px", maxWidth: 540 }}>
              Manage biometric attendance, configurable work policies, payroll automation, leaves,
              hiring, and onboarding in one enterprise SaaS HRMS platform built for clarity and speed.
            </p>

            <div className="sh-cta-row">
              <Link to="/partner-with-us" className="sh-btn-primary">
                Book a Demo <LuArrowRight size={17} />
              </Link>
              <Link to="/features" className="sh-btn-secondary">
                Explore Platform
              </Link>
            </div>

            <div className="sh-hero-checks">
              {[
                "Company-Isolated Multi-Tenancy",
                "128-D Face Attendance",
                "Automated PDF Salary Slips"
              ].map((item) => (
                <span key={item}>
                  <LuCheck size={15} color="#F4510B" /> {item}
                </span>
              ))}
            </div>
          </div>

          <div className="sh-hero-enter" style={{ animationDelay: "90ms" }}>
            <HeroShowcase />
          </div>
        </div>
      </section>

      {/* 2. VERIFIED CAPABILITY STRIP */}
      <section style={{ borderTop: "1px solid #EAE5E0", borderBottom: "1px solid #EAE5E0", background: "#FFF9F5", padding: "32px 0" }}>
        <div className="sh-container">
          <div style={{ textAlign: "center", fontSize: 12, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", color: "#64748B", marginBottom: 18 }}>
            Engineered For Growing Organizations &amp; Multi-Role HR Teams
          </div>
          <div className="sh-pillars-strip">
            {[
              { icon: LuShieldCheck, label: "4-Tier Role Isolation (SuperAdmin, Owner, HR, Staff)" },
              { icon: LuScanFace, label: "Browser Face Verification & Audit Logs" },
              { icon: LuClock, label: "Timezone-Accurate Shift & Leave Rules" },
              { icon: LuFileSpreadsheet, label: "Branded Payroll & Expenditure Reports" }
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.label} className="sh-pillar-pill">
                  <Icon size={17} color="#F4510B" style={{ flexShrink: 0 }} />
                  <span>{item.label}</span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. CORE PLATFORM MODULES WITH SOFT 3D ICONS */}
      <section className="sh-section">
        <div className="sh-container">
          <Reveal>
            <div style={{ maxWidth: 660, margin: "0 auto 48px", textAlign: "center" }}>
              <span className="sh-eyebrow">Core Platform</span>
              <h2 className="sh-h2" style={{ marginTop: 14 }}>
                Everything Your HR Team Needs In <span className="sh-accent">One Connected System</span>
              </h2>
              <p className="sh-lead" style={{ marginTop: 12 }}>
                Built around your actual operational cycle — from candidate application and onboarding checklists to daily attendance and monthly payroll slips.
              </p>
            </div>
          </Reveal>

          <div className="sh-four-grid">
            {CORE_MODULES.map((feat, idx) => (
              <Reveal key={feat.title} delay={(idx % 4) * 55}>
                <div className="sh-card-interactive" style={{ padding: 24, height: "100%" }}>
                  <Soft3DIcon icon={feat.icon} size={21} boxSize={50} />
                  <h3 className="sh-h3" style={{ marginTop: 16 }}>{feat.title}</h3>
                  <p style={{ margin: "8px 0 0", fontSize: "0.92rem", color: "#64748B", lineHeight: 1.6 }}>
                    {feat.desc}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. SPLIT SPOTLIGHT: BIOMETRIC & POLICY */}
      <section className="sh-section-alt">
        <div className="sh-container sh-split-grid" style={{ gap: 56 }}>
          <Reveal>
            <BiometricVisual />
          </Reveal>
          <Reveal delay={80}>
            <div>
              <span className="sh-eyebrow">Biometric &amp; Shift Control</span>
              <h2 className="sh-h2" style={{ marginTop: 14 }}>
                Accurate Check-Ins Without Legacy Hardware Hassle
              </h2>
              <p className="sh-lead" style={{ margin: "16px 0 22px" }}>
                Employees verify identity directly through standard browser webcams using 128-dimensional face descriptors, automatically aligned to each company's timezone.
              </p>
              <ul className="sh-check-list">
                <li><LuCheck size={17} color="#059669" /> Enforced on both Punch-In and Punch-Out when required by company policy</li>
                <li><LuCheck size={17} color="#059669" /> Built-in Break Start/End tracking and net work-hours calculation</li>
                <li><LuCheck size={17} color="#059669" /> Morning plan and end-of-day Daily Work Report capture</li>
              </ul>
              <div style={{ marginTop: 26 }}>
                <Link to="/features" className="sh-btn-secondary">
                  See Attendance Features <LuArrowRight size={16} />
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 5. SPLIT SPOTLIGHT: PAYROLL & GEO POLICIES */}
      <section className="sh-section">
        <div className="sh-container sh-split-grid" style={{ gap: 56 }}>
          <Reveal>
            <div>
              <span className="sh-eyebrow">Payroll &amp; Workforce Rules</span>
              <h2 className="sh-h2" style={{ marginTop: 14 }}>
                Transparent Payroll Linked Directly To Attendance
              </h2>
              <p className="sh-lead" style={{ margin: "16px 0 22px" }}>
                Eliminate manual spreadsheet reconciliation. SmartHrms connects verified working days, approved leaves, custom company expenses, and statutory settings into exportable payslips.
              </p>
              <ul className="sh-check-list">
                <li><LuCheck size={17} color="#059669" /> Custom company logo, address, CIN/GSTIN, and signatory on salary slips</li>
                <li><LuCheck size={17} color="#059669" /> Monthly company expenditure tracking with PDF report exports</li>
                <li><LuCheck size={17} color="#059669" /> Configurable work hours, half-day thresholds, and office timings</li>
              </ul>
            </div>
          </Reveal>
          <Reveal delay={80}>
            <PayrollVisual />
          </Reveal>
        </div>
      </section>

      {/* 6. SPLIT SPOTLIGHT: EMPLOYEE SELF-SERVICE EXPERIENCE */}
      <section className="sh-section-alt">
        <div className="sh-container sh-split-grid" style={{ gap: 56 }}>
          <Reveal>
            <EmployeeSelfServiceVisual />
          </Reveal>
          <Reveal delay={80}>
            <div>
              <span className="sh-eyebrow">Employee Experience</span>
              <h2 className="sh-h2" style={{ marginTop: 14 }}>
                Built For Effortless Daily Employee Self-Service
              </h2>
              <p className="sh-lead" style={{ margin: "16px 0 22px" }}>
                Employees view live shift status, request Paid/Unpaid/Sick/Casual or WFH leaves, submit daily tasks, and track onboarding steps from desktop or mobile browsers.
              </p>
              <ul className="sh-check-list">
                <li><LuSmartphone size={17} color="#F4510B" /> Mobile-responsive portal for quick attendance, breaks, and leave status</li>
                <li><LuCheck size={17} color="#059669" /> Transparent approval notes and holiday calendar visibility</li>
                <li><LuCheck size={17} color="#059669" /> Clear task progress and guided onboarding checklists</li>
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 7. HYBRID GEOFENCING & WORKFORCE ANALYTICS */}
      <section className="sh-section">
        <div className="sh-container sh-two-col-visuals">
          <Reveal>
            <div>
              <h2 className="sh-h2" style={{ marginBottom: 10 }}>Hybrid &amp; Field Readiness</h2>
              <p style={{ color: "#64748B", marginBottom: 20 }}>
                Support distributed and on-site teams using flexible attendance rules, WFH requests, and per-tenant company configuration.
              </p>
              <GeofenceVisual />
            </div>
          </Reveal>
          <Reveal delay={80}>
            <div>
              <h2 className="sh-h2" style={{ marginBottom: 10 }}>Expenditure &amp; Workforce Insights</h2>
              <p style={{ color: "#64748B", marginBottom: 20 }}>
                Monitor monthly payroll liabilities alongside custom operating expenses with database-backed aggregations.
              </p>
              <AnalyticsVisual />
            </div>
          </Reveal>
        </div>
      </section>

      {/* 8. IMPLEMENTATION PROCESS */}
      <section className="sh-section-alt">
        <div className="sh-container">
          <div className="sh-split-grid" style={{ gap: 48, marginBottom: 42 }}>
            <Reveal>
              <div>
                <span className="sh-eyebrow">Rollout Workflow</span>
                <h2 className="sh-h2" style={{ marginTop: 14 }}>Go Live In Four Structured Steps</h2>
                <p className="sh-lead" style={{ marginTop: 14 }}>
                  Bring HR policies, employee shifts, leave rules, and payroll settings into one shared workspace with guided provisioning.
                </p>
              </div>
            </Reveal>
            <Reveal delay={80}>
              <TeamWorkflowVisual />
            </Reveal>
          </div>
          <div className="sh-four-grid">
            {[
              { num: "01", title: "Submit Inquiry", text: "Choose your plan on Partner With Us and submit organization & timing details." },
              { num: "02", title: "Workspace Provisioned", text: "SuperAdmin approves and provisions your isolated CompanyAdmin workspace." },
              { num: "03", title: "Configure & Onboard", text: "Set holidays, attendance policy, add HR admins, and share employee signup." },
              { num: "04", title: "Daily Operations", text: "Track attendance, review leaves & tasks, and generate monthly salary slips." }
            ].map((step, idx) => (
              <Reveal key={step.num} delay={idx * 60}>
                <div className="sh-card" style={{ padding: 24, height: "100%" }}>
                  <div style={{ fontSize: "1.45rem", fontWeight: 800, color: "#F4510B" }}>{step.num}</div>
                  <h3 className="sh-h3" style={{ marginTop: 10 }}>{step.title}</h3>
                  <p style={{ margin: "8px 0 0", fontSize: "0.92rem", color: "#64748B" }}>{step.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 9. PRICING PREVIEW */}
      <section id="pricing" className="sh-section">
        <div className="sh-container">
          <Reveal>
            <div style={{ textAlign: "center", maxWidth: 640, margin: "0 auto 48px" }}>
              <span className="sh-eyebrow">Simple, Transparent Pricing</span>
              <h2 className="sh-h2" style={{ marginTop: 14 }}>Choose The Right Plan For Your Team</h2>
              <p className="sh-lead" style={{ marginTop: 12 }}>
                Start with a 15-Day Free Trial or select our Quarterly or Annual plans directly when registering your organization.
              </p>
            </div>
          </Reveal>

          <div className="sh-pricing-grid">
            {PRICING_PLANS.map((plan, idx) => (
              <Reveal key={plan.id} delay={idx * 55}>
                <div
                  className="sh-card"
                  style={{
                    padding: 26,
                    height: "100%",
                    display: "flex",
                    flexDirection: "column",
                    border: plan.highlighted ? "2px solid #F4510B" : "1px solid #EAE5E0",
                    position: "relative"
                  }}
                >
                  {plan.highlighted && (
                    <span
                      style={{
                        position: "absolute",
                        top: -12,
                        left: 24,
                        background: "#F4510B",
                        color: "#FFFFFF",
                        fontSize: 11,
                        fontWeight: 800,
                        padding: "4px 12px",
                        borderRadius: 999,
                        textTransform: "uppercase"
                      }}
                    >
                      {plan.badge}
                    </span>
                  )}
                  <div style={{ fontSize: "1.1rem", fontWeight: 800, color: "#172033" }}>{plan.name}</div>
                  <p style={{ fontSize: "0.86rem", color: "#64748B", minHeight: 40, margin: "6px 0 16px" }}>
                    {plan.tagline}
                  </p>
                  <div style={{ fontSize: "2.1rem", fontWeight: 800, color: "#172033", lineHeight: 1.1 }}>
                    {plan.price}
                  </div>
                  <div style={{ fontSize: "0.85rem", color: "#64748B", marginTop: 4 }}>{plan.period}</div>
                  {plan.strikePrice && (
                    <div style={{ fontSize: "0.82rem", color: "#059669", fontWeight: 700, marginTop: 6 }}>
                      <span style={{ textDecoration: "line-through", color: "#94A3B8", marginRight: 8 }}>
                        {plan.strikePrice}
                      </span>
                      {plan.savingsText}
                    </div>
                  )}
                  <ul style={{ listStyle: "none", padding: 0, margin: "20px 0 24px", display: "grid", gap: 10, flex: 1 }}>
                    {plan.features.map((f) => (
                      <li key={f} style={{ display: "flex", alignItems: "flex-start", gap: 8, fontSize: "0.88rem", color: "#334155" }}>
                        <LuCheck size={16} color="#F4510B" style={{ marginTop: 3, flexShrink: 0 }} />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                  <Link
                    to={plan.to}
                    className={plan.highlighted ? "sh-btn-primary" : "sh-btn-secondary"}
                    style={{ width: "100%" }}
                  >
                    {plan.ctaLabel}
                  </Link>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 10. FAQ */}
      <section className="sh-section-alt">
        <div className="sh-container" style={{ maxWidth: 860 }}>
          <Reveal>
            <div style={{ textAlign: "center", marginBottom: 40 }}>
              <span className="sh-eyebrow">FAQ</span>
              <h2 className="sh-h2" style={{ marginTop: 12 }}>Frequently Asked Questions</h2>
            </div>
          </Reveal>

          <div style={{ display: "grid", gap: 12 }}>
            {FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.q} className="sh-card" style={{ overflow: "hidden" }}>
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    aria-expanded={isOpen}
                    style={{
                      width: "100%",
                      padding: "18px 22px",
                      background: "#FFFFFF",
                      border: "none",
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      gap: 12,
                      textAlign: "left",
                      cursor: "pointer",
                      fontFamily: "inherit",
                      fontSize: "1rem",
                      fontWeight: 700,
                      color: "#172033"
                    }}
                  >
                    <span>{item.q}</span>
                    <LuChevronDown
                      size={18}
                      style={{
                        transform: isOpen ? "rotate(180deg)" : "rotate(0deg)",
                        transition: "transform 0.22s ease",
                        color: "#F4510B",
                        flexShrink: 0
                      }}
                    />
                  </button>
                  {isOpen && (
                    <div style={{ padding: "0 22px 18px", color: "#64748B", fontSize: "0.94rem", lineHeight: 1.65 }}>
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 11. FINAL CONVERSION BANNER */}
      <section style={{ padding: "72px 24px 84px" }}>
        <Reveal>
          <div
            className="sh-container"
            style={{
              background: "linear-gradient(135deg, #F4510B 0%, #FF7A32 100%)",
              borderRadius: 22,
              padding: "56px 32px",
              color: "#FFFFFF",
              textAlign: "center"
            }}
          >
            <h2 style={{ margin: 0, fontSize: "clamp(1.75rem, 3.2vw, 2.5rem)", fontWeight: 800 }}>
              Ready To Streamline Your Workforce Operations?
            </h2>
            <p style={{ margin: "14px auto 28px", maxWidth: 620, fontSize: "1.05rem", color: "#FFF1E8" }}>
              Provision your organization workspace or speak with our support team to get started with SmartHrms.
            </p>
            <div style={{ display: "flex", gap: 14, justifyContent: "center", flexWrap: "wrap" }}>
              <Link
                to="/partner-with-us"
                style={{
                  background: "#FFFFFF",
                  color: "#F4510B",
                  padding: "13px 26px",
                  borderRadius: 10,
                  fontWeight: 800,
                  textDecoration: "none",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 8
                }}
              >
                Book a Demo <LuArrowRight size={17} />
              </Link>
              <Link
                to="/contact"
                style={{
                  background: "rgba(255,255,255,0.14)",
                  color: "#FFFFFF",
                  border: "1px solid rgba(255,255,255,0.4)",
                  padding: "13px 26px",
                  borderRadius: 10,
                  fontWeight: 700,
                  textDecoration: "none"
                }}
              >
                Contact Support
              </Link>
            </div>
          </div>
        </Reveal>
      </section>

      <style>{`
        .sh-hero-section {
          padding: 40px 0 60px;
          background: linear-gradient(180deg, #FFFFFF 0%, #FFF9F5 100%);
        }
        .sh-split-grid {
          display: grid;
          grid-template-columns: 0.96fr 1.04fr;
          gap: 44px;
          align-items: center;
        }
        .sh-two-col-visuals {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 32px;
          align-items: start;
        }
        .sh-cta-row {
          display: flex;
          gap: 12px;
          flex-wrap: wrap;
        }
        .sh-hero-checks {
          margin-top: 26px;
          display: flex;
          flex-wrap: wrap;
          gap: 18px;
          font-size: 0.875rem;
          font-weight: 600;
          color: #475569;
        }
        .sh-hero-checks span {
          display: inline-flex;
          align-items: center;
          gap: 6px;
        }
        .sh-pillars-strip {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 14px;
        }
        .sh-pillar-pill {
          display: flex;
          align-items: center;
          gap: 10px;
          background: #FFFFFF;
          border: 1px solid #EAE5E0;
          border-radius: 12px;
          padding: 12px 14px;
          font-size: 0.84rem;
          font-weight: 700;
          color: #172033;
        }
        .sh-four-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 20px;
        }
        .sh-pricing-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 20px;
          align-items: stretch;
        }
        .sh-check-list {
          list-style: none;
          padding: 0;
          margin: 0;
          display: grid;
          gap: 12px;
          font-size: 0.95rem;
          color: #334155;
          font-weight: 500;
        }
        .sh-check-list li {
          display: flex;
          align-items: flex-start;
          gap: 10px;
        }
        @media (max-width: 1100px) {
          .sh-four-grid,
          .sh-pricing-grid,
          .sh-pillars-strip {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }
        @media (max-width: 900px) {
          .sh-split-grid,
          .sh-two-col-visuals {
            grid-template-columns: 1fr;
            gap: 32px;
          }
        }
        @media (max-width: 600px) {
          .sh-four-grid,
          .sh-pricing-grid,
          .sh-pillars-strip {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );
};

export default Home;
