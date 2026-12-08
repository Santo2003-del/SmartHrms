import React from "react";
import { Link } from "react-router-dom";
import { LuCheck, LuMinus, LuArrowRight } from "react-icons/lu";
import SeoHead from "../../components/Common/SeoHead";
import Reveal from "../../components/Common/MotionReveal";
import { PRICING_PLANS } from "../../config/pricingData";

const COMPARISON_ROWS = [
  { feature: "Isolated Company Workspace", trial: true, quarterly: true, annual: true, enterprise: true },
  { feature: "Biometric Face Attendance", trial: true, quarterly: true, annual: true, enterprise: true },
  { feature: "Leave & WFH Management", trial: true, quarterly: true, annual: true, enterprise: true },
  { feature: "Payroll & PDF Salary Slips", trial: false, quarterly: true, annual: true, enterprise: true },
  { feature: "Company Expenditure Tracking", trial: false, quarterly: true, annual: true, enterprise: true },
  { feature: "Recruitment & Careers Portal", trial: true, quarterly: true, annual: true, enterprise: true },
  { feature: "Onboarding Templates & Tasks", trial: true, quarterly: true, annual: true, enterprise: true },
  { feature: "Priority Support & Custom Seat Limits", trial: false, quarterly: false, annual: true, enterprise: true }
];

const renderCell = (val) =>
  val ? (
    <LuCheck size={18} color="#059669" aria-label="Included" />
  ) : (
    <LuMinus size={18} color="#CBD5E1" aria-label="Not included" />
  );

const Pricing = () => {
  return (
    <div style={{ background: "#FFFFFF" }}>
      <SeoHead
        title="Pricing Plans"
        description="Transparent SmartHrms pricing plans including Free Trial, Quarterly Plan (₹3,799), Annual Plan (₹10,000), and custom Enterprise packages."
        path="/pricing"
      />

      <section className="sh-section-alt" style={{ paddingBottom: 64 }}>
        <div className="sh-container" style={{ textAlign: "center", maxWidth: 740 }}>
          <span className="sh-eyebrow">Pricing</span>
          <h1 className="sh-h1" style={{ marginTop: 14 }}>
            Simple, Transparent <span className="sh-accent">HRMS Pricing</span>
          </h1>
          <p className="sh-lead" style={{ marginTop: 16 }}>
            Choose the billing cycle that fits your organization. Select your plan when submitting an inquiry — zero hidden charges.
          </p>
        </div>

        <div className="sh-container" style={{ marginTop: 48 }}>
          <div className="sh-pricing-cards-wrap">
            {PRICING_PLANS.map((plan, idx) => (
              <Reveal key={plan.id} delay={idx * 55}>
                <div
                  className="sh-card"
                  style={{
                    padding: 28,
                    height: "100%",
                    display: "flex",
                    flexDirection: "column",
                    border: plan.highlighted ? "2px solid #F4510B" : "1px solid #EAE5E0",
                    position: "relative"
                  }}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <h2 style={{ margin: 0, fontSize: "1.15rem", fontWeight: 800, color: "#172033" }}>
                      {plan.name}
                    </h2>
                    <span
                      style={{
                        fontSize: 11,
                        fontWeight: 700,
                        padding: "4px 10px",
                        borderRadius: 999,
                        background: plan.highlighted ? "#F4510B" : "#FFF1E8",
                        color: plan.highlighted ? "#FFFFFF" : "#F4510B"
                      }}
                    >
                      {plan.badge}
                    </span>
                  </div>
                  <p style={{ margin: "10px 0 18px", fontSize: "0.88rem", color: "#64748B", minHeight: 42 }}>
                    {plan.tagline}
                  </p>
                  <div style={{ fontSize: "2.25rem", fontWeight: 800, color: "#172033" }}>{plan.price}</div>
                  <div style={{ fontSize: "0.85rem", color: "#64748B", marginTop: 2 }}>{plan.period}</div>
                  {plan.strikePrice && (
                    <div style={{ marginTop: 8, fontSize: "0.84rem", fontWeight: 700, color: "#059669" }}>
                      <span style={{ textDecoration: "line-through", color: "#94A3B8", marginRight: 8 }}>
                        {plan.strikePrice}
                      </span>
                      {plan.savingsText}
                    </div>
                  )}

                  <ul style={{ listStyle: "none", padding: 0, margin: "22px 0 26px", display: "grid", gap: 10, flex: 1 }}>
                    {plan.features.map((f) => (
                      <li key={f} style={{ display: "flex", alignItems: "flex-start", gap: 8, fontSize: "0.9rem", color: "#334155" }}>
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
                    {plan.ctaLabel} <LuArrowRight size={15} />
                  </Link>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="sh-section">
        <div className="sh-container">
          <div style={{ textAlign: "center", marginBottom: 36 }}>
            <h2 className="sh-h2">Plan Comparison</h2>
            <p className="sh-lead" style={{ marginTop: 10 }}>
              Detailed capability breakdown across all SmartHrms subscription tiers.
            </p>
          </div>

          <div className="sh-card" style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", borderCollapse: "collapse", minWidth: 680 }}>
              <thead>
                <tr style={{ background: "#FFF9F5", borderBottom: "1px solid #EAE5E0" }}>
                  <th style={{ textAlign: "left", padding: "16px 20px", fontSize: "0.9rem", color: "#172033" }}>Capability</th>
                  <th style={{ padding: "16px 14px", fontSize: "0.9rem", color: "#172033" }}>Free Trial</th>
                  <th style={{ padding: "16px 14px", fontSize: "0.9rem", color: "#172033" }}>Quarterly</th>
                  <th style={{ padding: "16px 14px", fontSize: "0.9rem", color: "#F4510B" }}>Annual</th>
                  <th style={{ padding: "16px 14px", fontSize: "0.9rem", color: "#172033" }}>Enterprise</th>
                </tr>
              </thead>
              <tbody>
                {COMPARISON_ROWS.map((row) => (
                  <tr key={row.feature} style={{ borderBottom: "1px solid #EAE5E0" }}>
                    <td style={{ padding: "14px 20px", fontWeight: 600, fontSize: "0.92rem", color: "#172033" }}>
                      {row.feature}
                    </td>
                    <td style={{ textAlign: "center", padding: 14 }}>{renderCell(row.trial)}</td>
                    <td style={{ textAlign: "center", padding: 14 }}>{renderCell(row.quarterly)}</td>
                    <td style={{ textAlign: "center", padding: 14, background: "#FFF9F5" }}>{renderCell(row.annual)}</td>
                    <td style={{ textAlign: "center", padding: 14 }}>{renderCell(row.enterprise)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <style>{`
        .sh-pricing-cards-wrap {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 20px;
        }
        @media (max-width: 1080px) {
          .sh-pricing-cards-wrap {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }
        @media (max-width: 600px) {
          .sh-pricing-cards-wrap {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );
};

export default Pricing;
