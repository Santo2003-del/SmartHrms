import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";
import {
  LuCircleCheck,
  LuChevronDown,
  LuClock,
  LuFileSpreadsheet,
  LuHeadphones,
  LuMail,
  LuMapPin,
  LuPhone,
  LuScanFace,
  LuSearch,
  LuSend,
  LuSettings,
  LuCalendar
} from "react-icons/lu";
import SeoHead from "../../components/Common/SeoHead";
import { raiseSupportTicket } from "../../services/api";
import { SupportVisual } from "../../components/Landing/VisualShowcase";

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

  const categories = [
    { name: "All", icon: LuHeadphones },
    { name: "Attendance", icon: LuScanFace },
    { name: "Payroll", icon: LuFileSpreadsheet },
    { name: "Leaves", icon: LuCalendar },
    { name: "Account & Settings", icon: LuSettings }
  ];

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

      {/* HERO + SEARCH */}
      <section className="sh-section-alt" style={{ paddingBottom: 56 }}>
        <div className="sh-container sh-sup-hero">
          <div>
            <span className="sh-eyebrow">Support Center</span>
            <h1 className="sh-h1" style={{ marginTop: 14 }}>
              We Are Here To <span className="sh-accent">Help</span>
            </h1>
            <p className="sh-lead" style={{ margin: "14px 0 24px" }}>
              Browse help topics or raise a ticket directly with our technical team.
            </p>
            <div style={{ position: "relative", maxWidth: 460 }}>
              <LuSearch size={18} color="#64748B" style={{ position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)" }} />
              <input
                type="search"
                aria-label="Search help topics"
                placeholder="Search help topics (e.g. payroll, biometric, leave)..."
                value={faqSearch}
                onChange={(e) => setFaqSearch(e.target.value)}
                className="sh-input"
                style={{ paddingLeft: 42 }}
              />
            </div>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 16 }}>
              {categories.map((cat) => {
                const Icon = cat.icon;
                const active = activeCategory === cat.name;
                return (
                  <button
                    key={cat.name}
                    type="button"
                    onClick={() => setActiveCategory(cat.name)}
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 6,
                      padding: "7px 12px",
                      borderRadius: 999,
                      border: `1px solid ${active ? "#F4510B" : "#EAE5E0"}`,
                      background: active ? "#FFF1E8" : "#FFFFFF",
                      color: active ? "#F4510B" : "#475569",
                      fontSize: 12.5,
                      fontWeight: 700,
                      cursor: "pointer",
                      fontFamily: "inherit"
                    }}
                  >
                    <Icon size={14} /> {cat.name}
                  </button>
                );
              })}
            </div>
          </div>
          <SupportVisual />
        </div>
      </section>

      {/* FAQ + TICKET FORM */}
      <section className="sh-section">
        <div className="sh-container sh-sup-main">
          {/* LEFT: FAQ + CONTACT DETAILS */}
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
                        <LuChevronDown size={17} color="#F4510B" style={{ transform: open ? "rotate(180deg)" : "none", transition: "transform 0.2s", flexShrink: 0 }} />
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
                <div style={{ display: "flex", gap: 10 }}><LuMapPin size={17} color="#F4510B" style={{ flexShrink: 0, marginTop: 2 }} /> <span>Office No: 301 Ashwamedh Building, Veerbhadra Nagar, Baner, Pune, Maharashtra 411045</span></div>
                <div style={{ display: "flex", gap: 10 }}><LuPhone size={17} color="#F4510B" style={{ flexShrink: 0, marginTop: 2 }} /> <span>+44 151 528 9267 &nbsp;/&nbsp; +44 20 8144 2701</span></div>
                <div style={{ display: "flex", gap: 10 }}><LuMail size={17} color="#F4510B" style={{ flexShrink: 0, marginTop: 2 }} /> <a href="mailto:reportsinsider@gmail.com" style={{ fontWeight: 700, color: "#F4510B", textDecoration: "none" }}>reportsinsider@gmail.com</a></div>
                <div style={{ display: "flex", gap: 10 }}><LuClock size={17} color="#F4510B" style={{ flexShrink: 0, marginTop: 2 }} /> <span>Need implementation guides? <Link to="/documentation" style={{ color: "#F4510B", fontWeight: 700 }}>Browse Documentation</Link></span></div>
              </div>
            </div>
          </div>

          {/* RIGHT: TICKET FORM */}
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
        </div>
      </section>

      <style>{`
        .sh-sup-hero {
          display: grid;
          grid-template-columns: 1.15fr 0.9fr;
          gap: 36px;
          align-items: center;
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
        @media (max-width: 900px) {
          .sh-sup-hero,
          .sh-sup-main,
          .sh-two-col-form {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );
};

export default SupportHub;
