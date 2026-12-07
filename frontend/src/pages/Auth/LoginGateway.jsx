import React from "react";
import { Link } from "react-router-dom";
import { LuArrowRight, LuBuilding2, LuShieldCheck, LuUserCog, LuUsers } from "react-icons/lu";
import SeoHead from "../../components/Common/SeoHead";

const LoginGateway = () => {
  const roles = [
    {
      title: "Company Owner",
      desc: "Manage organization branding, HR admin limits, expenditure & subscriptions.",
      icon: LuBuilding2,
      link: "/company-login",
      badge: "CompanyAdmin"
    },
    {
      title: "HR Admin",
      desc: "Manage employees, attendance reviews, payroll slips, hiring & leaves.",
      icon: LuUserCog,
      link: "/admin-login",
      badge: "Admin"
    },
    {
      title: "Employee",
      desc: "Self-service portal for face attendance, leave/WFH requests, tasks & onboarding.",
      icon: LuUsers,
      link: "/employee-login",
      badge: "Staff Portal"
    }
  ];

  return (
    <div style={{ minHeight: "82vh", background: "#FFF9F5", padding: "64px 0" }}>
      <SeoHead
        title="Workspace Login"
        description="Sign in to SmartHrms as a Company Owner, HR Admin, or Employee."
        path="/login"
      />
      <div className="sh-container">
        <div style={{ textAlign: "center", maxWidth: 600, margin: "0 auto 44px" }}>
          <span className="sh-eyebrow">
            <LuShieldCheck size={14} /> Secure Access Gateway
          </span>
          <h1 className="sh-h1" style={{ marginTop: 14 }}>
            Sign In To <span className="sh-accent">SmartHrms</span>
          </h1>
          <p className="sh-lead" style={{ marginTop: 12 }}>
            Select your role to continue to your organization workspace.
          </p>
        </div>

        <div className="sh-login-roles">
          {roles.map((r) => {
            const Icon = r.icon;
            return (
              <Link
                key={r.link}
                to={r.link}
                className="sh-card-interactive"
                style={{ padding: 28, textDecoration: "none", display: "flex", flexDirection: "column", gap: 16 }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span style={{ width: 48, height: 48, borderRadius: 12, background: "#FFF1E8", display: "grid", placeItems: "center" }}>
                    <Icon size={22} color="#F4510B" />
                  </span>
                  <span style={{ fontSize: 11.5, fontWeight: 700, color: "#F4510B", background: "#FFF9F5", border: "1px solid #EAE5E0", padding: "4px 10px", borderRadius: 999 }}>
                    {r.badge}
                  </span>
                </div>
                <div>
                  <h2 className="sh-h3">{r.title}</h2>
                  <p style={{ margin: "8px 0 0", color: "#64748B", fontSize: "0.92rem", lineHeight: 1.55 }}>{r.desc}</p>
                </div>
                <div style={{ marginTop: "auto", display: "flex", alignItems: "center", justifyContent: "space-between", paddingTop: 14, borderTop: "1px solid #F5F0EB", color: "#F4510B", fontWeight: 700, fontSize: "0.92rem" }}>
                  <span>Continue to Login</span>
                  <LuArrowRight size={17} />
                </div>
              </Link>
            );
          })}
        </div>

        <div style={{ textAlign: "center", marginTop: 32, fontSize: "0.92rem", color: "#64748B" }}>
          New employee joining an active company?{" "}
          <Link to="/register" style={{ color: "#F4510B", fontWeight: 700, textDecoration: "none" }}>
            Register Your Account
          </Link>
        </div>
      </div>

      <style>{`
        .sh-login-roles {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 22px;
          max-width: 1020px;
          margin: 0 auto;
        }
        @media (max-width: 900px) {
          .sh-login-roles {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );
};

export default LoginGateway;
