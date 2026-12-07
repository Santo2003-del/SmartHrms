import React from "react";
import { Link } from "react-router-dom";
import { LuArrowLeft, LuCompass } from "react-icons/lu";
import SeoHead from "../../components/Common/SeoHead";

const NotFound = () => {
  return (
    <div style={{ minHeight: "72vh", background: "#FFF9F5", display: "grid", placeItems: "center", padding: 24 }}>
      <SeoHead
        title="Page Not Found"
        description="The requested SmartHrms page could not be found."
        path="/404"
        noIndex={true}
      />
      <div className="sh-card" style={{ maxWidth: 480, width: "100%", padding: 40, textAlign: "center" }}>
        <div
          style={{
            width: 56,
            height: 56,
            margin: "0 auto 18px",
            borderRadius: 14,
            background: "#FFF1E8",
            color: "#F4510B",
            display: "grid",
            placeItems: "center"
          }}
        >
          <LuCompass size={26} />
        </div>
        <div style={{ fontSize: 13, fontWeight: 800, color: "#F4510B", letterSpacing: "0.08em" }}>ERROR 404</div>
        <h1 className="sh-h2" style={{ marginTop: 8 }}>Page Not Found</h1>
        <p style={{ color: "#64748B", margin: "10px 0 24px" }}>
          The page you are looking for does not exist or has been moved.
        </p>
        <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
          <Link to="/" className="sh-btn-primary">
            <LuArrowLeft size={16} /> Back to Home
          </Link>
          <Link to="/contact" className="sh-btn-secondary">
            Support Center
          </Link>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
