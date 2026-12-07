import React, { useState, useEffect } from "react";
import { Outlet } from "react-router-dom";
import PortalLayoutShell from "../Common/PortalLayoutShell";
import CompanySidebar from "./CompanySidebar";
import { requestRenewal, getCompanyProfile } from "../../services/api";
import { toast } from "react-toastify";

const CompanyLayout = () => {
    const [expired, setExpired] = useState(false);
    const [expiredMessage, setExpiredMessage] = useState("");

    const [company, setCompany] = useState(null);
    const [showBanner, setShowBanner] = useState(false);
    const [daysLeft, setDaysLeft] = useState(0);

    const [renewing, setRenewing] = useState(false);
    const [selectedPlan, setSelectedPlan] = useState("Annual Plan");
    const [paymentRef, setPaymentRef] = useState("");
    const [notes, setNotes] = useState("");

    useEffect(() => {
        const handleSubscriptionExpired = (e) => {
            setExpired(true);
            if (e.detail?.message) setExpiredMessage(e.detail.message);
        };
        window.addEventListener("subscription_expired", handleSubscriptionExpired);
        return () => window.removeEventListener("subscription_expired", handleSubscriptionExpired);
    }, []);

    useEffect(() => {
        const fetchProfile = async () => {
            try {
                const res = await getCompanyProfile();
                const comp = res.data.company;
                setCompany(comp);

                if (comp?.subscriptionExpiry) {
                    const expiry = new Date(comp.subscriptionExpiry);
                    const now = new Date();
                    const diffTime = expiry - now;
                    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

                    if (diffDays <= 7 && diffDays > 0 && comp.subscriptionStatus === "Active") {
                        setShowBanner(true);
                        setDaysLeft(diffDays);
                    } else if (diffDays <= 0 || comp.subscriptionStatus !== "Active") {
                        setExpired(true);
                        setExpiredMessage(
                            "Your subscription has expired or is inactive. Complete offline payment and request SuperAdmin activation."
                        );
                    }
                }
            } catch (err) {
                if (err?.response?.data?.errorType === "SUBSCRIPTION_REQUIRED") {
                    setExpired(true);
                    setExpiredMessage(err.response.data.message);
                }
            }
        };
        fetchProfile();
    }, []);

    const handleRenew = async () => {
        setRenewing(true);
        try {
            const res = await requestRenewal({
                plan: selectedPlan,
                paymentRef: paymentRef.trim(),
                notes: notes.trim()
            });
            toast.success(
                res?.data?.message ||
                "Offline renewal submitted. SuperAdmin will activate your workspace after verifying payment."
            );
            setTimeout(() => {
                window.location.reload();
            }, 1800);
        } catch (err) {
            toast.error(err?.response?.data?.message || "Failed to submit renewal request.");
        } finally {
            setRenewing(false);
        }
    };

    const planLabel = company?.subscriptionPlan === "Free Trial" ? "Free Trial" : "Subscription";

    return (
        <PortalLayoutShell
            portalLabel="Company Admin"
            renderSidebar={({ isMobileOpen, onCloseMobile }) => (
                <CompanySidebar isMobileOpen={isMobileOpen} onCloseMobile={onCloseMobile} />
            )}
        >
            <div style={{ position: "relative" }}>
                {showBanner && !expired && (
                    <div
                        style={{
                            background: "#FFF1E8",
                            borderBottom: "1px solid #FDBA74",
                            color: "#9A3412",
                            padding: "10px 20px",
                            textAlign: "center",
                            fontWeight: 600,
                            position: "sticky",
                            top: 0,
                            zIndex: 100,
                            display: "flex",
                            justifyContent: "center",
                            alignItems: "center",
                            gap: "14px",
                            flexWrap: "wrap"
                        }}
                    >
                        <span>
                            Your {planLabel} expires in {daysLeft} day(s). Offline renewal approval is required to avoid interruption.
                        </span>
                        <button
                            onClick={() => setExpired(true)}
                            style={{
                                background: "#F4510B",
                                color: "#FFFFFF",
                                border: "none",
                                padding: "6px 14px",
                                borderRadius: "8px",
                                cursor: "pointer",
                                fontWeight: 700
                            }}
                        >
                            Renew Offline
                        </button>
                    </div>
                )}

                <Outlet />
            </div>

            {expired && (
                <div
                    style={{
                        position: "fixed",
                        inset: 0,
                        background: "rgba(23, 32, 51, 0.72)",
                        zIndex: 9999,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        padding: "20px"
                    }}
                >
                    <div
                        style={{
                            background: "#FFFFFF",
                            padding: "32px",
                            borderRadius: "18px",
                            maxWidth: "500px",
                            width: "100%",
                            border: "1px solid #EAE5E0",
                            color: "#172033",
                            boxShadow: "0 24px 48px rgba(23, 32, 51, 0.22)"
                        }}
                    >
                        <div style={{ textAlign: "center", marginBottom: 18 }}>
                            <span
                                style={{
                                    display: "inline-block",
                                    padding: "4px 12px",
                                    borderRadius: "999px",
                                    background: "#FEF2F2",
                                    color: "#DC2626",
                                    fontSize: "12px",
                                    fontWeight: 800,
                                    marginBottom: "8px"
                                }}
                            >
                                SUBSCRIPTION EXPIRED / APPROVAL REQUIRED
                            </span>
                            <h2 style={{ margin: "4px 0 8px", fontSize: "1.45rem", fontWeight: 800 }}>
                                Offline Payment & SuperAdmin Activation
                            </h2>
                            <p style={{ margin: 0, fontSize: "0.94rem", color: "#64748B", lineHeight: 1.55 }}>
                                {expiredMessage ||
                                    "Complete offline payment with our billing team and enter your payment reference below. SuperAdmin will activate your plan once verified."}
                            </p>
                        </div>

                        <div style={{ display: "grid", gap: "14px", marginBottom: "22px" }}>
                            <div>
                                <label style={{ display: "block", marginBottom: "6px", fontWeight: 700, fontSize: "0.86rem" }}>
                                    Select Plan
                                </label>
                                <select
                                    value={selectedPlan}
                                    onChange={(e) => setSelectedPlan(e.target.value)}
                                    style={{
                                        width: "100%",
                                        padding: "10px 12px",
                                        borderRadius: "10px",
                                        border: "1px solid #EAE5E0",
                                        background: "#FFFFFF",
                                        color: "#172033",
                                        fontFamily: "inherit"
                                    }}
                                >
                                    <option value="Quarterly Plan">Quarterly Plan (90 Days — ₹3,799)</option>
                                    <option value="Annual Plan">Annual Plan (365 Days — ₹10,000)</option>
                                    <option value="Enterprise">Enterprise (Custom Duration)</option>
                                </select>
                            </div>

                            <div>
                                <label style={{ display: "block", marginBottom: "6px", fontWeight: 700, fontSize: "0.86rem" }}>
                                    Offline Payment Reference / UTR / Receipt No.
                                </label>
                                <input
                                    type="text"
                                    value={paymentRef}
                                    onChange={(e) => setPaymentRef(e.target.value)}
                                    placeholder="e.g. UTR-428910293 or Bank Transfer Ref"
                                    style={{
                                        width: "100%",
                                        padding: "10px 12px",
                                        borderRadius: "10px",
                                        border: "1px solid #EAE5E0",
                                        background: "#FFFFFF",
                                        color: "#172033",
                                        fontFamily: "inherit",
                                        boxSizing: "border-box"
                                    }}
                                />
                            </div>

                            <div>
                                <label style={{ display: "block", marginBottom: "6px", fontWeight: 700, fontSize: "0.86rem" }}>
                                    Notes for SuperAdmin (Optional)
                                </label>
                                <textarea
                                    value={notes}
                                    onChange={(e) => setNotes(e.target.value)}
                                    rows="2"
                                    placeholder="Transfer date, bank name, or requested days..."
                                    style={{
                                        width: "100%",
                                        padding: "10px 12px",
                                        borderRadius: "10px",
                                        border: "1px solid #EAE5E0",
                                        background: "#FFFFFF",
                                        color: "#172033",
                                        fontFamily: "inherit",
                                        boxSizing: "border-box"
                                    }}
                                />
                            </div>
                        </div>

                        <div style={{ display: "flex", gap: "12px" }}>
                            {showBanner && (
                                <button
                                    onClick={() => setExpired(false)}
                                    disabled={renewing}
                                    style={{
                                        flex: 1,
                                        padding: "12px",
                                        background: "#FFFFFF",
                                        border: "1px solid #EAE5E0",
                                        color: "#172033",
                                        borderRadius: "10px",
                                        fontWeight: 700,
                                        cursor: "pointer"
                                    }}
                                >
                                    Cancel
                                </button>
                            )}
                            <button
                                onClick={handleRenew}
                                disabled={renewing}
                                style={{
                                    flex: showBanner ? 1.3 : 2,
                                    padding: "12px",
                                    background: "#F4510B",
                                    border: "none",
                                    color: "#FFFFFF",
                                    borderRadius: "10px",
                                    fontWeight: 700,
                                    cursor: "pointer"
                                }}
                            >
                                {renewing ? "Submitting..." : "Submit Offline Renewal Request"}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </PortalLayoutShell>
    );
};

export default CompanyLayout;
