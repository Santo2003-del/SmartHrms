import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";
import {
  LuCalendar,
  LuChevronDown,
  LuCircleCheck,
  LuClock,
  LuFileSpreadsheet,
  LuHeadphones,
  LuMail,
  LuMapPin,
  LuPhone,
  LuScanFace,
  LuSearch,
  LuSend,
  LuSettings
} from "react-icons/lu";
import ASSET_MANIFEST from "../../config/assetManifest";
import SeoHead from "../../components/Common/SeoHead";
import Reveal from "../../components/Common/MotionReveal";
import Soft3DIcon from "../../components/Common/Soft3DIcon";
import { raiseSupportTicket } from "../../services/api";

const SUPPORT_FAQS = [
  {
    cat: "Attendance",
    q: "How does biometric face attendance work?",
    a: "During employee registration, webcam facial descriptors are captured when required by the company. Daily punch-in and punch-out compare live descriptors against stored templates."
  },
  {
    cat: "Payroll",
    q: "How are monthly salary slips calculated?",
    a: "HR Admins review worked days, half-days, and approved vs unpaid leaves in the employee view and export branded PDF salary slips with configured PF, PT, and TDS options."
  },
  {
    cat: "Leaves",
    q: "How can an employee request leave or WFH?",
    a: "Employees submit Paid, Unpaid, Sick, Casual, or WFH requests directly from the Employee portal, and HR Admins approve or reject them with comments."
  },
  {
    cat: "Account & Settings",
    q: "How do organizations request additional HR Admin seats?",
    a: "Company Owners can submit an HR limit upgrade request directly from the Company Dashboard, which generates a support ticket for SuperAdmin review."
  }
];

const CATEGORIES = [
  {
    name: "All",
    icon: LuHeadphones,
    desc: "Browse every operational guide & FAQ across SmartHrms"
  },
  {
    name: "Attendance",
    icon: LuScanFace,
    desc: "Biometric face scan, office timing, breaks & WFH check-ins"
  },
  {
    name: "Payroll",
    icon: LuFileSpreadsheet,
    desc: "Monthly payroll runs, PF/PT/TDS & PDF salary slip setup"
  },
  {
    name: "Leaves",
    icon: LuCalendar,
    desc: "Leave categories, holiday calendars & approval status"
  },
  {
    name: "Account & Settings",
    icon: LuSettings,
    desc: "Tenant seats, 15-day Free Trial & offline plan renewals"
  }
];

const SupportHub = () => {
  const [loading, setLoading] = useState(false);
  const [successData, setSuccessData] = useState(null);
  const [faqSearch, setFaqSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [openFaq, setOpenFaq] = useState(0);

  const [form, setForm] = useState({
    companyName: "",
    contactPerson: "",
    email: "",
    issueType: "Login Issue",
    description: ""
  });

  const filteredFaqs = useMemo(() => {
    const q = faqSearch.trim().toLowerCase();
    return SUPPORT_FAQS.filter((item) => {
      const catOk = activeCategory === "All" || item.cat === activeCategory;
      const textOk =
        !q ||
        item.q.toLowerCase().includes(q) ||
        item.a.toLowerCase().includes(q) ||
        item.cat.toLowerCase().includes(q);
      return catOk && textOk;
    });
  }, [faqSearch, activeCategory]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await raiseSupportTicket(form);
      if (res.data?.success) {
        setSuccessData({ ticketId: res.data.ticketId });
        toast.success("Support ticket raised successfully!");
      }
    } catch (error) {
      const msg = error?.response?.data?.message || "Failed to raise ticket. Please try again.";
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  if (successData) {
    return (
      <div style={{ minHeight: "75vh", background: "#FFF9F5", display: "grid", placeItems: "center", padding: 24 }}>
        <SeoHead title="Ticket Registered" description="Your SmartHrms support ticket has been registered." path="/contact" />
        <div className="sh-card" style={{ maxWidth: 480, width: "100%", padding: 36, textAlign: "center" }}>
          <LuCircleCheck size={48} color="#059669" style={{ margin: "0 auto 16px" }} />
          <h1 className="sh-h2" style={{ fontSize: "1.6rem" }}>Ticket Registered</h1>
          <p style={{ color: "#64748B", margin: "10px 0 20px" }}>
            Your support request has been logged and routed to our technical team.
          </p>
          <div style={{ background: "#FFF1E8", border: "1px solid rgba(244,81,11,0.2)", borderRadius: 12, padding: 14, marginBottom: 24 }}>
            <div style={{ fontSize: 11.5, fontWeight: 700, color: "#F4510B", textTransform: "uppercase" }}>Ticket Reference</div>
            <div style={{ fontSize: "1.4rem", fontWeight: 800, color: "#172033", marginTop: 4 }}>{successData.ticketId}</div>
          </div>
          <button
            type="button"
            className="sh-btn-primary"
            onClick={() => {
              setSuccessData(null);
              setForm({ companyName: "", contactPerson: "", email: "", issueType: "Login Issue", description: "" });
            }}
          >
            Raise Another Ticket
          </button>
        </div>
      </div>
    );
  }

  return (
    <div style={{ background: "#FFFFFF" }}>
      <SeoHead
        title="Help Center & Support"
        description="Search SmartHrms support topics, read FAQs, or submit a support ticket to our engineering team."
        path="/contact"
      />

      {/* SUPPORT 3D HERO BANNER (Reference 11 Style) */}
      <section style={{ padding: "36px 0 20px", background: "#FFFFFF" }}>
        <div className="sh-container">
          <div className="sh-sup-banner sh-hero-enter">
            <div style={{ position: "relative", zIndex: 2 }}>
              <span
                style={{
                  display: "inline-block",
                  background: "rgba(255,255,255,0.22)",
                  color: "#FFFFFF",
                  padding: "5px 12px",
                  borderRadius: 999,
                  fontSize: 11.5,
                  fontWeight: 700,
                  letterSpacing: "0.06em",
                  textTransform: "uppercase"
                }}
              >
                SmartHrms Help Center
              </span>
              <h1
                style={{
                  margin: "14px 0 10px",
                  fontSize: "clamp(1.9rem, 3.6vw, 2.75rem)",
                  lineHeight: 1.08,
                  fontWeight: 800,
                  color: "#FFFFFF",
                  letterSpacing: "-0.025em"
                }}
              >
                HOW CAN WE HELP YOU TODAY?
              </h1>
              <p style={{ margin: "0 0 22px", color: "#FFF1E8", fontSize: "1rem", maxWidth: 460 }}>
                Search attendance, payroll, and account answers or raise a tracked support request with our team.
              </p>

              <div style={{ position: "relative", maxWidth: 460 }}>
                <LuSearch
                  size={18}
                  color="#64748B"
                  style={{ position: "absolute", left: 16, top: "50%", transform: "translateY(-50%)" }}
                />
                <input
                  type="search"
                  aria-label="Search help topics"
                  placeholder="Search help topics (e.g. payroll, biometric, leave)..."
                  value={faqSearch}
                  onChange={(e) => setFaqSearch(e.target.value)}
                  style={{
                    width: "100%",
                    padding: "13px 16px 13px 44px",
                    borderRadius: 999,
                    border: "none",
                    background: "#FFFFFF",
                    fontSize: "0.94rem",
                    color: "#172033",
                    outline: "none"
                  }}
                />
              </div>
            </div>

            <div style={{ display: "flex", justifyContent: "center", alignItems: "center" }}>
              <img
                src={ASSET_MANIFEST.supportHelper.src}
                alt={ASSET_MANIFEST.supportHelper.alt}
                width={ASSET_MANIFEST.supportHelper.width}
                height={ASSET_MANIFEST.supportHelper.height}
                style={{ width: "100%", maxWidth: 400, height: "auto", display: "block" }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* SELECT CATEGORY CARDS WITH SOFT 3D ICON BADGES */}
      <section style={{ padding: "36px 0 24px" }}>
        <div className="sh-container">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 18, flexWrap: "wrap", gap: 10 }}>
            <h2 className="sh-h3" style={{ fontSize: "1.25rem", fontWeight: 800 }}>Select the category</h2>
            <span style={{ fontSize: 12.5, fontWeight: 700, color: "#F4510B" }}>
              Active: {activeCategory}
            </span>
          </div>

          <div className="sh-sup-cat-grid">
            {CATEGORIES.map((cat) => {
              const active = activeCategory === cat.name;
              return (
                <button
                  key={cat.name}
                  type="button"
                  onClick={() => setActiveCategory(cat.name)}
                  className="sh-card-interactive"
                  style={{
                    padding: 20,
                    textAlign: "left",
                    cursor: "pointer",
                    border: active ? "1.5px solid #F4510B" : "1px solid #EAE5E0",
                    background: active ? "#FFF9F5" : "#FFFFFF",
                    display: "flex",
                    flexDirection: "column",
                    gap: 12
                  }}
                >
                  <Soft3DIcon icon={cat.icon} size={20} boxSize={48} />
                  <div>
                    <div style={{ fontWeight: 800, fontSize: "0.96rem", color: "#172033" }}>{cat.name}</div>
                    <div style={{ fontSize: "0.81rem", color: "#64748B", marginTop: 4, lineHeight: 1.45 }}>
                      {cat.desc}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* FAQ + TICKET FORM */}
      <section className="sh-section" style={{ paddingTop: 42 }}>
        <div className="sh-container sh-sup-main">
          <Reveal>
            <div>
              <h2 className="sh-h2" style={{ fontSize: "1.6rem", marginBottom: 18 }}>
                Frequently Asked Questions
              </h2>
              <div style={{ display: "grid", gap: 12 }}>
                {filteredFaqs.length === 0 ? (
                  <div className="sh-card" style={{ padding: 20, color: "#64748B" }}>
                    No matching help articles found. Raise a ticket on the right and we will assist you.
                  </div>
                ) : (
                  filteredFaqs.map((item, idx) => {
                    const open = openFaq === idx;
                    return (
                      <div key={item.q} className="sh-card" style={{ overflow: "hidden" }}>
                        <button
                          type="button"
                          onClick={() => setOpenFaq(open ? -1 : idx)}
                          aria-expanded={open}
                          style={{
                            width: "100%",
                            padding: "16px 18px",
                            background: "#FFFFFF",
                            border: "none",
                            display: "flex",
                            justifyContent: "space-between",
                            alignItems: "center",
                            gap: 10,
                            textAlign: "left",
                            cursor: "pointer",
                            fontFamily: "inherit",
                            fontWeight: 700,
                            fontSize: "0.96rem",
                            color: "#172033"
                          }}
                        >
                          <span>{item.q}</span>
                          <LuChevronDown
                            size={17}
                            color="#F4510B"
                            style={{ transform: open ? "rotate(180deg)" : "none", transition: "transform 0.22s", flexShrink: 0 }}
                          />
                        </button>
                        {open && (
                          <div style={{ padding: "0 18px 16px", color: "#64748B", fontSize: "0.9rem", lineHeight: 1.6 }}>
                            {item.a}
                          </div>
                        )}
                      </div>
                    );
                  })
                )}
              </div>

              {/* Direct Contact Info */}
              <div className="sh-card" style={{ padding: 24, marginTop: 28, background: "#FFF9F5" }}>
                <h3 className="sh-h3" style={{ marginBottom: 14 }}>Direct Support Contact</h3>
                <div style={{ display: "grid", gap: 12, fontSize: "0.9rem", color: "#334155" }}>
                  <div style={{ display: "flex", gap: 10 }}><LuMapPin size={17} color="#F4510B" style={{ flexShrink: 0, marginTop: 2 }} /> <span>Kiwalegaon, Pune, India</span></div>
                  <div style={{ display: "flex", gap: 10 }}><LuPhone size={17} color="#F4510B" style={{ flexShrink: 0, marginTop: 2 }} /> <span>+91 8999427831 &nbsp;|&nbsp; +91 7030727201</span></div>
                  <div style={{ display: "flex", gap: 10 }}><LuMail size={17} color="#F4510B" style={{ flexShrink: 0, marginTop: 2 }} /> <a href="mailto:aexozoneservices@gmail.com" style={{ fontWeight: 700, color: "#F4510B", textDecoration: "none" }}>aexozoneservices@gmail.com</a></div>
                  <div style={{ display: "flex", gap: 10 }}><LuClock size={17} color="#F4510B" style={{ flexShrink: 0, marginTop: 2 }} /> <span><a href="https://wa.me/918999427831" target="_blank" rel="noopener noreferrer" style={{ color: "#059669", fontWeight: 700, textDecoration: "none" }}>WhatsApp Chat (+91 8999427831)</a> &nbsp;·&nbsp; <Link to="/documentation" style={{ color: "#F4510B", fontWeight: 700 }}>Browse Documentation</Link></span></div>
                </div>
              </div>
            </div>
          </Reveal>

          {/* RIGHT: TICKET FORM */}
          <Reveal delay={70}>
            <div className="sh-card" style={{ padding: 28 }}>
              <h2 className="sh-h2" style={{ fontSize: "1.5rem" }}>Contact Technical Support</h2>
              <p style={{ color: "#64748B", fontSize: "0.9rem", margin: "6px 0 22px" }}>
                Submit an issue ticket and receive a tracking reference immediately.
              </p>
              <form onSubmit={handleSubmit} style={{ display: "grid", gap: 16 }}>
                <div>
                  <label className="sh-label" htmlFor="sup-comp">Company Name *</label>
                  <input id="sup-comp" className="sh-input" required value={form.companyName} onChange={(e) => setForm({ ...form, companyName: e.target.value })} placeholder="Your organization name" />
                </div>
                <div className="sh-two-col-form">
                  <div>
                    <label className="sh-label" htmlFor="sup-person">Contact Person *</label>
                    <input id="sup-person" className="sh-input" required value={form.contactPerson} onChange={(e) => setForm({ ...form, contactPerson: e.target.value })} placeholder="Full name" />
                  </div>
                  <div>
                    <label className="sh-label" htmlFor="sup-email">Work Email *</label>
                    <input id="sup-email" type="email" className="sh-input" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="hr@company.com" />
                  </div>
                </div>
                <div>
                  <label className="sh-label" htmlFor="sup-issue">Issue Category</label>
                  <select id="sup-issue" className="sh-input" value={form.issueType} onChange={(e) => setForm({ ...form, issueType: e.target.value })}>
                    <option value="Login Issue">Login Issue</option>
                    <option value="Attendance / Biometric">Attendance / Biometric</option>
                    <option value="Payroll / Salary Slip">Payroll / Salary Slip</option>
                    <option value="Subscription / Billing">Subscription / Billing</option>
                    <option value="Technical Bug">Technical Bug</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
                <div>
                  <label className="sh-label" htmlFor="sup-desc">Description *</label>
                  <textarea id="sup-desc" rows={4} className="sh-input" required value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} placeholder="Describe the issue clearly..." />
                </div>
                <button type="submit" className="sh-btn-primary" disabled={loading}>
                  <LuSend size={16} /> {loading ? "Submitting Ticket..." : "Submit Support Ticket"}
                </button>
              </form>
            </div>
          </Reveal>
        </div>
      </section>

      <style>{`
        .sh-sup-banner {
          background: linear-gradient(135deg, #F4510B 0%, #FF7A32 100%);
          border-radius: 24px;
          padding: 36px 42px;
          display: grid;
          grid-template-columns: 1.15fr 0.85fr;
          gap: 28px;
          align-items: center;
          overflow: hidden;
        }
        .sh-sup-cat-grid {
          display: grid;
          grid-template-columns: repeat(5, minmax(0, 1fr));
          gap: 14px;
        }
        .sh-sup-main {
          display: grid;
          grid-template-columns: 1fr 1.05fr;
          gap: 40px;
          align-items: start;
        }
        .sh-two-col-form {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 14px;
        }
        .sh-label {
          display: block;
          font-size: 0.85rem;
          font-weight: 700;
          color: #172033;
          margin-bottom: 6px;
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
        .sh-input:focus {
          outline: none;
          border-color: #F4510B;
          box-shadow: 0 0 0 3px rgba(244, 81, 11, 0.12);
        }
        @media (max-width: 1050px) {
          .sh-sup-cat-grid {
            grid-template-columns: repeat(3, minmax(0, 1fr));
          }
        }
        @media (max-width: 900px) {
          .sh-sup-banner,
          .sh-sup-main,
          .sh-two-col-form {
            grid-template-columns: 1fr;
          }
          .sh-sup-banner {
            padding: 28px 22px;
          }
        }
        @media (max-width: 600px) {
          .sh-sup-cat-grid {
            grid-template-columns: 1fr 1fr;
          }
        }
      `}</style>
    </div>
  );
};

export default SupportHub;
