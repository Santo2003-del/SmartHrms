/**
 * Central SmartHrms Public Visual Asset Manifest ("SmartHrms — Real Work, Clear Operations").
 * Maps every public-page visual slot to its verified asset path, intrinsic dimensions,
 * safe focal crop (`objectPosition`), accessible alt text, and usage metadata.
 */

export const ASSET_MANIFEST = {
  homeHero: {
    id: "homeHero",
    src: "/assets/images/home/home-hero-editorial.jpg",
    alt: "Two Indian HR professionals collaborating over a laptop and notebook in a sunlit modern office",
    width: 1040,
    height: 650,
    aspectRatio: "16 / 10",
    objectPosition: "center center",
    mobileObjectPosition: "55% 24%",
    placement: "Hero Right Column Showcase + OG Meta Image",
    page: "Home (/) & SeoHead"
  },
  teamWorkflow: {
    id: "teamWorkflow",
    src: "/assets/images/home/home-team-workflow.jpg",
    alt: "Four colleagues reviewing workforce schedules and notebooks around a wooden conference table",
    width: 1376,
    height: 768,
    aspectRatio: "16 / 9",
    objectPosition: "center 32%",
    mobileObjectPosition: "center 30%",
    placement: "Rollout Workflow Editorial Split",
    page: "Home (/)"
  },
  biometricTerminal: {
    id: "biometricTerminal",
    src: "/assets/images/attendance/biometric-terminal-closeup.jpg",
    alt: "Indian office employee verifying attendance on a wall-mounted biometric terminal in daylight",
    width: 1200,
    height: 896,
    aspectRatio: "16 / 10",
    objectPosition: "center 12%",
    mobileObjectPosition: "center 10%",
    placement: "Biometric & Shift Control Split",
    page: "Home (/) & Features (/features)"
  },
  faceVerification: {
    id: "faceVerification",
    src: "/assets/images/attendance/face-verification-workflow.jpg",
    alt: "Employee completing webcam face verification check-in on a laptop at an office desk",
    width: 1200,
    height: 896,
    aspectRatio: "16 / 10",
    objectPosition: "38% 14%",
    mobileObjectPosition: "35% 12%",
    placement: "Webcam Face Verification Spotlight",
    page: "Features (/features)"
  },
  geofenceCheckin: {
    id: "geofenceCheckin",
    src: "/assets/images/attendance/geofence-mobile-checkin.jpg",
    alt: "Employee checking office geofence location zone on a smartphone outside the workplace entrance",
    width: 1200,
    height: 896,
    aspectRatio: "16 / 10",
    objectPosition: "center 24%",
    mobileObjectPosition: "center 22%",
    placement: "Hybrid & Field Readiness Card",
    page: "Home (/) & Features (/features)"
  },
  payrollDesk: {
    id: "payrollDesk",
    src: "/assets/images/payroll/payroll-review-desk.jpg",
    alt: "HR finance specialist verifying monthly payroll sheets with a calculator beside an open laptop",
    width: 1200,
    height: 896,
    aspectRatio: "16 / 10",
    objectPosition: "center center",
    mobileObjectPosition: "center center",
    placement: "Payroll & Workforce Rules Split",
    page: "Home (/) & Features (/features)"
  },
  employeeSelfService: {
    id: "employeeSelfService",
    src: "/assets/images/employee/employee-self-service.jpg",
    alt: "Indian employee checking leave status and daily attendance on her smartphone beside a laptop workstation",
    width: 1200,
    height: 896,
    aspectRatio: "16 / 10",
    objectPosition: "45% 14%",
    mobileObjectPosition: "45% 12%",
    placement: "Employee Self-Service Split",
    page: "Home (/) & Features (/features)"
  },
  workforceInsights: {
    id: "workforceInsights",
    src: "/assets/images/analytics/workforce-insights.jpg",
    alt: "Two HR managers reviewing attendance trends and payroll charts together on a laptop",
    width: 1376,
    height: 768,
    aspectRatio: "16 / 10",
    objectPosition: "center 24%",
    mobileObjectPosition: "48% 22%",
    placement: "Expenditure & Workforce Insights Card",
    page: "Home (/) & Features (/features)"
  },
  implementationWorkshop: {
    id: "implementationWorkshop",
    src: "/assets/images/services/implementation-workshop.jpg",
    alt: "Three implementation specialists discussing HRMS configuration around a laptop and notes",
    width: 1376,
    height: 768,
    aspectRatio: "16 / 9",
    objectPosition: "center 25%",
    mobileObjectPosition: "center 22%",
    placement: "Services Hero Right Column",
    page: "Services (/services)"
  },
  aboutCollaboration: {
    id: "aboutCollaboration",
    src: "/assets/images/about/team-collaboration.webp",
    alt: "Engineering and operations colleagues collaborating side-by-side over desktop and laptop systems",
    width: 1400,
    height: 933,
    aspectRatio: "3 / 2",
    objectPosition: "center 28%",
    mobileObjectPosition: "60% 24%",
    placement: "About Us Hero Right Column",
    page: "About (/about)"
  },
  careersMentoring: {
    id: "careersMentoring",
    src: "/assets/images/careers/career-team.jpg",
    alt: "Two Indian colleagues mentoring and pair-working on a laptop inside a warm sunlit lounge",
    width: 1376,
    height: 768,
    aspectRatio: "16 / 9",
    objectPosition: "center 25%",
    mobileObjectPosition: "center 22%",
    placement: "Careers Hero Right Column",
    page: "Careers (/careers)"
  },
  partnerMeeting: {
    id: "partnerMeeting",
    src: "/assets/images/partners/partner-meeting.webp",
    alt: "Organization decision makers discussing SmartHrms rollout over a laptop and project notebook",
    width: 1400,
    height: 933,
    aspectRatio: "3 / 2",
    objectPosition: "center center",
    mobileObjectPosition: "center center",
    placement: "Partner With Us Hero Right Column",
    page: "Partner With Us (/partner-with-us)"
  },
  documentationStillLife: {
    id: "documentationStillLife",
    src: "/assets/images/documentation/documentation-stilllife.jpg",
    alt: "Soft tactile 3D still life of bound operations handbooks, documentation cards, and tablet interface",
    width: 1200,
    height: 896,
    aspectRatio: "4 / 3",
    objectPosition: "center center",
    mobileObjectPosition: "center center",
    placement: "Documentation Hero Right Column",
    page: "Documentation (/documentation)"
  },
  supportHelper: {
    id: "supportHelper",
    src: "/assets/images/support/support-helper.svg",
    alt: "SmartHrms 3D support assistant character seated with laptop",
    width: 520,
    height: 400,
    aspectRatio: "13 / 10",
    objectPosition: "center center",
    mobileObjectPosition: "center center",
    placement: "Support Hero Banner Illustration",
    page: "Support & Contact (/contact)"
  }
};

export default ASSET_MANIFEST;
