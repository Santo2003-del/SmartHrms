import React from "react";
import { Link } from "react-router-dom";

const Unauthorized = () => {
  return (
    <div style={{ minHeight: "75vh", background: "#FFF9F5", display: "grid", placeItems: "center", padding: 24 }}>
      <div className="sh-card" style={{ maxWidth: 480, width: "100%", padding: 32, textAlign: "center" }}>
        <div style={{ width: 52, height: 52, margin: "0 auto 14px", borderRadius: 12, background: "#FFF1E8", color: "#F4510B", display: "grid", placeItems: "center", fontWeight: 800, fontSize: 20 }}>
          !
        </div>
        <h2 className="sh-h2" style={{ fontSize: "1.5rem" }}>Unauthorized Access</h2>
        <p style={{ color: "#64748B", marginTop: 8 }}>
          You do not have permission to access this portal. Please sign in with the appropriate account.
        </p>

        <div style={{ display: "flex", gap: 10, justifyContent: "center", flexWrap: "wrap", marginTop: 22 }}>
          <Link to="/" className="sh-btn-secondary">
            Go Home
          </Link>
          <Link to="/login" className="sh-btn-primary">
            Login Portal
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Unauthorized;
