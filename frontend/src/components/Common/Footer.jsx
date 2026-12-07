import React from "react";
import { Link } from "react-router-dom";
import { LuMail, LuPhone, LuMapPin, LuArrowUp } from "react-icons/lu";
import BrandLogo from "./BrandLogo";

const Footer = () => {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <footer className="sh-footer">
      <div className="sh-container sh-footer-grid">
        <div className="sh-footer-brand">
          <Link to="/" style={{ textDecoration: "none", display: "inline-block" }}>
            <BrandLogo variant="primary" size={34} />
          </Link>
          <p className="sh-footer-desc">
            Enterprise HRMS and People Operations software for attendance, biometric verification,
            payroll automation, leave management, and multi-tenant workforce operations.
          </p>
          <div className="sh-footer-contact">
            <div>
              <LuMapPin size={15} className="sh-fc-ico" />
              <span>Office No: 301 Ashwamedh Building, Veerbhadra Nagar, Baner, Pune, Maharashtra 411045</span>
            </div>
            <div>
              <LuPhone size={15} className="sh-fc-ico" />
              <span>+44 151 528 9267 &nbsp;|&nbsp; +44 20 8144 2701</span>
            </div>
            <div>
              <LuMail size={15} className="sh-fc-ico" />
              <a href="mailto:reportsinsider@gmail.com">reportsinsider@gmail.com</a>
            </div>
          </div>
        </div>

        <div className="sh-footer-col">
          <h4>Platform</h4>
          <Link to="/">Home</Link>
          <Link to="/features">Features</Link>
          <Link to="/services">Services</Link>
          <Link to="/pricing">Pricing</Link>
          <Link to="/about">About Us</Link>
        </div>

        <div className="sh-footer-col">
          <h4>Resources</h4>
          <Link to="/documentation">Documentation</Link>
          <Link to="/careers">Careers</Link>
          <Link to="/contact">Support Center</Link>
          <Link to="/partner-with-us">Partner With Us</Link>
          <Link to="/login">Workspace Login</Link>
        </div>

        <div className="sh-footer-col">
          <h4>Legal & Access</h4>
          <Link to="/privacy-policy">Privacy Policy</Link>
          <Link to="/terms">Terms & Conditions</Link>
          <Link to="/register">Employee Registration</Link>
        </div>
      </div>

      <div className="sh-container sh-footer-bottom">
        <p>© 2026 SmartHrms. All rights reserved.</p>
        <button type="button" onClick={scrollToTop} className="sh-scroll-top" aria-label="Back to top">
          <LuArrowUp size={16} />
        </button>
      </div>

      <style>{`
        .sh-footer {
          background: #FFF9F5;
          border-top: 1px solid #EAE5E0;
          padding: 64px 0 28px;
          color: #64748B;
          font-family: var(--sh-font, 'DM Sans', sans-serif);
        }
        .sh-footer-grid {
          display: grid;
          grid-template-columns: 2fr 1fr 1fr 1fr;
          gap: 40px;
          padding-bottom: 44px;
        }
        .sh-footer-desc {
          margin: 16px 0 20px;
          font-size: 0.93rem;
          line-height: 1.65;
          max-width: 420px;
          color: #64748B;
        }
        .sh-footer-contact {
          display: grid;
          gap: 10px;
          font-size: 0.875rem;
        }
        .sh-footer-contact > div {
          display: flex;
          align-items: flex-start;
          gap: 9px;
        }
        .sh-fc-ico {
          color: #F4510B;
          margin-top: 3px;
          flex-shrink: 0;
        }
        .sh-footer-contact a {
          color: #172033;
          font-weight: 600;
          text-decoration: none;
        }
        .sh-footer-contact a:hover {
          color: #F4510B;
        }
        .sh-footer-col {
          display: flex;
          flex-direction: column;
          gap: 11px;
        }
        .sh-footer-col h4 {
          margin: 0 0 6px;
          font-size: 0.92rem;
          font-weight: 800;
          color: #172033;
        }
        .sh-footer-col a {
          text-decoration: none;
          font-size: 0.88rem;
          font-weight: 500;
          color: #64748B;
          transition: color 0.15s ease;
        }
        .sh-footer-col a:hover {
          color: #F4510B;
        }
        .sh-footer-bottom {
          border-top: 1px solid #EAE5E0;
          padding-top: 22px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          font-size: 0.85rem;
        }
        .sh-footer-bottom p {
          margin: 0;
        }
        .sh-scroll-top {
          width: 38px;
          height: 38px;
          border-radius: 10px;
          border: 1px solid #EAE5E0;
          background: #FFFFFF;
          color: #172033;
          display: grid;
          place-items: center;
          cursor: pointer;
          transition: border-color 0.15s ease, color 0.15s ease;
        }
        .sh-scroll-top:hover {
          border-color: #F4510B;
          color: #F4510B;
        }
        @media (max-width: 960px) {
          .sh-footer-grid {
            grid-template-columns: 1fr 1fr;
          }
        }
        @media (max-width: 600px) {
          .sh-footer-grid {
            grid-template-columns: 1fr;
            gap: 28px;
          }
        }
      `}</style>
    </footer>
  );
};

export default Footer;
