import React, { useCallback, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { toast } from "react-toastify";
import { LuArrowRight, LuCheck, LuCircleCheck, LuEye, LuEyeOff, LuLayers, LuLock, LuSend, LuShieldCheck } from "react-icons/lu";
import SeoHead from "../../components/Common/SeoHead";
import Soft3DIcon from "../../components/Common/Soft3DIcon";
import { submitInquiry } from "../../services/api";
import { PartnerVisual } from "../../components/Landing/VisualShowcase";

const CompanyInquiry = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const initialPlan = searchParams.get("plan") || "Free Trial";

  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [activationInfo, setActivationInfo] = useState(null);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [form, setForm] = useState({
    companyName: "",
    contactPerson: "",
    email: "",
    mobile: "",
    password: "",
    confirmPassword: "",
    address: "",
    city: "",
    state: "",
    industryType: "",
    employeeCount: "",
    plan: initialPlan,
    message: ""
  });

  const setField = useCallback((key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  }, []);

  const validate = () => {
    if (!form.companyName || !form.contactPerson || !form.email || !form.mobile || !form.plan) {
      toast.warning("Please fill all required fields.");
      return false;
    }
    if (!form.address.trim()) {
      toast.warning("Please enter your company address.");
      return false;
    }
    if (!form.password || form.password.length < 6) {
      toast.warning("Password must be at least 6 characters.");
      return false;
    }
    if (form.password !== form.confirmPassword) {
      toast.warning("Password and Confirm Password do not match.");
      return false;
    }
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (loading || !validate()) return;

    setLoading(true);
    try {
      const res = await submitInquiry({
        companyName: form.companyName,
        contactPerson: form.contactPerson,
        email: form.email,
        mobile: form.mobile,
        password: form.password,
        address: form.address,
        city: form.city,
        state: form.state,
        industryType: form.industryType,
        employeeCount: form.employeeCount,
        plan: form.plan,
        message: form.message,
        lat: 0,
        lng: 0
      });
      setActivationInfo(res?.data || null);
      setSubmitted(true);
      toast.success(res?.data?.message || "Inquiry submitted successfully!");
    } catch (error) {
      toast.error(error?.response?.data?.message || "Server Error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ background: "#FFFFFF" }}>
      <SeoHead
        title="Partner With Us"
        description="Submit an organization inquiry to provision your SmartHrms workspace or explore partnership opportunities."
        path="/partner-with-us"
      />

      <section className="sh-section-alt">
        <div className="sh-container sh-partner-grid">
          {/* LEFT */}
          <div>
            <span className="sh-eyebrow">Partner With Us</span>
            <h1 className="sh-h1" style={{ marginTop: 14 }}>
              Let's Create <span className="sh-accent">Greater Impact Together</span>
            </h1>
            <p className="sh-lead" style={{ margin: "16px 0 24px" }}>
              Request a dedicated SmartHrms organization workspace or partner with us to modernize workforce operations across attendance, payroll, and onboarding.
            </p>
            <PartnerVisual />

            <div style={{ display: "grid", gap: 12, marginTop: 20 }}>
              {[
                { icon: LuShieldCheck, title: "Dedicated Multi-Tenant Isolation", text: "Each partner workspace receives isolated storage, roles, and SuperAdmin oversight." },
                { icon: LuLayers, title: "AI MCP & API Ready", text: "Supports OAuth 2.1 + PKCE remote MCP tools and standardized HRMS workflows." },
                { icon: LuCheck, title: "15-Day Free Trial Onboarding", text: "Launch risk-free and confirm offline subscription renewals seamlessly." }
              ].map((benefit) => (
                <div key={benefit.title} className="sh-card" style={{ padding: 16, display: "flex", gap: 14, alignItems: "center" }}>
                  <Soft3DIcon icon={benefit.icon} size={18} boxSize={44} />
                  <div>
                    <div style={{ fontWeight: 700, fontSize: "0.94rem", color: "#172033" }}>{benefit.title}</div>
                    <div style={{ fontSize: "0.84rem", color: "#64748B", marginTop: 2 }}>{benefit.text}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT: FORM */}
          <div className="sh-card" style={{ padding: 30 }}>
            {submitted ? (
              <div style={{ textAlign: "center", padding: "32px 12px" }}>
                <LuCircleCheck size={48} color="#059669" style={{ margin: "0 auto 14px" }} />
                <h2 className="sh-h2" style={{ fontSize: "1.6rem" }}>
                  {activationInfo?.autoActivated ? "15-Day Free Trial Workspace Ready!" : "Inquiry Received"}
                </h2>
                <p style={{ color: "#64748B", margin: "10px 0 18px" }}>
                  {activationInfo?.autoActivated
                    ? `Your Free Trial workspace for ${form.companyName} is active immediately${activationInfo?.subscriptionExpiry ? ` until ${new Date(activationInfo.subscriptionExpiry).toLocaleDateString()}` : ""}. Log in right now using your email (${form.email}) and the password you set.`
                    : `Your offline payment plan request has been submitted for SuperAdmin review. Once activated, log in with ${form.email} and the password you set.`}
                </p>
                <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
                  {activationInfo?.autoActivated && (
                    <button type="button" onClick={() => navigate("/company-login")} className="sh-btn-primary">
                      Go to Company Login <LuArrowRight size={16} />
                    </button>
                  )}
                  <button type="button" onClick={() => navigate("/")} className={activationInfo?.autoActivated ? "sh-btn-secondary" : "sh-btn-primary"}>
                    Return to Home <LuArrowRight size={16} />
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} style={{ display: "grid", gap: 16 }}>
                <div>
                  <h2 className="sh-h3" style={{ fontSize: "1.35rem" }}>Organization Inquiry Form</h2>
                  <p style={{ margin: "4px 0 0", fontSize: "0.88rem", color: "#64748B" }}>
                    Fields marked * are required for workspace review.
                  </p>
                </div>

                <div className="sh-inq-row">
                  <div>
                    <label className="sh-inq-label" htmlFor="inq-comp">Company Name *</label>
                    <input
                      id="inq-comp"
                      className="sh-inq-input"
                      required
                      placeholder="Organization legal name"
                      value={form.companyName}
                      onChange={(e) => setField("companyName", e.target.value)}
                    />
                  </div>
                  <div>
                    <label className="sh-inq-label" htmlFor="inq-plan">Selected Plan *</label>
                    <select
                      id="inq-plan"
                      className="sh-inq-input"
                      required
                      value={form.plan}
                      onChange={(e) => setField("plan", e.target.value)}
                    >
                      <option value="Free Trial">Free Trial (15 Days)</option>
                      <option value="Quarterly Plan">Quarterly Plan (90 Days — ₹3,799)</option>
                      <option value="Annual Plan">Annual Plan (365 Days — ₹10,000)</option>
                      <option value="Enterprise">Enterprise (Custom)</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="sh-inq-label" htmlFor="inq-addr">Company Address *</label>
                  <input
                    id="inq-addr"
                    className="sh-inq-input"
                    required
                    placeholder="Street / Business Park"
                    value={form.address}
                    onChange={(e) => setField("address", e.target.value)}
                  />
                </div>

                <div className="sh-inq-row">
                  <div>
                    <label className="sh-inq-label" htmlFor="inq-city">City</label>
                    <input id="inq-city" className="sh-inq-input" placeholder="City" value={form.city} onChange={(e) => setField("city", e.target.value)} />
                  </div>
                  <div>
                    <label className="sh-inq-label" htmlFor="inq-state">State</label>
                    <input id="inq-state" className="sh-inq-input" placeholder="State" value={form.state} onChange={(e) => setField("state", e.target.value)} />
                  </div>
                </div>

                <div className="sh-inq-row">
                  <div>
                    <label className="sh-inq-label" htmlFor="inq-ind">Industry Type</label>
                    <select id="inq-ind" className="sh-inq-input" value={form.industryType} onChange={(e) => setField("industryType", e.target.value)}>
                      <option value="">Select Industry</option>
                      <option value="IT & Software">IT &amp; Software</option>
                      <option value="Manufacturing">Manufacturing</option>
                      <option value="Retail">Retail</option>
                      <option value="Healthcare">Healthcare</option>
                      <option value="Finance & Banking">Finance &amp; Banking</option>
                      <option value="Education">Education</option>
                      <option value="Hospitality">Hospitality</option>
                      <option value="Logistics">Logistics</option>
                      <option value="Construction">Construction</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                  <div>
                    <label className="sh-inq-label" htmlFor="inq-count">Employee Count</label>
                    <select id="inq-count" className="sh-inq-input" value={form.employeeCount} onChange={(e) => setField("employeeCount", e.target.value)}>
                      <option value="">Select Range</option>
                      <option value="1-10">1-10</option>
                      <option value="11-50">11-50</option>
                      <option value="51-200">51-200</option>
                      <option value="201-500">201-500</option>
                      <option value="500+">500+</option>
                    </select>
                  </div>
                </div>

                <div className="sh-inq-row">
                  <div>
                    <label className="sh-inq-label" htmlFor="inq-person">Contact Person *</label>
                    <input id="inq-person" className="sh-inq-input" required placeholder="Full name" value={form.contactPerson} onChange={(e) => setField("contactPerson", e.target.value)} />
                  </div>
                  <div>
                    <label className="sh-inq-label" htmlFor="inq-mobile">Mobile Number *</label>
                    <input id="inq-mobile" type="tel" className="sh-inq-input" required placeholder="+91 98765 43210" value={form.mobile} onChange={(e) => setField("mobile", e.target.value)} />
                  </div>
                </div>

                <div>
                  <label className="sh-inq-label" htmlFor="inq-email">Registered Company Email *</label>
                  <input id="inq-email" type="email" className="sh-inq-input" required placeholder="hr@company.com" value={form.email} onChange={(e) => setField("email", e.target.value)} />
                </div>

                <div className="sh-inq-row">
                  <div>
                    <label className="sh-inq-label" htmlFor="inq-pass">Company Admin Password *</label>
                    <div style={{ position: "relative" }}>
                      <input
                        id="inq-pass"
                        type={showPassword ? "text" : "password"}
                        className="sh-inq-input"
                        style={{ paddingRight: 38 }}
                        required
                        minLength={6}
                        placeholder="Min 6 characters"
                        value={form.password}
                        onChange={(e) => setField("password", e.target.value)}
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword((v) => !v)}
                        aria-label={showPassword ? "Hide password" : "Show password"}
                        style={{ position: "absolute", right: 10, top: "50%", transform: "translateY(-50%)", background: "none", border: "none", color: "#64748B", cursor: "pointer", padding: 4 }}
                      >
                        {showPassword ? <LuEyeOff size={16} /> : <LuEye size={16} />}
                      </button>
                    </div>
                  </div>
                  <div>
                    <label className="sh-inq-label" htmlFor="inq-cpass">Confirm Password *</label>
                    <div style={{ position: "relative" }}>
                      <input
                        id="inq-cpass"
                        type={showConfirmPassword ? "text" : "password"}
                        className="sh-inq-input"
                        style={{ paddingRight: 38 }}
                        required
                        minLength={6}
                        placeholder="Re-enter password"
                        value={form.confirmPassword}
                        onChange={(e) => setField("confirmPassword", e.target.value)}
                      />
                      <button
                        type="button"
                        onClick={() => setShowConfirmPassword((v) => !v)}
                        aria-label={showConfirmPassword ? "Hide confirm password" : "Show confirm password"}
                        style={{ position: "absolute", right: 10, top: "50%", transform: "translateY(-50%)", background: "none", border: "none", color: "#64748B", cursor: "pointer", padding: 4 }}
                      >
                        {showConfirmPassword ? <LuEyeOff size={16} /> : <LuEye size={16} />}
                      </button>
                    </div>
                  </div>
                </div>

                <div style={{ display: "flex", alignItems: "center", gap: 8, background: "#FFF9F5", border: "1px solid #EAE5E0", borderRadius: 10, padding: "10px 12px", fontSize: "0.82rem", color: "#475569" }}>
                  <LuLock size={15} color="#F4510B" style={{ flexShrink: 0 }} />
                  <span>
                    {form.plan === "Free Trial"
                      ? "15-Day Free Trial activates immediately — sign in on Company Login using this email & password."
                      : "Use this Registered Company Email & Password to sign in once SuperAdmin activates your offline plan."}
                  </span>
                </div>

                <div>
                  <label className="sh-inq-label" htmlFor="inq-msg">Optional Requirements</label>
                  <textarea id="inq-msg" rows={3} className="sh-inq-input" placeholder="Tell us about your team setup..." value={form.message} onChange={(e) => setField("message", e.target.value)} />
                </div>

                <button type="submit" className="sh-btn-primary" disabled={loading}>
                  <LuSend size={16} />{" "}
                  {loading
                    ? "Processing..."
                    : form.plan === "Free Trial"
                      ? "Activate 15-Day Free Trial Now"
                      : "Submit Partnership Inquiry"}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      <style>{`
        .sh-partner-grid {
          display: grid;
          grid-template-columns: 0.95fr 1.15fr;
          gap: 40px;
          align-items: start;
        }
        .sh-inq-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 14px;
        }
        .sh-inq-label {
          display: block;
          font-size: 0.84rem;
          font-weight: 700;
          color: #172033;
          margin-bottom: 5px;
        }
        .sh-inq-input {
          width: 100%;
          padding: 10px 12px;
          border-radius: 10px;
          border: 1px solid #EAE5E0;
          font-family: inherit;
          font-size: 0.92rem;
          color: #172033;
          background: #FFFFFF;
        }
        .sh-inq-input:focus {
          outline: none;
          border-color: #F4510B;
          box-shadow: 0 0 0 3px rgba(244, 81, 11, 0.12);
        }
        @media (max-width: 900px) {
          .sh-partner-grid,
          .sh-inq-row {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );
};

export default CompanyInquiry;
