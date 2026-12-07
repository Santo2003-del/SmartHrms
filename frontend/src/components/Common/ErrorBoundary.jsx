import React from "react";

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, info) {
    console.error("SmartHrms UI ErrorBoundary caught error:", error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div
          style={{
            minHeight: "65vh",
            display: "grid",
            placeItems: "center",
            padding: 24,
            background: "#FFF9F5",
            fontFamily: "var(--sh-font, sans-serif)",
          }}
        >
          <div
            style={{
              maxWidth: 460,
              width: "100%",
              background: "#FFFFFF",
              border: "1px solid #EAE5E0",
              borderRadius: 16,
              padding: 32,
              textAlign: "center",
              boxShadow: "0 12px 32px rgba(23, 32, 51, 0.08)",
            }}
          >
            <div
              style={{
                width: 48,
                height: 48,
                margin: "0 auto 16px",
                borderRadius: 12,
                background: "#FFF1E8",
                color: "#F4510B",
                display: "grid",
                placeItems: "center",
                fontWeight: 800,
                fontSize: 20,
              }}
            >
              !
            </div>
            <h2 style={{ margin: "0 0 8px", color: "#172033", fontSize: "1.25rem" }}>
              Something interrupted this view
            </h2>
            <p style={{ margin: "0 0 20px", color: "#64748B", fontSize: "0.95rem" }}>
              Please refresh the page to continue working safely.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="sh-btn-primary"
            >
              Reload Page
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
