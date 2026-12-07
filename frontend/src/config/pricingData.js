/**
 * Existing SmartHRMS subscription tiers aligned with Backend Company schema & Inquiry flows.
 */
export const PRICING_PLANS = [
  {
    id: "Free Trial",
    name: "Free Trial",
    badge: "15 Days Free",
    tagline: "15-day full trial. Auto-expires at day 15 until renewed offline via SuperAdmin.",
    price: "₹0",
    period: "15 Days Validity",
    strikePrice: null,
    savingsText: "7-Day Pre-Expiry Email Alert",
    ctaLabel: "Start 15-Day Free Trial",
    to: "/partner-with-us?plan=Free+Trial",
    highlighted: false,
    features: [
      "15-day company & HR workspace access",
      "Automatic expiry lock after 15 days",
      "Email alert 7 days before expiry",
      "Offline renewal confirmed by SuperAdmin",
      "Email support via Help Center"
    ]
  },
  {
    id: "Annual Plan",
    name: "Annual Plan",
    badge: "Best Value",
    tagline: "Full-year HRMS suite built for growing organizations.",
    price: "₹10,000",
    period: "Per Year",
    strikePrice: "Regular: ₹15,196",
    savingsText: "Save ₹5,196",
    ctaLabel: "Choose Annual Plan",
    to: "/partner-with-us?plan=Annual+Plan",
    highlighted: true,
    features: [
      "Everything in Free Trial",
      "Payroll automation & PDF salary slips",
      "Recruitment pipeline, careers portal & interviews",
      "Task assignments & custom expenditure tracking",
      "Priority support access"
    ]
  },
  {
    id: "Quarterly Plan",
    name: "Quarterly Plan",
    badge: "Flexible",
    tagline: "Quarterly commitment with full access to core HR & payroll.",
    price: "₹3,799",
    period: "Per 3 Months",
    strikePrice: null,
    savingsText: null,
    ctaLabel: "Select Quarterly Plan",
    to: "/partner-with-us?plan=Quarterly+Plan",
    highlighted: false,
    features: [
      "Full access to Core HR & Attendance",
      "Payroll & branded expense management",
      "Employee self-service & holiday calendar",
      "Standard email & ticket support"
    ]
  },
  {
    id: "Enterprise",
    name: "Enterprise",
    badge: "Custom",
    tagline: "Custom rollout support and dedicated HR admin capacity.",
    price: "Custom",
    period: "Tailored Scope",
    strikePrice: null,
    savingsText: null,
    ctaLabel: "Contact Sales",
    to: "/partner-with-us?plan=Enterprise",
    highlighted: false,
    features: [
      "Everything in Annual Plan",
      "Expandable HR admin seat limits",
      "Guided onboarding & data migration consulting",
      "Dedicated implementation assistance"
    ]
  }
];
